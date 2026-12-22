const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-C_UcQjsZ.js","assets/collab-CfP7AYvd.js","assets/auth-BPJ2xmRy.js","assets/auth-BANedUQu.css","assets/studio-DAy9kgYe.js","assets/shootdays-CuCLxI_M.js","assets/gear-CxSuj7DA.js","assets/sunplace-BYJyirTo.js","assets/view3d-BiFTiK8E.js"])))=>i.map(i=>d[i]);
import{_ as Ws,c as Tp}from"./collab-CfP7AYvd.js";import{s as ki,a as Il,b as wp,w as wu,n as Lh,d as Ap,e as Rp,m as Cp,M as ha,F as Lp,h as Au}from"./studio-DAy9kgYe.js";import{I as Wt,e as ge,o as Fo,a as Tn,t as yn,m as Uo}from"./auth-BPJ2xmRy.js";import{m as is,f as Ph,a as Pp,s as Nl,b as Ip,c as Ys,S as Ru,l as Np,d as fa,g as en,e as xi,h as Oo,O as Ih,A as pa,F as Cu,P as Dp,C as ma,i as Lu,j as Fp,k as Up,N as Pu,n as Op,o as kp,p as Iu,M as Bp}from"./gear-CxSuj7DA.js";import{rumo as ko,fromMin as ga,bearingOfRot as Nu,sunVsCamera as zp,windowHours as $p,windowPatch as Du,timeForScene as Fu,dayInfo as Bo,SKIES as zo,toMin as Uu,UNDER as _a,placeInfo as Ou,sunPos as Hp,zonedToUtc as Gp,sunCct as Vp,sunLux as Wp,sunTravelRot as qp,rotOfBearing as $o,tiles as Xp}from"./sunplace-BYJyirTo.js";const co=i=>i*Math.PI/180,Fr=1.75,Nh=i=>[{x:i.x,y:i.y},...i.path||[]],Cc=i=>{const e=Nh(i);let t=0;for(let n=1;n<e.length;n++)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t};function Kp(i,e){var r;if(!((r=i.path)!=null&&r.length)||e<=0)return i;const t=Nh(i),n=Cc(i);if(!n)return i;let s=Math.min(1,e)*n;for(let a=1;a<t.length;a++){const o=t[a-1],c=t[a],l=Math.hypot(c.x-o.x,c.y-o.y);if(s<=l||a===t.length-1){const d=l?Math.min(1,s/l):1,h={...i,x:o.x+(c.x-o.x)*d,y:o.y+(c.y-o.y)*d};return i.kind==="person"&&l&&(h.rot=Math.atan2(c.y-o.y,c.x-o.x)*180/Math.PI),h}s-=l}return i}const ku={person:{slow:.7,normal:1.2,fast:2.2},camera:{slow:.5,normal:.9,fast:1.6}},Yp={slow:"Devagar",normal:"Normal",fast:"Depressa"},Jp=i=>Math.max(.3,Cc(i)/(ku[i.kind==="camera"?"camera":"person"][i.speed]||ku[i.kind==="camera"?"camera":"person"].normal));function Cr(i){const e=i.filter(s=>{var r;return(r=s.path)==null?void 0:r.length}),t=new Map,n=(s,r)=>{var h;if(t.has(s.id))return t.get(s.id);const a=Jp(s);if(r.has(s.id))return{start:0,dur:a,end:a};r.add(s.id);const o=((h=s.after)==null?void 0:h.id)&&e.find(f=>f.id===s.after.id);let c=0;if(o){const f=n(o,r);c=s.after.how==="start"?f.start:f.end}const l=c+Math.max(0,+s.wait||0),d={start:l,dur:a,end:l+a};return t.set(s.id,d),d};return e.forEach(s=>n(s,new Set)),{map:t,total:Math.max(0,...[...t.values()].map(s=>s.end))}}function xa(i,e,t=Cr(i)){const n=i.map(s=>{const r=t.map.get(s.id);return!r||e<=r.start?s:Kp(s,e>=r.end?1:(e-r.start)/r.dur)});return n.map(s=>{if(s.kind!=="camera"||!s.aim)return s;const r=n.find(a=>a.id===s.aim);return!r||r.x===s.x&&r.y===s.y?s:{...s,rot:Math.atan2(r.y-s.y,r.x-s.x)*180/Math.PI}})}function Dl(i,e,t={}){var d,h;const n=e(i.gear_id),s=e(i.lens_id),r=+((d=n==null?void 0:n.specs)==null?void 0:d.sensor_w)||t[i.sensor]||24.89,a=+((h=s==null?void 0:s.specs)==null?void 0:h.squeeze)||1,o=+i.focal||35,c=a>1?2.39:16/9,l=r*a/(2*o);return{sw:r,sq:a,f:o,aspect:c,th:l,tv:l/c,hfov:2*Math.atan(l)*180/Math.PI}}function Zp(i,e){const t=co(i.rot||0),n=co(+i.tilt||0);return{cx:i.x,cy:i.y,hc:i.height==null||i.height===""?1.5:+i.height,fx:Math.cos(t),fy:Math.sin(t),rx:-Math.sin(t),ry:Math.cos(t),ct:Math.cos(n),st:Math.sin(n),...e}}const Qi=(i,e,t,n)=>{const s=e-i.cx,r=t-i.cy,a=n-i.hc,o=s*i.fx+r*i.fy;return{lat:s*i.rx+r*i.ry,d:o*i.ct+a*i.st,up:-o*i.st+a*i.ct}},kn=.15,qs=(i,e,t,n)=>({x:e/2+n.lat/n.d/i.th*(e/2),y:t/2-n.up/n.d/i.tv*(t/2)});function jp(i){const e=[];for(let t=0;t<i.length;t++){const n=i[t],s=i[(t+1)%i.length],r=n.d>=kn,a=s.d>=kn;if(r&&e.push(n),r!==a){const o=(kn-n.d)/(s.d-n.d);e.push({lat:n.lat+(s.lat-n.lat)*o,up:n.up+(s.up-n.up)*o,d:kn})}}return e}const Bu=i=>i.map(e=>`${e.x.toFixed(1)},${e.y.toFixed(1)}`).join(" "),Ho=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function Qp(i,e,t,n){const s=n.ph||Fr,r=s/Fr,a=h=>qs(i,e,t,Qi(i,n.x,n.y,h)).y,o=a(s+.03),c=a(0);let l=0;if(c>t){let h=0,f=s;for(let p=0;p<24;p++){const g=(h+f)/2;a(g)>t?h=g:f=g}l=f/r}const d=(c-o)/t;return l<=.05?d<.3?"Plano geral":"Plano de conjunto":l<.75?"Plano americano":l<1.08?"Plano médio":l<1.36?"Plano próximo":l<1.55||o>=0?"Grande plano":"Muito grande plano"}function zu(i,e,{G:t,sensors:n,labels:s={},W:r=380,srcs:a=null}={}){var O,ae;const o=Dl(i,t,n),c=Zp(i,o),l=Math.round(r/o.aspect),d=[],h=[],f=14,p=Math.floor(c.cx-f),g=Math.ceil(c.cx+f),M=Math.floor(c.cy-f),m=Math.ceil(c.cy+f),_=(G,Z,me,X)=>{let re=Qi(c,G,Z,0),le=Qi(c,me,X,0);if(re.d<kn&&le.d<kn)return;if(re.d<kn){const ie=(kn-re.d)/(le.d-re.d);re={lat:re.lat+(le.lat-re.lat)*ie,up:re.up+(le.up-re.up)*ie,d:kn}}if(le.d<kn){const ie=(kn-le.d)/(re.d-le.d);le={lat:le.lat+(re.lat-le.lat)*ie,up:le.up+(re.up-le.up)*ie,d:kn}}const Ce=qs(c,r,l,re),ze=qs(c,r,l,le);h.push(`<line x1="${Ce.x.toFixed(1)}" y1="${Ce.y.toFixed(1)}" x2="${ze.x.toFixed(1)}" y2="${ze.y.toFixed(1)}"/>`)};for(let G=p;G<=g;G++)_(G,M,G,m);for(let G=M;G<=m;G++)_(p,G,g,G);const b=l/2+Math.tan(co(+i.tilt||0))/c.tv*(l/2),L={x:c.cx,y:c.cy};for(const G of e){if(G.kind!=="set"||G.piece==="vao")continue;const Z=+G.w||1,me=+G.h||.2,[X,re]=ki(G),le=co(G.rot||0),Ce=Math.cos(le),ze=Math.sin(le),ie=(it,Xe)=>({x:G.x+it*Ce-Xe*ze,y:G.y+it*ze+Xe*Ce}),Ie=[ie(-Z/2,-me/2),ie(Z/2,-me/2),ie(Z/2,me/2),ie(-Z/2,me/2)],Ne=[];for(let it=0;it<4;it++){const Xe=Ie[it],wt=Ie[(it+1)%4],Ht=(Xe.x+wt.x)/2,Zt=(Xe.y+wt.y)/2,Et=wt.y-Xe.y,jt=-(wt.x-Xe.x);Et*(L.x-Ht)+jt*(L.y-Zt)>0&&Ne.push({poly:[[Xe.x,Xe.y,X],[wt.x,wt.y,X],[wt.x,wt.y,re],[Xe.x,Xe.y,re]],shade:.75+.25*Math.abs(Et/(Math.hypot(Et,jt)||1))})}c.hc>re&&Ne.push({poly:Ie.map(it=>[it.x,it.y,re]),shade:1.15});const Ge=G.piece==="janela",Le=G.piece==="porta",nt=Il(G),Ft=nt&&!Ge?[1,3,5].map(it=>parseInt(nt.slice(it,it+2),16)):Ge?[120,165,235]:Le?[92,80,70]:G.piece==="parede"?[74,74,86]:[88,86,104],Ze=Ne.map(it=>{const Xe=jp(it.poly.map(([Et,jt,Gt])=>Qi(c,Et,jt,Gt)));if(Xe.length<3)return"";const[wt,Ht,Zt]=Ft.map(Et=>Math.min(255,Math.round(Et*it.shade)));return`<polygon points="${Bu(Xe.map(Et=>qs(c,r,l,Et)))}" fill="rgb(${wt},${Ht},${Zt})" fill-opacity="${Ge?.55:1}" stroke="rgba(0,0,0,.35)" stroke-width="0.6"/>`}).join(""),ft=Qi(c,G.x,G.y,(X+re)/2).d;Ze&&d.push({d:ft,svg:Ze})}const S=[[-.14,0],[-.17,.92],[-.23,1.42],[-.06,1.52],[.06,1.52],[.23,1.42],[.17,.92],[.14,0]],C=[],E=[];for(const G of e){if(G.kind!=="person")continue;const Z=(G.ph||Fr)/Fr,me=.6+.4*Z,X=Qi(c,G.x,G.y,Fr*Z*.6);if(X.d<kn+.2)continue;const re=(ft,it)=>{const Xe=Qi(c,G.x+ft*me*c.rx,G.y+ft*me*c.ry,it*Z);return Xe.d<kn?null:qs(c,r,l,Xe)},le=S.map(([ft,it])=>re(ft,it));if(le.some(ft=>!ft))continue;const Ce=re(0,1.64),ze=re(.11,1.64),ie=re(0,1.77);if(!Ce||!ze||!ie)continue;const Ie=Math.abs(ze.x-Ce.x),Ne=Math.abs(ie.y-Ce.y),Ge=Math.min(...le.map(ft=>ft.x)),nt=Math.max(...le.map(ft=>ft.x))>0&&Ge<r&&le[0].y>0&&ie.y<l,Ft=Math.max(.55,1-X.d/30),Ze=G.name||"Pessoa";nt&&(C.push(Ze),E.push({it:G,cx:Math.abs(Ce.x-r/2),d:X.d})),d.push({d:X.d,svg:`<g opacity="${Ft.toFixed(2)}"><polygon points="${Bu(le)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/><ellipse cx="${Ce.x.toFixed(1)}" cy="${Ce.y.toFixed(1)}" rx="${Ie.toFixed(1)}" ry="${Ne.toFixed(1)}" fill="#E5579B" stroke="#7a1f4d" stroke-width="0.8"/>${Ne>4?`<text x="${Ce.x.toFixed(1)}" y="${(ie.y-4).toFixed(1)}" text-anchor="middle" font-size="${Math.max(9,Math.min(14,Ne*.9)).toFixed(0)}" fill="#fff" font-weight="600" font-family="Archivo, sans-serif">${Ho(Ze)}</text>`:""}</g>`})}const v=[],A=[],k=[];for(const G of e){if(G.kind!=="light"&&G.kind!=="camera"&&G.kind!=="stand"||G.id===i.id)continue;const Z=G.height==null||G.height===""?G.kind==="camera"?1.5:2.2:+G.height,me=Qi(c,G.x,G.y,Z);if(me.d<kn+.1)continue;const X=qs(c,r,l,me);if(!(X.x>-6&&X.x<r+6&&X.y>-6&&X.y<l+6)||G.kind==="stand")continue;const le=s[G.id]||(G.kind==="light"?"Luz":"Câmara"),Ce=Math.max(3,Math.min(16,40/me.d));G.kind==="light"?(v.push(le),A.push(G.id)):k.push(le);const ze=(O=a==null?void 0:a[G.id])==null?void 0:O.shape,ie=r/2/(c.th*me.d),Ie=ze&&ze.w*ie>3?ze.circ||ze.sphere?`<circle cx="${X.x.toFixed(1)}" cy="${X.y.toFixed(1)}" r="${Math.max(2,ze.w/2*ie).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<rect x="${(X.x-ze.w/2*ie).toFixed(1)}" y="${(X.y-ze.h/2*ie).toFixed(1)}" width="${(ze.w*ie).toFixed(1)}" height="${(ze.h*ie).toFixed(1)}" fill="#fff6d8" stroke="rgba(0,0,0,.5)" stroke-width="0.8"/>`:`<circle cx="${X.x.toFixed(1)}" cy="${X.y.toFixed(1)}" r="${(Ce*.6).toFixed(1)}" fill="#fff6d8"/>`,Ne=Math.max(Ce*2.2,ze?ze.w/2*ie*1.6:0);d.push({d:me.d,svg:G.kind==="light"?`<circle cx="${X.x.toFixed(1)}" cy="${X.y.toFixed(1)}" r="${Ne.toFixed(1)}" fill="url(#cvglow)"/>${Ie}<text x="${X.x.toFixed(1)}" y="${(X.y-Ce-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFD27A" font-family="Archivo, sans-serif">${Ho(le)}</text>`:`<rect x="${(X.x-Ce).toFixed(1)}" y="${(X.y-Ce*.6).toFixed(1)}" width="${(Ce*2).toFixed(1)}" height="${(Ce*1.2).toFixed(1)}" rx="2" fill="#1E2AD4" stroke="#fff" stroke-width="0.8"/><text x="${X.x.toFixed(1)}" y="${(X.y-Ce-4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#9DB0FF" font-family="Archivo, sans-serif">${Ho(le)}</text>`})}d.sort((G,Z)=>Z.d-G.d),E.sort((G,Z)=>G.cx-Z.cx||G.d-Z.d);const U=((ae=E[0])==null?void 0:ae.it)||null,H=U?Qp(c,r,l,U):"",V=Math.max(0,Math.min(l,b));return{svg:`<svg viewBox="0 0 ${r} ${l}" width="${r}" height="${l}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vista da câmara">
    <defs><linearGradient id="cvsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0f17"/><stop offset="1" stop-color="#1b1e2b"/></linearGradient>
    <radialGradient id="cvglow"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFB547" stop-opacity="0"/></radialGradient></defs>
    <rect width="${r}" height="${V.toFixed(1)}" fill="url(#cvsky)"/><rect y="${V.toFixed(1)}" width="${r}" height="${(l-V).toFixed(1)}" fill="#24242e"/>
    <g stroke="rgba(255,255,255,.07)" stroke-width="0.8">${h.join("")}</g>
    ${b>0&&b<l?`<line x1="0" y1="${b.toFixed(1)}" x2="${r}" y2="${b.toFixed(1)}" stroke="rgba(255,255,255,.18)" stroke-width="0.8" stroke-dasharray="4 4"/>`:""}
    ${d.map(G=>G.svg).join("")}
    <g stroke="rgba(255,255,255,.22)" stroke-width="0.6" fill="none"><line x1="${r/3}" y1="0" x2="${r/3}" y2="${l}"/><line x1="${2*r/3}" y1="0" x2="${2*r/3}" y2="${l}"/><line x1="0" y1="${l/3}" x2="${r}" y2="${l/3}"/><line x1="0" y1="${2*l/3}" x2="${r}" y2="${2*l/3}"/></g>
  </svg>`,W:r,H:l,framing:H,subject:(U==null?void 0:U.name)||"",subjectId:(U==null?void 0:U.id)||null,inFrame:C,lights:v,lightIds:A,cams:k,li:o}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="187",Eb={ROTATE:0,DOLLY:1,PAN:2},Tb={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},em=0,$u=1,tm=2,eo=1,nm=2,Lr=3,as=0,$n=1,Mi=2,Zs=0,Ur=1,Hu=2,Gu=3,Vu=4,im=5,Xs=100,sm=101,rm=102,am=103,om=104,lm=200,cm=201,um=202,dm=203,Dh=204,Fh=205,hm=206,fm=207,pm=208,mm=209,gm=210,_m=211,xm=212,vm=213,ym=214,Fl=0,Ul=1,Ol=2,Hr=3,kl=4,Bl=5,zl=6,$l=7,Pc=0,Mm=1,Sm=2,$i=0,Uh=1,Oh=2,kh=3,Bh=4,zh=5,$h=6,Hh=7,Wu="attached",bm="detached",Gh=300,ir=301,Gr=302,Go=303,Vo=304,sr=1e3,Si=1001,uo=1002,pn=1003,Vh=1004,Pr=1005,An=1006,to=1007,bi=1008,wb=1008,Xn=1009,Wh=1010,qh=1011,Vr=1012,Ic=1013,Ei=1014,Qn=1015,Ti=1016,Nc=1017,Dc=1018,rr=1020,Xh=35902,Kh=35899,Yh=1021,Jh=1022,si=1023,os=1026,rs=1027,Fc=1028,Uc=1029,vs=1030,Oc=1031,kc=1033,no=33776,io=33777,so=33778,ro=33779,Hl=35840,Gl=35841,Vl=35842,Wl=35843,ql=36196,Xl=37492,Kl=37496,Yl=37488,Jl=37489,ho=37490,Zl=37491,jl=37808,Ql=37809,ec=37810,tc=37811,nc=37812,ic=37813,sc=37814,rc=37815,ac=37816,oc=37817,lc=37818,cc=37819,uc=37820,dc=37821,hc=36492,fc=36494,pc=36495,mc=36283,gc=36284,fo=36285,_c=36286,Ab=2201,Wr=2300,qr=2301,Wo=2302,qu=2303,Xu=2400,Ku=2401,Yu=2402,Em=2500,Tm=0,Zh=1,xc=2,wm=3200,po=0,Am=1,ss="",wn="srgb",Kn="srgb-linear",mo="linear",Ut="srgb",qo=7680,Rm=519,Cm=512,Lm=513,Pm=514,jh=515,Im=516,Nm=517,Qh=518,ef=519,tf=35044,Ju="300 es",ri=2e3,Xr=2001;function Dm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Um(){const i=Kr("canvas");return i.style.display="block",i}const Zu={};function go(...i){const e="THREE."+i.shift();console.log(e,...i)}function nf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=nf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=nf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function js(...i){const e=i.join(" ");e in Zu||(Zu[e]=!0,Je(...i))}function Om(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const km={[Fl]:Fl,[Ol]:zl,[kl]:kl,[Hr]:Bl,[Ul]:Ul,[zl]:Ol,[$l]:$l,[Bl]:Hr};class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ju=1234567;const Qs=Math.PI/180,ar=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Bc(i,e){return(i%e+e)%e}function Bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zm(i,e,t){return i!==e?(t-i)/(e-i):0}function Or(i,e,t){return(1-t)*i+t*e}function $m(i,e,t,n){return Or(i,e,1-Math.exp(-t*n))}function Hm(i,e=1){return e-Math.abs(Bc(i,e*2)-e)}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qm(i,e){return i+Math.random()*(e-i)}function Xm(i){return i*(.5-Math.random())}function Km(i){i!==void 0&&(ju=i);let e=ju+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ym(i){return i*Qs}function Jm(i){return i*ar}function Zm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qm(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*d,c*h,c*f,o*l);break;case"YZY":i.set(c*f,o*d,c*h,o*l);break;case"ZXZ":i.set(c*h,c*f,o*d,o*l);break;case"XZX":i.set(o*d,c*g,c*p,o*l);break;case"YXY":i.set(c*p,o*d,c*g,o*l);break;case"ZYZ":i.set(c*g,c*p,o*d,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zc(i,e){if(e.constructor===Float32Array)return i;const t=Eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $c(i,e){if(e.constructor===Float32Array)return i;const t=Eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const e0={DEG2RAD:Qs,RAD2DEG:ar,generateUUID:ci,clamp:ot,euclideanModulo:Bc,mapLinear:Bm,inverseLerp:zm,lerp:Or,damp:$m,pingpong:Hm,smoothstep:Gm,smootherstep:Vm,randInt:Wm,randFloat:qm,randFloatSpread:Xm,seededRandom:Km,degToRad:Ym,radToDeg:Jm,isPowerOfTwo:Zm,ceilPowerOfTwo:jm,floorPowerOfTwo:sf,setQuaternionFromProperEuler:Qm,normalize:$c,denormalize:zc},au=class au{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;let He=au;class Vi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],M=r[a+3];if(h!==M||c!==f||l!==p||d!==g){let m=c*f+l*p+d*g+h*M;m<0&&(f=-f,p=-p,g=-g,M=-M,m=-m);let _=1-o;if(m<.9995){const b=Math.acos(m),L=Math.sin(b);_=Math.sin(_*b)/L,o=Math.sin(o*b)/L,c=c*_+f*o,l=l*_+p*o,d=d*_+g*o,h=h*_+M*o}else{c=c*_+f*o,l=l*_+p*o,d=d*_+g*o,h=h*_+M*o;const b=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=b,l*=b,d*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*h+c*p-l*f,e[t+1]=c*g+d*f+l*h-o*p,e[t+2]=l*g+d*p+o*f-c*h,e[t+3]=d*g-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*d*h+l*p*g,this._y=l*p*h-f*d*g,this._z=l*d*g+f*p*h,this._w=l*d*h-f*p*g;break;case"YXZ":this._x=f*d*h+l*p*g,this._y=l*p*h-f*d*g,this._z=l*d*g-f*p*h,this._w=l*d*h+f*p*g;break;case"ZXY":this._x=f*d*h-l*p*g,this._y=l*p*h+f*d*g,this._z=l*d*g+f*p*h,this._w=l*d*h-f*p*g;break;case"ZYX":this._x=f*d*h-l*p*g,this._y=l*p*h+f*d*g,this._z=l*d*g-f*p*h,this._w=l*d*h+f*p*g;break;case"YZX":this._x=f*d*h+l*p*g,this._y=l*p*h+f*d*g,this._z=l*d*g-f*p*h,this._w=l*d*h-f*p*g;break;case"XZY":this._x=f*d*h-l*p*g,this._y=l*p*h-f*d*g,this._z=l*d*g+f*p*h,this._w=l*d*h+f*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],f=n+o+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ou=class ou{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xo.copy(this).projectOnVector(e),this.sub(Xo)}reflect(e){return this.sub(Xo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;let $=ou;const Xo=new $,Qu=new Vi,lu=class lu{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],f=n[2],p=n[5],g=n[8],M=s[0],m=s[3],_=s[6],b=s[1],L=s[4],S=s[7],C=s[2],E=s[5],v=s[8];return r[0]=a*M+o*b+c*C,r[3]=a*m+o*L+c*E,r[6]=a*_+o*S+c*v,r[1]=l*M+d*b+h*C,r[4]=l*m+d*L+h*E,r[7]=l*_+d*S+h*v,r[2]=f*M+p*b+g*C,r[5]=f*m+p*L+g*E,r[8]=f*_+p*S+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,f=o*c-d*r,p=l*r-a*c,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(s*l-d*n)*M,e[2]=(o*n-s*a)*M,e[3]=f*M,e[4]=(d*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=p*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(e,t)),this}rotate(e){return js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-e)),this}translate(e,t){return js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lu.prototype.isMatrix3=!0;let ht=lu;const Ko=new ht,ed=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){const i={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kn]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}const bt=t0();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ws;class n0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ws===void 0&&(ws=Kr("canvas")),ws.width=e.width,ws.height=e.height;const s=ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let i0=0;class Hc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yo(s[a].image)):r.push(Yo(s[a]))}else r=Yo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?n0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let s0=0;const Jo=new $;class mn extends ls{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,n=Si,s=Si,r=An,a=bi,o=si,c=Xn,l=mn.DEFAULT_ANISOTROPY,d=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ci(),this.name="",this.source=new Hc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Gh;mn.DEFAULT_ANISOTROPY=1;const cu=class cu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],d=c[4],h=c[8],f=c[1],p=c[5],g=c[9],M=c[2],m=c[6],_=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(l+1)/2,S=(p+1)/2,C=(_+1)/2,E=(d+f)/4,v=(h+M)/4,A=(g+m)/4;return L>S&&L>C?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=E/n,r=v/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=A/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=v/r,s=A/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-M)*(h-M)+(f-d)*(f-d));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-M)/b,this.z=(f-d)/b,this.w=Math.acos((l+p+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};cu.prototype.isVector4=!0;let Bt=cu;class r0 extends ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends r0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gc extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rb extends ai{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Gc(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}}class a0 extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const bo=class bo{constructor(e,t,n,s,r,a,o,c,l,d,h,f,p,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,h,f,p,g,M,m)}set(e,t,n,s,r,a,o,c,l,d,h,f,p,g,M,m){const _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=d,_[10]=h,_[14]=f,_[3]=p,_[7]=g,_[11]=M,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bo().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=a*d,p=a*h,g=o*d,M=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-M*l,t[9]=-o*c,t[2]=M-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,p=c*h,g=l*d,M=l*h;t[0]=f+M*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=M+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,p=c*h,g=l*d,M=l*h;t[0]=f-M*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=M-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,p=a*h,g=o*d,M=o*h;t[0]=c*d,t[4]=g*l-p,t[8]=f*l+M,t[1]=c*h,t[5]=M*l+f,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=o*c,M=o*l;t[0]=c*d,t[4]=M-f*h,t[8]=g*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+g,t[10]=f-M*h}else if(e.order==="XZY"){const f=a*c,p=a*l,g=o*c,M=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=f*h+M,t[5]=a*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o0,e,l0)}lookAt(e,t,n){const s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),qi.crossVectors(n,Vn),qi.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),qi.crossVectors(n,Vn)),qi.normalize(),va.crossVectors(Vn,qi),s[0]=qi.x,s[4]=va.x,s[8]=Vn.x,s[1]=qi.y,s[5]=va.y,s[9]=Vn.y,s[2]=qi.z,s[6]=va.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],f=n[9],p=n[13],g=n[2],M=n[6],m=n[10],_=n[14],b=n[3],L=n[7],S=n[11],C=n[15],E=s[0],v=s[4],A=s[8],k=s[12],U=s[1],H=s[5],V=s[9],ne=s[13],O=s[2],ae=s[6],G=s[10],Z=s[14],me=s[3],X=s[7],re=s[11],le=s[15];return r[0]=a*E+o*U+c*O+l*me,r[4]=a*v+o*H+c*ae+l*X,r[8]=a*A+o*V+c*G+l*re,r[12]=a*k+o*ne+c*Z+l*le,r[1]=d*E+h*U+f*O+p*me,r[5]=d*v+h*H+f*ae+p*X,r[9]=d*A+h*V+f*G+p*re,r[13]=d*k+h*ne+f*Z+p*le,r[2]=g*E+M*U+m*O+_*me,r[6]=g*v+M*H+m*ae+_*X,r[10]=g*A+M*V+m*G+_*re,r[14]=g*k+M*ne+m*Z+_*le,r[3]=b*E+L*U+S*O+C*me,r[7]=b*v+L*H+S*ae+C*X,r[11]=b*A+L*V+S*G+C*re,r[15]=b*k+L*ne+S*Z+C*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],f=e[10],p=e[14],g=e[3],M=e[7],m=e[11],_=e[15],b=c*p-l*f,L=o*p-l*h,S=o*f-c*h,C=a*p-l*d,E=a*f-c*d,v=a*h-o*d;return t*(M*b-m*L+_*S)-n*(g*b-m*C+_*E)+s*(g*L-M*C+_*v)-r*(g*S-M*E+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],f=e[10],p=e[11],g=e[12],M=e[13],m=e[14],_=e[15],b=t*o-n*a,L=t*c-s*a,S=t*l-r*a,C=n*c-s*o,E=n*l-r*o,v=s*l-r*c,A=d*M-h*g,k=d*m-f*g,U=d*_-p*g,H=h*m-f*M,V=h*_-p*M,ne=f*_-p*m,O=b*ne-L*V+S*H+C*U-E*k+v*A;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ae=1/O;return e[0]=(o*ne-c*V+l*H)*ae,e[1]=(s*V-n*ne-r*H)*ae,e[2]=(M*v-m*E+_*C)*ae,e[3]=(f*E-h*v-p*C)*ae,e[4]=(c*U-a*ne-l*k)*ae,e[5]=(t*ne-s*U+r*k)*ae,e[6]=(m*S-g*v-_*L)*ae,e[7]=(d*v-f*S+p*L)*ae,e[8]=(a*V-o*U+l*A)*ae,e[9]=(n*U-t*V-r*A)*ae,e[10]=(g*E-M*S+_*b)*ae,e[11]=(h*S-d*E-p*b)*ae,e[12]=(o*k-a*H-c*A)*ae,e[13]=(t*H-n*k+s*A)*ae,e[14]=(M*L-g*C-m*b)*ae,e[15]=(d*C-h*L+f*b)*ae,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,f=r*l,p=r*d,g=r*h,M=a*d,m=a*h,_=o*h,b=c*l,L=c*d,S=c*h,C=n.x,E=n.y,v=n.z;return s[0]=(1-(M+_))*C,s[1]=(p+S)*C,s[2]=(g-L)*C,s[3]=0,s[4]=(p-S)*E,s[5]=(1-(f+_))*E,s[6]=(m+b)*E,s[7]=0,s[8]=(g+L)*v,s[9]=(m-b)*v,s[10]=(1-(f+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length();const o=As.set(s[4],s[5],s[6]).length(),c=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);const l=1/a,d=1/o,h=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=d,ti.elements[5]*=d,ti.elements[6]*=d,ti.elements[8]*=h,ti.elements[9]*=h,ti.elements[10]*=h,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ri,c=!1){const l=this.elements,d=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s);let g,M;if(c)g=r/(a-r),M=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Xr)g=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,c=!1){const l=this.elements,d=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,M;if(c)g=1/(a-r),M=a/(a-r);else if(o===ri)g=-2/(a-r),M=-(a+r)/(a-r);else if(o===Xr)g=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};bo.prototype.isMatrix4=!0;let _t=bo;const As=new $,ti=new _t,o0=new $(0,0,0),l0=new $(1,1,1),qi=new $,va=new $,Vn=new $,nd=new _t,id=new Vi;class Gi{constructor(e=0,t=0,n=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Vc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c0=0;const sd=new $,Rs=new Vi,Li=new _t,ya=new $,_r=new $,u0=new $,d0=new Vi,rd=new $(1,0,0),ad=new $(0,1,0),od=new $(0,0,1),ld={type:"added"},h0={type:"removed"},Cs={type:"childadded",child:null},Zo={type:"childremoved",child:null};class Jt extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new $,t=new Gi,n=new Vi,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new ht}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(rd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return sd.copy(e).applyQuaternion(this.quaternion),this.position.add(sd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(_r,ya,this.up):Li.lookAt(ya,_r,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Li),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(h0),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Li.multiply(e.parent.matrixWorld)),e.applyMatrix4(Li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,u0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,d0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new $(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class xs extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const f0={type:"move"};class jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,n),_=this._getHandJoint(l,M);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new xs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ma={h:0,s:0,l:0};function Qo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Bc(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Qo(a,r,e+1/3),this.g=Qo(a,r,e),this.b=Qo(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){const n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return bt.workingToColorSpace(Pn.copy(this),e),Math.round(ot(Pn.r*255,0,255))*65536+Math.round(ot(Pn.g*255,0,255))*256+Math.round(ot(Pn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Pn.copy(this),t);const n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=wn){bt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,n=Pn.g,s=Pn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xi),this.setHSL(Xi.h+e,Xi.s+t,Xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xi),e.getHSL(Ma);const n=Or(Xi.h,Ma.h,t),s=Or(Xi.s,Ma.s,t),r=Or(Xi.l,Ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new rt;rt.NAMES=rf;class Cb extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ni=new $,Pi=new $,el=new $,Ii=new $,Ls=new $,Ps=new $,cd=new $,tl=new $,nl=new $,il=new $,sl=new Bt,rl=new Bt,al=new Bt;class jn{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ni.subVectors(e,t),s.cross(ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ni.subVectors(s,t),Pi.subVectors(n,t),el.subVectors(e,t);const a=ni.dot(ni),o=ni.dot(Pi),c=ni.dot(el),l=Pi.dot(Pi),d=Pi.dot(el),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(l*c-o*d)*f,g=(a*d-o*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,n),al.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(e,t,n,s){return ni.subVectors(n,t),Pi.subVectors(e,t),ni.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ni.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return jn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return jn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return jn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ls.subVectors(s,n),Ps.subVectors(r,n),tl.subVectors(e,n);const c=Ls.dot(tl),l=Ps.dot(tl);if(c<=0&&l<=0)return t.copy(n);nl.subVectors(e,s);const d=Ls.dot(nl),h=Ps.dot(nl);if(d>=0&&h<=d)return t.copy(s);const f=c*h-d*l;if(f<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Ls,a);il.subVectors(e,r);const p=Ls.dot(il),g=Ps.dot(il);if(g>=0&&p<=g)return t.copy(r);const M=p*l-c*g;if(M<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Ps,o);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return cd.subVectors(r,s),o=(h-d)/(h-d+(p-g)),t.copy(s).addScaledVector(cd,o);const _=1/(m+M+f);return a=M*_,o=f*_,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ii):ii.fromBufferAttribute(r,a),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),ba.subVectors(this.max,xr),Is.subVectors(e.a,xr),Ns.subVectors(e.b,xr),Ds.subVectors(e.c,xr),Ki.subVectors(Ns,Is),Yi.subVectors(Ds,Ns),fs.subVectors(Is,Ds);let t=[0,-Ki.z,Ki.y,0,-Yi.z,Yi.y,0,-fs.z,fs.y,Ki.z,0,-Ki.x,Yi.z,0,-Yi.x,fs.z,0,-fs.x,-Ki.y,Ki.x,0,-Yi.y,Yi.x,0,-fs.y,fs.x,0];return!ol(t,Is,Ns,Ds,ba)||(t=[1,0,0,0,1,0,0,0,1],!ol(t,Is,Ns,Ds,ba))?!1:(Ea.crossVectors(Ki,Yi),t=[Ea.x,Ea.y,Ea.z],ol(t,Is,Ns,Ds,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new $,new $,new $,new $,new $,new $,new $,new $],ii=new $,Sa=new ui,Is=new $,Ns=new $,Ds=new $,Ki=new $,Yi=new $,fs=new $,xr=new $,ba=new $,Ea=new $,ps=new $;function ol(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);const o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),d=n.dot(ps);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Bi=p0();function p0(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;!(l&8388608);)l<<=1,d-=8388608;l&=-8388609,d+=947912704,r[c]=l|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function m0(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),Bi.floatView[0]=i;const e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function g0(i){const e=i>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(i&1023)]+Bi.exponentTable[e],Bi.floatView[0]}class Lb{static toHalfFloat(e){return m0(e)}static fromHalfFloat(e){return g0(e)}}const fn=new $,Ta=new He;let _0=0;class ei extends ls{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=tf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=e!==void 0?Eo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$c(e,this.array)}}class af extends ei{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class of extends ei{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Pt extends ei{constructor(e,t,n){super(new Float32Array(e),t,n)}}const x0=new ui,vr=new $,ll=new $;class wi{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):x0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);const t=vr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(ll)),this.expandByPoint(vr.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let v0=0;const Jn=new _t,cl=new Jt,Fs=new $,Wn=new ui,yr=new ui,Mn=new $;class xn extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dm(e)?of:af)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return cl.lookAt(e),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(Wn.min,yr.min),Wn.expandByPoint(Mn),Mn.addVectors(Wn.max,yr.max),Wn.expandByPoint(Mn)):(Wn.expandByPoint(yr.min),Wn.expandByPoint(yr.max))}Wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Mn.fromBufferAttribute(o,l),c&&(Fs.fromBufferAttribute(e,l),Mn.add(Fs)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new $,c[k]=new $;const d=new $,h=new $,f=new $,p=new He,g=new He,M=new He,m=new $,_=new $;function b(k,U,H){l[k]=l[U]=l[H]=1,d.fromBufferAttribute(n,k),h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,H),p.fromBufferAttribute(r,k),g.fromBufferAttribute(r,U),M.fromBufferAttribute(r,H),h.sub(d),f.sub(d),g.sub(p),M.sub(p);const V=1/(g.x*M.y-M.x*g.y);isFinite(V)&&(m.copy(h).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(V),_.copy(f).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(V),o[k].add(m),o[U].add(m),o[H].add(m),c[k].add(_),c[U].add(_),c[H].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let k=0,U=L.length;k<U;++k){const H=L[k],V=H.start,ne=H.count;for(let O=V,ae=V+ne;O<ae;O+=3)b(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new $,C=new $,E=new $,v=new $;function A(k){E.fromBufferAttribute(s,k),v.copy(E);const U=o[k];S.copy(U),S.sub(E.multiplyScalar(E.dot(U))).normalize(),C.crossVectors(v,U);const V=C.dot(c[k])<0?-1:1;a.setXYZW(k,S.x,S.y,S.z,V)}for(let k=0,U=n.count;k<U;++k)l[k]&&A(k);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new $,r=new $,a=new $,o=new $,c=new $,l=new $,d=new $,h=new $;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),M=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,f=new l.constructor(c.length*d);let p=0,g=0;for(let M=0,m=c.length;M<m;M++){o.isInterleavedBufferAttribute?p=c[M]*o.data.stride+o.offset:p=c[M]*d;for(let _=0;_<d;_++)f[g++]=l[p++]}return new ei(f,d,h)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){const f=l[d],p=e(f,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,f=l.length;h<f;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],h=r[l];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class y0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=tf,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Un=new $;class Wc{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){go("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ei(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){go("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$c(e,this.data.array)}}const ul=new $,M0=new $,S0=new ht;class ts{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ul.subVectors(n,t).cross(M0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(ul),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||S0.getNormalMatrix(e),s=this.coplanarPoint(ul).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let b0=0;class oi extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b0++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Ur,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Fh,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ts().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Di=new $,dl=new $,wa=new $,Aa=new $;class na{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(dl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(wa),o=Aa.dot(this.direction),c=-Aa.dot(wa),l=Aa.lengthSq(),d=Math.abs(1-a*a);let h,f,p,g;if(d>0)if(h=a*c-o,f=a*o-c,g=r*d,h>=0)if(f>=-g)if(f<=g){const M=1/d;h*=M,f*=M,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dl).addScaledVector(wa,f),p}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),d>=0?(r=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,_=n.x-a.x,b=n.y-a.y,L=n.z-a.z,S=Math.abs(c),C=Math.abs(l),E=Math.abs(d);let v,A,k,U,H,V,ne,O,ae,G,Z,me;if(S>=C&&S>=E?(k=c,V=h,ae=g,me=_,c>=0?(v=l,A=d,U=f,H=p,ne=M,O=m,G=b,Z=L):(v=d,A=l,U=p,H=f,ne=m,O=M,G=L,Z=b)):C>=E?(k=l,V=f,ae=M,me=b,l>=0?(v=d,A=c,U=p,H=h,ne=m,O=g,G=L,Z=_):(v=c,A=d,U=h,H=p,ne=g,O=m,G=_,Z=L)):(k=d,V=p,ae=m,me=L,d>=0?(v=c,A=l,U=h,H=f,ne=g,O=M,G=_,Z=b):(v=l,A=c,U=f,H=h,ne=M,O=g,G=b,Z=_)),k===0)return null;const X=v/k,re=A/k,le=1/k,Ce=U-X*V,ze=H-re*V,ie=ne-X*ae,Ie=O-re*ae,Ne=G-X*me,Ge=Z-re*me,Le=Ne*Ie-Ge*ie,nt=Ce*Ge-ze*Ne,Ft=ie*ze-Ie*Ce;if(s){if(Le<0||nt<0||Ft<0)return null}else if((Le<0||nt<0||Ft<0)&&(Le>0||nt>0||Ft>0))return null;const Ze=Le+nt+Ft;if(Ze===0)return null;const ft=le*(Le*V+nt*ae+Ft*me);return(Ze>0?ft<0:ft>0)?null:this.at(ft/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Js extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dd=new _t,ms=new na,Ra=new wi,hd=new $,Ca=new $,La=new $,Pa=new $,hl=new $,Ia=new $,fd=new $,Na=new $;class li extends Jt{constructor(e=new xn,t=new Js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ia.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],h=r[c];d!==0&&(hl.fromBufferAttribute(h,e),a?Ia.addScaledVector(hl,d):Ia.addScaledVector(hl.sub(t),d))}t.add(Ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Ra.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ra,hd)===null||ms.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(dd.copy(r).invert(),ms.copy(e.ray).applyMatrix4(dd),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],_=a[m.materialIndex],b=Math.max(m.start,p.start),L=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,C=L;S<C;S+=3){const E=o.getX(S),v=o.getX(S+1),A=o.getX(S+2);s=Da(this,_,e,n,l,d,h,E,v,A),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=g,_=M;m<_;m+=3){const b=o.getX(m),L=o.getX(m+1),S=o.getX(m+2);s=Da(this,a,e,n,l,d,h,b,L,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,M=f.length;g<M;g++){const m=f[g],_=a[m.materialIndex],b=Math.max(m.start,p.start),L=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,C=L;S<C;S+=3){const E=S,v=S+1,A=S+2;s=Da(this,_,e,n,l,d,h,E,v,A),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let m=g,_=M;m<_;m+=3){const b=m,L=m+1,S=m+2;s=Da(this,a,e,n,l,d,h,b,L,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function E0(i,e,t,n,s,r,a,o){let c;if(e.side===$n?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===as,o),c===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Na);return l<t.near||l>t.far?null:{distance:l,point:Na.clone(),object:i}}function Da(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Ca),i.getVertexPosition(c,La),i.getVertexPosition(l,Pa);const d=E0(i,e,t,n,Ca,La,Pa,fd);if(d){const h=new $;jn.getBarycoord(fd,Ca,La,Pa,h),s&&(d.uv=jn.getInterpolatedAttribute(s,o,c,l,h,new He)),r&&(d.uv1=jn.getInterpolatedAttribute(r,o,c,l,h,new He)),a&&(d.normal=jn.getInterpolatedAttribute(a,o,c,l,h,new $),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new $,materialIndex:0};jn.getNormal(Ca,La,Pa,f.normal),d.face=f,d.barycoord=h}return d}const Mr=new Bt,pd=new Bt,md=new Bt,T0=new Bt,gd=new _t,Fa=new $,fl=new wi,_d=new _t,pl=new na;class w0 extends li{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wu,this.bindMatrix=new _t,this.bindMatrixInverse=new _t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fl.copy(this.boundingSphere),fl.applyMatrix4(s),e.ray.intersectsSphere(fl)!==!1&&(_d.copy(s).invert(),pl.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&pl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,pl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;pd.fromBufferAttribute(s.attributes.skinIndex,e),md.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mr.copy(t),t.set(0,0,0,0)):(Mr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=md.getComponent(r);if(a!==0){const o=pd.getComponent(r);gd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(T0.copy(Mr).applyMatrix4(gd),a)}}return t.isVector4&&(t.w=Mr.w),t.applyMatrix4(this.bindMatrixInverse)}}class lf extends Jt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class qc extends mn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=pn,d=pn,h,f){super(null,a,o,c,l,d,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const xd=new _t,A0=new _t;class Xc{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _t)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new _t;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:A0;xd.multiplyMatrices(o,t[r]),xd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Xc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new qc(t,e,e,si,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Je("Skeleton: No bone found with UUID:",r),a=new lf),this.bones.push(a),this.boneInverses.push(new _t().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class _o extends ei{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new _t,vd=new _t,Ua=[],yd=new ui,R0=new _t,Sr=new li,br=new wi;class C0 extends li{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),yd.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(yd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),br.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),vd.multiplyMatrices(n,Us),Sr.matrixWorld=vd,Sr.raycast(e,Ua);for(let a=0,o=Ua.length;a<o;a++){const c=Ua[a];c.instanceId=r,c.object=this,t.push(c)}Ua.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qc(new Float32Array(s*this.count),s,this.count,Fc,Qn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new wi,L0=new He(.5,.5),Oa=new $;class Yr{constructor(e=new ts,t=new ts,n=new ts,s=new ts,r=new ts,a=new ts){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],f=r[6],p=r[7],g=r[8],M=r[9],m=r[10],_=r[11],b=r[12],L=r[13],S=r[14],C=r[15];if(s[0].setComponents(l-a,p-d,_-g,C-b).normalize(),s[1].setComponents(l+a,p+d,_+g,C+b).normalize(),s[2].setComponents(l+o,p+h,_+M,C+L).normalize(),s[3].setComponents(l-o,p-h,_-M,C-L).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,p-f,_-m,C-S).normalize();else if(s[4].setComponents(l-c,p-f,_-m,C-S).normalize(),t===ri)s[5].setComponents(l+c,p+f,_+m,C+S).normalize();else if(t===Xr)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=L0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Md=new _t;class Kc{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yr),n[s].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Yr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Kc().copy(this)}}class Yc extends oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xo=new $,vo=new $,Sd=new _t,Er=new na,ka=new wi,ml=new $,bd=new $;class Jc extends Jt{constructor(e=new xn,t=new Yc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xo.fromBufferAttribute(t,s-1),vo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xo.distanceTo(vo);e.setAttribute("lineDistance",new Pt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(s),ka.radius+=r,e.ray.intersectsSphere(ka)===!1)return;Sd.copy(s).invert(),Er.copy(e.ray).applyMatrix4(Sd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=p,m=g-1;M<m;M+=l){const _=d.getX(M),b=d.getX(M+1),L=Ba(this,e,Er,c,_,b,M);L&&t.push(L)}if(this.isLineLoop){const M=d.getX(g-1),m=d.getX(p),_=Ba(this,e,Er,c,M,m,g-1);_&&t.push(_)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let M=p,m=g-1;M<m;M+=l){const _=Ba(this,e,Er,c,M,M+1,M);_&&t.push(_)}if(this.isLineLoop){const M=Ba(this,e,Er,c,g-1,p,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ba(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(xo.fromBufferAttribute(o,s),vo.fromBufferAttribute(o,r),t.distanceSqToSegment(xo,vo,ml,bd)>n)return;ml.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ml);if(!(l<e.near||l>e.far))return{distance:l,point:bd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ed=new $,Td=new $;class cf extends Jc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ed.fromBufferAttribute(t,s),Td.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ed.distanceTo(Td);e.setAttribute("lineDistance",new Pt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class P0 extends Jc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class uf extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wd=new _t,vc=new na,za=new wi,$a=new $;class I0 extends Jt{constructor(e=new xn,t=new uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;wd.copy(s).invert(),vc.copy(e.ray).applyMatrix4(wd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=f,M=p;g<M;g++){const m=l.getX(g);$a.fromBufferAttribute(h,m),Ad($a,m,c,s,e,t,this)}}else{const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,M=p;g<M;g++)$a.fromBufferAttribute(h,g),Ad($a,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ad(i,e,t,n,s,r,a){const o=vc.distanceSqToPoint(i);if(o<t){const c=new $;vc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class df extends mn{constructor(e=[],t=ir,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pb extends mn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class or extends mn{constructor(e,t,n=Ei,s,r,a,o=pn,c=pn,l,d=os,h=1){if(d!==os&&d!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class hf extends or{constructor(e,t=Ei,n=ir,s,r,a=pn,o=pn,c,l=os){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ff extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ia extends xn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],h=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2));function g(M,m,_,b,L,S,C,E,v,A,k){const U=S/v,H=C/A,V=S/2,ne=C/2,O=E/2,ae=v+1,G=A+1;let Z=0,me=0;const X=new $;for(let re=0;re<G;re++){const le=re*H-ne;for(let Ce=0;Ce<ae;Ce++){const ze=Ce*U-V;X[M]=ze*b,X[m]=le*L,X[_]=O,l.push(X.x,X.y,X.z),X[M]=0,X[m]=0,X[_]=E>0?1:-1,d.push(X.x,X.y,X.z),h.push(Ce/v),h.push(1-re/A),Z+=1}}for(let re=0;re<A;re++)for(let le=0;le<v;le++){const Ce=f+le+ae*re,ze=f+le+ae*(re+1),ie=f+(le+1)+ae*(re+1),Ie=f+(le+1)+ae*re;c.push(Ce,ze,Ie),c.push(ze,ie,Ie),me+=6}o.addGroup(p,me,k),p+=me,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ia(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pf extends xn{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],d=t/2,h=Math.PI/2*e,f=t,p=2*h+f,g=n*2+r,M=s+1,m=new $,_=new $;for(let b=0;b<=g;b++){let L=0,S=0,C=0,E=0;if(b<=n){const k=b/n,U=k*Math.PI/2;S=-d-e*Math.cos(U),C=e*Math.sin(U),E=-e*Math.cos(U),L=k*h}else if(b<=n+r){const k=(b-n)/r;S=-d+k*t,C=e,E=0,L=h+k*f}else{const k=(b-n-r)/n,U=k*Math.PI/2;S=d+e*Math.sin(U),C=e*Math.cos(U),E=e*Math.sin(U),L=h+f+k*h}const v=Math.max(0,Math.min(1,L/p));let A=0;b===0?A=.5/s:b===g&&(A=-.5/s);for(let k=0;k<=s;k++){const U=k/s,H=U*Math.PI*2,V=Math.sin(H),ne=Math.cos(H);_.x=-C*ne,_.y=S,_.z=C*V,o.push(_.x,_.y,_.z),m.set(-C*ne,E,C*V),m.normalize(),c.push(m.x,m.y,m.z),l.push(U+A,v)}if(b>0){const k=(b-1)*M;for(let U=0;U<s;U++){const H=k+U,V=k+U+1,ne=b*M+U,O=b*M+U+1;a.push(H,V,ne),a.push(V,O,ne)}}}this.setIndex(a),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pf(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zc extends xn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],f=[],p=[];let g=0;const M=[],m=n/2;let _=0;b(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(d),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(p,2));function b(){const S=new $,C=new $;let E=0;const v=(t-e)/n;for(let A=0;A<=r;A++){const k=[],U=A/r,H=U*(t-e)+e;for(let V=0;V<=s;V++){const ne=V/s,O=ne*c+o,ae=Math.sin(O),G=Math.cos(O);C.x=H*ae,C.y=-U*n+m,C.z=H*G,h.push(C.x,C.y,C.z),S.set(ae,v,G).normalize(),f.push(S.x,S.y,S.z),p.push(ne,1-U),k.push(g++)}M.push(k)}for(let A=0;A<s;A++)for(let k=0;k<r;k++){const U=M[k][A],H=M[k+1][A],V=M[k+1][A+1],ne=M[k][A+1];(e>0||k!==0)&&(d.push(U,H,ne),E+=3),(t>0||k!==r-1)&&(d.push(H,V,ne),E+=3)}l.addGroup(_,E,0),_+=E}function L(S){const C=g,E=new He,v=new $;let A=0;const k=S===!0?e:t,U=S===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,m*U,0),f.push(0,U,0),p.push(.5,.5),g++;const H=g;for(let V=0;V<=s;V++){const O=V/s*c+o,ae=Math.cos(O),G=Math.sin(O);v.x=k*G,v.y=m*U,v.z=k*ae,h.push(v.x,v.y,v.z),f.push(0,U,0),E.x=ae*.5+.5,E.y=G*.5*U+.5,p.push(E.x,E.y),g++}for(let V=0;V<s;V++){const ne=C+V,O=H+V;S===!0?d.push(O,O+1,ne):d.push(O+1,O,ne),A+=3}l.addGroup(_,A,S===!0?1:2),_+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mf extends Zc{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new mf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Ha=new $,Ga=new $,gl=new $,Va=new jn;class Ib extends xn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Qs*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),f=new Map,p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:M,b:m,c:_}=Va;if(M.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),Va.getNormal(gl),h[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let b=0;b<3;b++){const L=(b+1)%3,S=h[b],C=h[L],E=Va[d[b]],v=Va[d[L]],A=`${S}_${C}`,k=`${C}_${S}`,U=f.get(k);U?(gl.dot(U.normal)<=r&&(p.push(E.x,E.y,E.z),p.push(v.x,v.y,v.z)),f.set(k,null)):f.has(A)||f.set(A,{index0:l[b],index1:l[L],normal:gl.clone()})}}for(const g of f.values())if(g){const{index0:M,index1:m}=g;Ha.fromBufferAttribute(o,M),Ga.fromBufferAttribute(o,m),p.push(Ha.x,Ha.y,Ha.z),p.push(Ga.x,Ga.y,Ga.z)}this.setAttribute("position",new Pt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(a-d)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new He:new $);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new $,s=[],r=[],a=[],o=new $,c=new _t;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new $)}r[0]=new $,a[0]=new $;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class jc extends Ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new He){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*d-p*h+this.aX,l=f*h+p*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class N0 extends jc{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Qc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let f=(a-r)/l-(o-r)/(l+d)+(o-a)/d,p=(o-a)/d-(c-a)/(d+h)+(c-o)/h;f*=d,p*=d,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Rd=new $,Cd=new $,_l=new Qc,xl=new Qc,vl=new Qc;class D0 extends Ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new $){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Cd.subVectors(s[0],s[1]).add(s[0]),l=Cd);const h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),p),M=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p);M<1e-4&&(M=1),g<1e-4&&(g=M),m<1e-4&&(m=M),_l.initNonuniformCatmullRom(l.x,h.x,f.x,d.x,g,M,m),xl.initNonuniformCatmullRom(l.y,h.y,f.y,d.y,g,M,m),vl.initNonuniformCatmullRom(l.z,h.z,f.z,d.z,g,M,m)}else this.curveType==="catmullrom"&&(_l.initCatmullRom(l.x,h.x,f.x,d.x,this.tension),xl.initCatmullRom(l.y,h.y,f.y,d.y,this.tension),vl.initCatmullRom(l.z,h.z,f.z,d.z,this.tension));return n.set(_l.calc(c),xl.calc(c),vl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new $().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ld(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function F0(i,e){const t=1-i;return t*t*e}function U0(i,e){return 2*(1-i)*i*e}function O0(i,e){return i*i*e}function kr(i,e,t,n){return F0(i,e)+U0(i,t)+O0(i,n)}function k0(i,e){const t=1-i;return t*t*t*e}function B0(i,e){const t=1-i;return 3*t*t*i*e}function z0(i,e){return 3*(1-i)*i*i*e}function $0(i,e){return i*i*i*e}function Br(i,e,t,n,s){return k0(i,e)+B0(i,t)+z0(i,n)+$0(i,s)}class gf extends Ai{constructor(e=new He,t=new He,n=new He,s=new He){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new He){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class H0 extends Ai{constructor(e=new $,t=new $,n=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Br(e,s.x,r.x,a.x,o.x),Br(e,s.y,r.y,a.y,o.y),Br(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _f extends Ai{constructor(e=new He,t=new He){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new He){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new He){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class G0 extends Ai{constructor(e=new $,t=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new $){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new $){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xf extends Ai{constructor(e=new He,t=new He,n=new He){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new He){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class V0 extends Ai{constructor(e=new $,t=new $,n=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new $){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(kr(e,s.x,r.x,a.x),kr(e,s.y,r.y,a.y),kr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vf extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new He){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Ld(o,c.x,l.x,d.x,h.x),Ld(o,c.y,l.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new He().fromArray(s))}return this}}var Pd=Object.freeze({__proto__:null,ArcCurve:N0,CatmullRomCurve3:D0,CubicBezierCurve:gf,CubicBezierCurve3:H0,EllipseCurve:jc,LineCurve:_f,LineCurve3:G0,QuadraticBezierCurve:xf,QuadraticBezierCurve3:V0,SplineCurve:vf});class W0 extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pd[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Pd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Id extends W0{constructor(e){super(),this.type="Path",this.currentPoint=new He,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new _f(this.currentPoint.clone(),new He(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new xf(this.currentPoint.clone(),new He(e,t),new He(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new gf(this.currentPoint.clone(),new He(e,t),new He(n,s),new He(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new vf(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+l,t+d,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new jc(e,t,n,s,r,a,o,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class q0 extends Id{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Id().fromJSON(s))}return this}}function X0(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=yf(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=j0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let d=o,h=c;for(let f=t;f<s;f+=t){const p=i[f],g=i[f+1];p<o&&(o=p),g<c&&(c=g),p>d&&(d=p),g>h&&(h=g)}l=Math.max(d-o,h-c),l=l!==0?32767/l:0}return Jr(r,a,t,o,c,l,0),a}function yf(i,e,t,n,s){let r;if(s===cg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nd(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(jr(r),r=r.next),r}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||tn(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&ig(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Y0(i,n,s,r):K0(i)){e.push(c.i,i.i,l.i),jr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=J0(ys(i),e),Jr(i,e,t,n,s,r,2)):a===2&&Z0(i,e,t,n,s,r):Jr(ys(i),e,t,n,s,r,1);break}}}function K0(i){const e=i.prev,t=i,n=i.next;if(tn(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,d=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=f&&g.y>=h&&g.y<=p&&Ir(s,o,r,c,a,l,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Y0(i,e,t,n){const s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,d=s.y,h=r.y,f=a.y,p=Math.min(o,c,l),g=Math.min(d,h,f),M=Math.max(o,c,l),m=Math.max(d,h,f),_=yc(p,g,e,t,n),b=yc(M,m,e,t,n);let L=i.prevZ,S=i.nextZ;for(;L&&L.z>=_&&S&&S.z<=b;){if(L.x>=p&&L.x<=M&&L.y>=g&&L.y<=m&&L!==s&&L!==a&&Ir(o,d,c,h,l,f,L.x,L.y)&&tn(L.prev,L,L.next)>=0||(L=L.prevZ,S.x>=p&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ir(o,d,c,h,l,f,S.x,S.y)&&tn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;L&&L.z>=_;){if(L.x>=p&&L.x<=M&&L.y>=g&&L.y<=m&&L!==s&&L!==a&&Ir(o,d,c,h,l,f,L.x,L.y)&&tn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=M&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Ir(o,d,c,h,l,f,S.x,S.y)&&tn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function J0(i,e){let t=i;do{const n=t.prev,s=t.next.next;!lr(n,s)&&Sf(n,t,t.next,s)&&Zr(n,s)&&Zr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return ys(t)}function Z0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ag(a,o)){let c=bf(a,o);a=ys(a,a.next),c=ys(c,c.next),Jr(a,e,t,n,s,r,0),Jr(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function j0(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=yf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(rg(l))}s.sort(Q0);for(let r=0;r<s.length;r++)t=eg(s[r],t);return t}function Q0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function eg(i,e){const t=tg(i,e);if(!t)return e;const n=bf(t,i);return ys(n,n.next),ys(t,t.next)}function tg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let d=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Mf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Zr(t,i)&&(h<d||h===d&&(t.x>a.x||t.x===a.x&&ng(a,t)))&&(a=t,d=h)}t=t.next}while(t!==o);return a}function ng(i,e){return tn(i.prev,i,e.prev)<0&&tn(e.next,i,i.next)<0}function ig(i,e,t,n){let s=i;do s.z===0&&(s.z=yc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sg(s)}function sg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function yc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Mf(i,e,t,n,s,r,a,o)}function ag(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!og(i,e)&&(Zr(i,e)&&Zr(e,i)&&lg(i,e)&&(tn(i.prev,i,e.prev)||tn(i,e.prev,e))||lr(i,e)&&tn(i.prev,i,i.next)>0&&tn(e.prev,e,e.next)>0)}function tn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Sf(i,e,t,n){const s=qa(tn(i,e,t)),r=qa(tn(i,e,n)),a=qa(tn(t,n,i)),o=qa(tn(t,n,e));return!!(s!==r&&a!==o||s===0&&Wa(i,t,e)||r===0&&Wa(i,n,e)||a===0&&Wa(t,i,n)||o===0&&Wa(t,e,n))}function Wa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function qa(i){return i>0?1:i<0?-1:0}function og(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Zr(i,e){return tn(i.prev,i,i.next)<0?tn(i,e,i.next)>=0&&tn(i,i.prev,e)>=0:tn(i,e,i.prev)<0||tn(i,i.next,e)<0}function lg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function bf(i,e){const t=Mc(i.i,i.x,i.y),n=Mc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nd(i,e,t,n){const s=Mc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class ug{static triangulate(e,t,n=2){return X0(e,t,n)}}class zr{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return zr.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Dd(e),Fd(n,e);let a=e.length;t.forEach(Dd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Fd(n,t[c]);const o=ug.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Dd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ef extends xn{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],d=1/t,h=new $,f=new He,p=new $,g=new $,M=new $;let m=0,_=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,p.x=_*1,p.y=-m,p.z=_*0,M.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:M.normalize(),c.push(M.x,M.y,M.z);break;default:m=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,p.x=_*1,p.y=-m,p.z=_*0,g.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),c.push(p.x,p.y,p.z),M.copy(g)}for(let b=0;b<=t;b++){const L=n+b*d*s,S=Math.sin(L),C=Math.cos(L);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*S,h.y=e[E].y,h.z=e[E].x*C,a.push(h.x,h.y,h.z),f.x=b/t,f.y=E/(e.length-1),o.push(f.x,f.y);const v=c[3*E+0]*S,A=c[3*E+1],k=c[3*E+0]*C;l.push(v,A,k)}}for(let b=0;b<t;b++)for(let L=0;L<e.length-1;L++){const S=L+b*e.length,C=S,E=S+e.length,v=S+e.length+1,A=S+1;r.push(C,E,A),r.push(v,A,E)}this.setIndex(r),this.setAttribute("position",new Pt(a,3)),this.setAttribute("uv",new Pt(o,2)),this.setAttribute("normal",new Pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ef(e.points,e.segments,e.phiStart,e.phiLength)}}class To extends xn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,f=t/c,p=[],g=[],M=[],m=[];for(let _=0;_<d;_++){const b=_*f-a;for(let L=0;L<l;L++){const S=L*h-r;g.push(S,-b,0),M.push(0,0,1),m.push(L/o),m.push(1-_/c)}}for(let _=0;_<c;_++)for(let b=0;b<o;b++){const L=b+l*_,S=b+l*(_+1),C=b+1+l*(_+1),E=b+1+l*_;p.push(L,S,E),p.push(S,C,E)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tf extends xn{constructor(e=new q0([new He(0,.5),new He(-.5,-.5),new He(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let d=0;d<e.length;d++)l(e[d]),this.addGroup(o,c,d),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Pt(s,3)),this.setAttribute("normal",new Pt(r,3)),this.setAttribute("uv",new Pt(a,2));function l(d){const h=s.length/3,f=d.extractPoints(t);let p=f.shape;const g=f.holes;zr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){const b=g[m];zr.isClockWise(b)===!0&&(g[m]=b.reverse())}const M=zr.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){const b=g[m];p=p.concat(b)}for(let m=0,_=p.length;m<_;m++){const b=p[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,_=M.length;m<_;m++){const b=M[m],L=b[0]+h,S=b[1]+h,C=b[2]+h;n.push(L,S,C),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return dg(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Tf(n,e.curveSegments)}}function dg(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class wf extends xn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new $,f=new $,p=[],g=[],M=[],m=[];for(let _=0;_<=n;_++){const b=[],L=_/n,S=a+L*o,C=e*Math.cos(S),E=Math.sqrt(e*e-C*C);let v=0;_===0&&a===0?v=.5/t:_===n&&c===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const k=A/t,U=s+k*r;h.x=-E*Math.cos(U),h.y=C,h.z=E*Math.sin(U),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),m.push(k+v,1-L),b.push(l++)}d.push(b)}for(let _=0;_<n;_++)for(let b=0;b<t;b++){const L=d[_][b+1],S=d[_][b],C=d[_+1][b],E=d[_+1][b+1];(_!==0||a>0)&&p.push(L,S,E),(_!==n-1||c<Math.PI)&&p.push(S,C,E)}this.setIndex(p),this.setAttribute("position",new Pt(g,3)),this.setAttribute("normal",new Pt(M,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Af extends xn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],d=[],h=[],f=new $,p=new $,g=new $;for(let M=0;M<=n;M++){const m=a+M/n*o;for(let _=0;_<=s;_++){const b=_/s*r;p.x=(e+t*Math.cos(m))*Math.cos(b),p.y=(e+t*Math.cos(m))*Math.sin(b),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),g.subVectors(p,f).normalize(),d.push(g.x,g.y,g.z),h.push(_/s),h.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){const _=(s+1)*M+m-1,b=(s+1)*(M-1)+m-1,L=(s+1)*(M-1)+m,S=(s+1)*M+m;c.push(_,b,S),c.push(b,L,S)}this.setIndex(c),this.setAttribute("position",new Pt(l,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Af(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function cr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Ud(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ud(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function On(i){const e={};for(let t=0;t<i.length;t++){const n=cr(i[t]);for(const s in n)e[s]=n[s]}return e}function Ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}const fg={clone:cr,merge:On};var pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ms extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new He().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class gg extends Ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class eu extends oi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class di extends eu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new He(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){js('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Nb extends oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=po,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _g extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xg extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ns(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Nr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function vg(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Od(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function yg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ur{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Mg extends ur{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xu,endingEnd:Xu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ku:r=e,o=2*t-n;break;case Yu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ku:a=e,c=2*n-t;break;case Yu:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}const l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),M=g*g,m=M*g,_=-f*m+2*f*M-f*g,b=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*g+1,L=(-1-p)*m+(1.5+p)*M+.5*g,S=p*m-p*M;for(let C=0;C!==o;++C)r[C]=_*a[d+C]+b*a[l+C]+L*a[c+C]+S*a[h+C];return r}}class Sg extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*d;return r}}class bg extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Eg extends ur{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){const g=(n-t)/(s-t),M=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*M+a[c+m]*g;return r}const f=o*2,p=e-1;for(let g=0;g!==o;++g){const M=a[l+g],m=a[c+g],_=p*f+g*2,b=h[_],L=h[_+1],S=e*f+g*2,C=d[S],E=d[S+1],v=wg(n,t,b,C,s);r[g]=Cf(v,M,L,E,m)}return r}}function Cf(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tg(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Cf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const c=Tg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}class hi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ns(t,this.TimeBufferType),this.values=ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ns(e.times,Array),values:ns(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Nr(e.settings)&&(n.settings={inTangents:ns(e.settings.inTangents,Array),outTangents:ns(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Eg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Nr(this.settings)&&(kd(this.settings.inTangents,e),kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Nr(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){lt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){lt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Fm(s))for(let o=0,c=s.length;o!==c;++o){const l=s[o];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{const h=o*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){const M=t[h+g];if(M!==t[f+g]||M!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Nr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=qr;class dr extends hi{constructor(e,t,n){super(e,t,n)}}dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Wr;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;class Lf extends hi{constructor(e,t,n,s){super(e,t,n,s)}}Lf.prototype.ValueTypeName="color";class Qr extends hi{constructor(e,t,n,s){super(e,t,n,s)}}Qr.prototype.ValueTypeName="number";class Ag extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t);let l=e*o;for(let d=l+o;l!==d;l+=4)Vi.slerpFlat(r,0,a,l-o,a,l,c);return r}}class ea extends hi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ag(this.times,this.values,this.getValueSize(),e)}}ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;class hr extends hi{constructor(e,t,n){super(e,t,n)}}hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Wr;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;class yo extends hi{constructor(e,t,n,s){super(e,t,n,s)}}yo.prototype.ValueTypeName="vector";class Rg{constructor(e="",t=-1,n=[],s=Em){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ci(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Lg(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(hi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const d=vg(c);c=Od(c,1,d),l=Od(l,1,d),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Qr(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],d=l.name.match(r);if(d&&d.length>1){const h=d[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Cg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qr;case"vector":case"vector2":case"vector3":case"vector4":return yo;case"color":return Lf;case"quaternion":return ea;case"bool":case"boolean":return dr;case"string":return hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Lg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Cg(i.type);if(i.times===void 0){const n=[],s=[];yg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Nr(i.settings)&&(t.settings={inTangents:ns(i.settings.inTangents,Float32Array),outTangents:ns(i.settings.outTangents,Float32Array)}),t}const zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zd(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Pg{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=l.length;h<f;h+=2){const p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ig=new Pg;class fr{constructor(e){this.manager=e!==void 0?e:Ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}fr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class Ng extends Error{constructor(e,t){super(e),this.response=t}}class Pf extends fr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Je("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Fi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0;let M=0;const m=new ReadableStream({start(_){b();function b(){h.read().then(({done:L,value:S})=>{if(L)_.close();else{M+=S.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:p});for(let E=0,v=d.length;E<v;E++){const A=d[E];A.onProgress&&A.onProgress(C)}_.enqueue(S),b()}},L=>{_.error(L)})}}});return new Response(m)}else throw new Ng(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{zi.add(`file:${e}`,l);const d=Fi[e];delete Fi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{const d=Fi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let h=0,f=d.length;h<f;h++){const p=d[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Os=new WeakMap;class Dg extends fr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Os.get(a);h===void 0&&(h=[],Os.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=Kr("img");function c(){d(),t&&t(this);const h=Os.get(this)||[];for(let f=0;f<h.length;f++){const p=h[f];p.onLoad&&p.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function l(h){d(),s&&s(h),zi.remove(`image:${e}`);const f=Os.get(this)||[];for(let p=0;p<f.length;p++){const g=f[p];g.onError&&g.onError(h)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Fg extends fr{constructor(e){super(e)}load(e,t,n,s){const r=new mn,a=new Dg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class sa extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Db extends sa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const yl=new _t,$d=new $,Hd=new $;class tu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yr,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Xr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xa=new $,Ka=new Vi,mi=new $;class If extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,Ka,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ka,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xa,Ka,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,Ka,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ji=new $,Gd=new He,Vd=new He;class qn extends If{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Gd,Vd),t.subVectors(Vd,Gd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ug extends tu{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Og extends sa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ug}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class kg extends tu{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}}class Bg extends sa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class nu extends If{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class zg extends tu{constructor(){super(new nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $g extends sa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new zg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Fb extends sa{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){const t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}}class $r{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ml=new WeakMap;class Hg extends fr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Je("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Je("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Ml.has(a)===!0?(s&&s(Ml.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ml.set(c,l),zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ks=-90,Bs=1;class Sc extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(ks,Bs,e,t);s.layers=this.layers,this.add(s);const r=new qn(ks,Bs,e,t);r.layers=this.layers,this.add(r);const a=new qn(ks,Bs,e,t);a.layers=this.layers,this.add(a);const o=new qn(ks,Bs,e,t);o.layers=this.layers,this.add(o);const c=new qn(ks,Bs,e,t);c.layers=this.layers,this.add(c);const l=new qn(ks,Bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Gg extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const iu="\\[\\]\\.:\\/",Vg=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",Wg="[^"+iu.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",su),Xg=/(WCOD+)?/.source.replace("WCOD",Wg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),Yg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),Jg=new RegExp("^"+qg+Xg+Kg+Yg+"$"),Zg=["material","materials","bones","map"];class jg{constructor(e,t,n){const s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ot.Composite(e,t,n):new Ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){const t=Jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[s];if(a===void 0){const l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=jg;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Wd=new _t;class Ub{constructor(e,t,n=0,s=1/0){this.ray=new na(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Vc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Wd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(e,t=!0,n=[]){return bc(e,this,n,t),n.sort(qd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)bc(e[s],this,n,t);return n.sort(qd),n}}function qd(i,e){return i.distance-e.distance}function bc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)bc(r[a],e,t,!0)}}class Ob{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Je("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}class kb{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Xd=new $,Ya=new $,zs=new $,$s=new $,Sl=new $,Qg=new $,e_=new $;class Bb{constructor(e=new $,t=new $){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Xd.subVectors(e,this.start),Ya.subVectors(this.end,this.start);const n=Ya.dot(Ya);if(n===0)return 0;let r=Ya.dot(Xd)/n;return t&&(r=ot(r,0,1)),r}closestPointToPoint(e,t,n){const s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Qg,n=e_){const s=10000000000000001e-32;let r,a;const o=this.start,c=e.start,l=this.end,d=e.end;zs.subVectors(l,o),$s.subVectors(d,c),Sl.subVectors(o,c);const h=zs.dot(zs),f=$s.dot($s),p=$s.dot(Sl);if(h<=s&&f<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(h<=s)r=0,a=p/f,a=ot(a,0,1);else{const g=zs.dot(Sl);if(f<=s)a=0,r=ot(-g/h,0,1);else{const M=zs.dot($s),m=h*f-M*M;m!==0?r=ot((M*p-g*f)/m,0,1):r=0,a=(M*r+p)/f,a<0?(a=0,r=ot(-g/h,0,1)):a>1&&(a=1,r=ot((M-g)/h,0,1))}}return t.copy(o).addScaledVector(zs,r),n.copy(c).addScaledVector($s,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class zb extends cf{constructor(e=10,t=10,n=4473924,s=8947848){n=new rt(n),s=new rt(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let f=0,p=0,g=-o;f<=t;f++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const M=f===r?n:s;M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3,M.toArray(l,p),p+=3}const d=new xn;d.setAttribute("position",new Pt(c,3)),d.setAttribute("color",new Pt(l,3));const h=new Yc({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class $b extends ls{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Kd(i,e,t,n){const s=t_(n);switch(t){case Yh:return i*e;case Fc:return i*e/s.components*s.byteLength;case Uc:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case Oc:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case kc:return i*e*4/s.components*s.byteLength;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:case Wl:return Math.max(i,16)*Math.max(e,8)/4;case Hl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Xl:case Yl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kl:case ho:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hc:case fc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fo:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t_(i){switch(i){case Xn:case Wh:return{byteLength:1,components:1};case Vr:case qh:case Ti:return{byteLength:2,components:1};case Nc:case Dc:return{byteLength:2,components:4};case Ei:case Ic:case Qn:return{byteLength:4,components:1};case Xh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function n_(i){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){const g=h[f],M=h[p];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){const M=h[p];i.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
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
#endif`,r_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c_=`#ifdef USE_AOMAP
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
#endif`,u_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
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
#endif`,h_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,A_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",N_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,V_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q_=`PhysicalMaterial material;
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
#endif`,ex=`uniform sampler2D dfgLUT;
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
}`,tx=`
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
#endif`,nx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hx=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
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
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tx=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$x=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform float backgroundBlurriness;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,dv=`#define DISTANCE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,wv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Lv=`uniform float size;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Nv=`uniform vec3 color;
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
}`,Dv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:r_,alphamap_pars_fragment:a_,alphatest_fragment:o_,alphatest_pars_fragment:l_,aomap_fragment:c_,aomap_pars_fragment:u_,batching_pars_vertex:d_,batching_vertex:h_,begin_vertex:f_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:__,clipping_planes_fragment:x_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:y_,clipping_planes_vertex:M_,color_fragment:S_,color_pars_fragment:b_,color_pars_vertex:E_,color_vertex:T_,common:w_,defaultnormal_vertex:A_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:L_,emissivemap_pars_fragment:P_,colorspace_fragment:I_,colorspace_pars_fragment:N_,envmap_fragment:D_,envmap_common_pars_fragment:F_,envmap_pars_fragment:U_,envmap_pars_vertex:O_,envmap_physical_pars_fragment:K_,envmap_vertex:k_,fog_vertex:B_,fog_pars_vertex:z_,fog_fragment:$_,fog_pars_fragment:H_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:V_,lights_lambert_fragment:W_,lights_lambert_pars_fragment:q_,lights_pars_begin:X_,lights_toon_fragment:Y_,lights_toon_pars_fragment:J_,lights_phong_fragment:Z_,lights_phong_pars_fragment:j_,lights_physical_fragment:Q_,lights_physical_pars_fragment:ex,lights_fragment_begin:tx,lights_fragment_maps:nx,lights_fragment_end:ix,lightprobes_pars_fragment:sx,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:ox,logdepthbuf_vertex:lx,map_fragment:cx,map_pars_fragment:ux,map_particle_fragment:dx,map_particle_pars_fragment:hx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:_x,morphtarget_pars_vertex:xx,morphtarget_vertex:vx,normal_fragment_begin:yx,normal_fragment_maps:Mx,normal_pars_fragment:Sx,normal_pars_vertex:bx,normal_vertex:Ex,normalmap_pars_fragment:Tx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Cx,opaque_fragment:Lx,packing:Px,premultiplied_alpha_fragment:Ix,project_vertex:Nx,dithering_fragment:Dx,dithering_pars_fragment:Fx,roughnessmap_fragment:Ux,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Bx,shadowmap_vertex:zx,shadowmask_pars_fragment:$x,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:Vx,skinnormal_vertex:Wx,specularmap_fragment:qx,specularmap_pars_fragment:Xx,tonemapping_fragment:Kx,tonemapping_pars_fragment:Yx,transmission_fragment:Jx,transmission_pars_fragment:Zx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:av,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:uv,distance_frag:dv,equirect_vert:hv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:_v,meshlambert_vert:xv,meshlambert_frag:vv,meshmatcap_vert:yv,meshmatcap_frag:Mv,meshnormal_vert:Sv,meshnormal_frag:bv,meshphong_vert:Ev,meshphong_frag:Tv,meshphysical_vert:wv,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Lv,points_frag:Pv,shadow_vert:Iv,shadow_frag:Nv,sprite_vert:Dv,sprite_frag:Fv},Be={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},yi={basic:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:On([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:On([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:On([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new rt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:On([Be.points,Be.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:On([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:On([Be.common,Be.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:On([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:On([Be.sprite,Be.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:On([Be.common,Be.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:On([Be.lights,Be.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};yi.physical={uniforms:On([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Ja={r:0,b:0,g:0},Uv=new _t,Df=new ht;Df.set(-1,0,0,0,1,0,0,0,1);function Ov(i,e,t,n,s,r){const a=new rt(0);let o=s===!0?0:1,c,l,d=null,h=0,f=null;function p(b){let L=b.isScene===!0?b.background:null;if(L&&L.isTexture){const S=b.backgroundBlurriness>0;L=e.get(L,S)}return L}function g(b){let L=!1;const S=p(b);S===null?m(a,o):S&&S.isColor&&(m(S,1),L=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,L){const S=p(L);S&&S.isCubeTexture?(l===void 0&&(l=new li(new ia(1,1,1),new Ms({name:"BackgroundCubeMaterial",uniforms:cr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(L.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Df),l.material.toneMapped=bt.getTransfer(S.colorSpace)!==Ut,(d!==S||h!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,h=S.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new li(new To(2,2),new Ms({name:"BackgroundMaterial",uniforms:cr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.toneMapped=bt.getTransfer(S.colorSpace)!==Ut,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||h!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=S,h=S.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,L){b.getRGB(Ja,Rf(i)),t.buffers.color.setClear(Ja.r,Ja.g,Ja.b,L,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,L=1){a.set(b),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:g,addToRenderList:M,dispose:_}}function kv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(H,V,ne,O,ae){let G=!1;const Z=h(H,O,ne,V);r!==Z&&(r=Z,l(r.object)),G=p(H,O,ne,ae),G&&g(H,O,ne,ae),ae!==null&&e.update(ae,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(H,V,ne,O),ae!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ae).buffer))}function c(){return i.createVertexArray()}function l(H){return i.bindVertexArray(H)}function d(H){return i.deleteVertexArray(H)}function h(H,V,ne,O){const ae=O.wireframe===!0;let G=n[V.id];G===void 0&&(G={},n[V.id]=G);const Z=H.isInstancedMesh===!0?H.id:0;let me=G[Z];me===void 0&&(me={},G[Z]=me);let X=me[ne.id];X===void 0&&(X={},me[ne.id]=X);let re=X[ae];return re===void 0&&(re=f(c()),X[ae]=re),re}function f(H){const V=[],ne=[],O=[];for(let ae=0;ae<t;ae++)V[ae]=0,ne[ae]=0,O[ae]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:ne,attributeDivisors:O,object:H,attributes:{},index:null}}function p(H,V,ne,O){const ae=r.attributes,G=V.attributes;let Z=0;const me=ne.getAttributes();for(const X in me)if(me[X].location>=0){const le=ae[X];let Ce=G[X];if(Ce===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(Ce=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(Ce=H.instanceColor)),le===void 0||le.attribute!==Ce||Ce&&le.data!==Ce.data)return!0;Z++}return r.attributesNum!==Z||r.index!==O}function g(H,V,ne,O){const ae={},G=V.attributes;let Z=0;const me=ne.getAttributes();for(const X in me)if(me[X].location>=0){let le=G[X];le===void 0&&(X==="instanceMatrix"&&H.instanceMatrix&&(le=H.instanceMatrix),X==="instanceColor"&&H.instanceColor&&(le=H.instanceColor));const Ce={};Ce.attribute=le,le&&le.data&&(Ce.data=le.data),ae[X]=Ce,Z++}r.attributes=ae,r.attributesNum=Z,r.index=O}function M(){const H=r.newAttributes;for(let V=0,ne=H.length;V<ne;V++)H[V]=0}function m(H){_(H,0)}function _(H,V){const ne=r.newAttributes,O=r.enabledAttributes,ae=r.attributeDivisors;ne[H]=1,O[H]===0&&(i.enableVertexAttribArray(H),O[H]=1),ae[H]!==V&&(i.vertexAttribDivisor(H,V),ae[H]=V)}function b(){const H=r.newAttributes,V=r.enabledAttributes;for(let ne=0,O=V.length;ne<O;ne++)V[ne]!==H[ne]&&(i.disableVertexAttribArray(ne),V[ne]=0)}function L(H,V,ne,O,ae,G,Z){Z===!0?i.vertexAttribIPointer(H,V,ne,ae,G):i.vertexAttribPointer(H,V,ne,O,ae,G)}function S(H,V,ne,O){M();const ae=O.attributes,G=ne.getAttributes(),Z=V.defaultAttributeValues;for(const me in G){const X=G[me];if(X.location>=0){let re=ae[me];if(re===void 0&&(me==="instanceMatrix"&&H.instanceMatrix&&(re=H.instanceMatrix),me==="instanceColor"&&H.instanceColor&&(re=H.instanceColor)),re!==void 0){const le=re.normalized,Ce=re.itemSize,ze=e.get(re);if(ze===void 0)continue;const ie=ze.buffer,Ie=ze.type,Ne=ze.bytesPerElement,Ge=Ie===i.INT||Ie===i.UNSIGNED_INT||re.gpuType===Ic;if(re.isInterleavedBufferAttribute){const Le=re.data,nt=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,Ft=re.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Ze=0;Ze<X.locationSize;Ze++)_(X.location+Ze,Le.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Ze=0;Ze<X.locationSize;Ze++)m(X.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ze=0;Ze<X.locationSize;Ze++)L(X.location+Ze,Ce/X.locationSize,Ie,le,nt*Ne,(Ft+Ce/X.locationSize*Ze)*Ne,Ge)}else{if(re.isInstancedBufferAttribute){for(let Le=0;Le<X.locationSize;Le++)_(X.location+Le,re.meshPerAttribute);H.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Le=0;Le<X.locationSize;Le++)m(X.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Le=0;Le<X.locationSize;Le++)L(X.location+Le,Ce/X.locationSize,Ie,le,Ce*Ne,Ce/X.locationSize*Le*Ne,Ge)}}else if(Z!==void 0){const le=Z[me];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(X.location,le);break;case 3:i.vertexAttrib3fv(X.location,le);break;case 4:i.vertexAttrib4fv(X.location,le);break;default:i.vertexAttrib1fv(X.location,le)}}}}b()}function C(){k();for(const H in n){const V=n[H];for(const ne in V){const O=V[ne];for(const ae in O){const G=O[ae];for(const Z in G)d(G[Z].object),delete G[Z];delete O[ae]}}delete n[H]}}function E(H){if(n[H.id]===void 0)return;const V=n[H.id];for(const ne in V){const O=V[ne];for(const ae in O){const G=O[ae];for(const Z in G)d(G[Z].object),delete G[Z];delete O[ae]}}delete n[H.id]}function v(H){for(const V in n){const ne=n[V];for(const O in ne){const ae=ne[O];if(ae[H.id]===void 0)continue;const G=ae[H.id];for(const Z in G)d(G[Z].object),delete G[Z];delete ae[H.id]}}}function A(H){for(const V in n){const ne=n[V],O=H.isInstancedMesh===!0?H.id:0,ae=ne[O];if(ae!==void 0){for(const G in ae){const Z=ae[G];for(const me in Z)d(Z[me].object),delete Z[me];delete ae[G]}delete ne[O],Object.keys(ne).length===0&&delete n[V]}}}function k(){U(),a=!0,r!==s&&(r=s,l(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:U,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:m,disableUnusedAttributes:b}}function Bv(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let f=0;for(let p=0;p<d;p++)f+=l[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==si&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const A=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Xn&&v!==Qn&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Je("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:b,maxVaryings:L,maxFragmentUniforms:S,maxSamples:C,samples:E}}function $v(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ts,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,p){const g=h.clippingPlanes,M=h.clipIntersection,m=h.clipShadows,_=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{const b=r?0:n,L=b*4;let S=_.clippingState||null;c.value=S,S=d(g,f,L,p);for(let C=0;C!==L;++C)S[C]=t[C];_.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,p,g){const M=h!==null?h.length:0;let m=null;if(M!==0){if(m=c.value,g!==!0||m===null){const _=p+M*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<_)&&(m=new Float32Array(_));for(let L=0,S=p;L!==M;++L,S+=4)a.copy(h[L]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class ru extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new df(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ia(5,5,5),r=new Ms({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:Zs});r.uniforms.tEquirect.value=t;const a=new li(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=An),new Sc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Yd=256,Hv=3,Gv=20,Ff=256,Uf=16,Vv=3,Wv=new $,qv=new rt;class Mo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sc(1,10,null),this._boxMesh=new li(new ia(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Wv}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(qv));const m=new Sc(n,s,d);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=g,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yd,sf(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===Gr?this._setSize(e.image.length===0?Yd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Jd(e,!1,!1),n=Math.log2(e)-Hv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===Gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xv(),this._integrationMaterial=Kv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Uf);for(let a=0;a<=n;a++){const o=Mo.lodToRoughness(a,n);if(a>n-Vv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Jd(i,e,t){return new ru(i,{minFilter:bi,generateMipmaps:e,type:Ti,colorSpace:Kn,depthBuffer:t})}function ra(i,e,t){return new Ms({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:$n,blending:Zs,depthTest:!1,depthWrite:!1})}function Xv(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function Kv(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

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
	`)}function Yv(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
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
	`)}function Zd(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){const p=f.mapping;if(p===Go||p===Vo)if(e.has(f)){const g=e.get(f).texture;return o(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new ru(g.height);return M.fromEquirectangularTexture(i,f),e.set(f,M),f.addEventListener("dispose",l),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const p=f.mapping,g=p===Go||p===Vo,M=p===ir||p===Gr;if(g||M){let m=t.get(f);const _=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Mo(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{const b=f.image;return g&&b&&b.height>0||M&&b&&c(b)?(n===null&&(n=new Mo(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",d),m.texture):null}}}return f}function o(f,p){return p===Go?f.mapping=ir:p===Vo&&(f.mapping=Gr),f}function c(f){let p=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&p++;return p===g}function l(f){const p=f.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(f){const p=f.target;p.removeEventListener("dispose",d);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Zv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&js("WebGLRenderer: "+n+" extension not supported."),s}}}function jv(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(g){const M=g.attributes;for(const m in M)e.update(M[m],i.ARRAY_BUFFER)}function h(g){const M=g.index,m=g.attributes.position;let _=0;if(m===void 0)return;const b=M!==null?M.array.length:m.array.length/3-1,L=m.count>=65535?of:af,S=new L(Math.ceil(b/3)*6,1),C=S.array;if(M!==null){const v=M.array;_=M.version;for(let A=0,k=0;A<b;A+=3){const U=v[A+0],H=v[A+1],V=v[A+2];C[k++]=U,C[k++]=H,C[k++]=H,C[k++]=V,C[k++]=V,C[k++]=U}}else{_=m.version;for(let v=0,A=0;v<b;v+=3){const k=v+0,U=v+1,H=v+2;C[A++]=k,C[A++]=U,C[A++]=U,C[A++]=H,C[A++]=H,C[A++]=k}}S.version=_;const E=r.get(g);E&&e.remove(E),r.set(g,S)}function f(g){const M=r.get(g);if(M){const m=g.index;m!==null&&M.version<m.version&&h(g)}else h(g);return r.get(g)}function p(){for(const g in s){const M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:d,getWireframeAttribute:f,dispose:p}}function Qv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function l(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function d(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let M=0;for(let m=0;m<p;m++)M+=f[m];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function ey(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,e,t){const n=new WeakMap,s=new Bt;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let k=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let L=0;p===!0&&(L=1),g===!0&&(L=2),M===!0&&(L=3);let S=o.attributes.position.count*L,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*C*4*h),v=new Gc(E,S,C,h);v.type=Qn,v.needsUpdate=!0;const A=L*4;for(let U=0;U<h;U++){const H=m[U],V=_[U],ne=b[U],O=S*C*4*U;for(let ae=0;ae<H.count;ae++){const G=ae*A;p===!0&&(s.fromBufferAttribute(H,ae),E[O+G+0]=s.x,E[O+G+1]=s.y,E[O+G+2]=s.z,E[O+G+3]=0),g===!0&&(s.fromBufferAttribute(V,ae),E[O+G+4]=s.x,E[O+G+5]=s.y,E[O+G+6]=s.z,E[O+G+7]=0),M===!0&&(s.fromBufferAttribute(ne,ae),E[O+G+8]=s.x,E[O+G+9]=s.y,E[O+G+10]=s.z,E[O+G+11]=ne.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new He(S,C)},n.set(o,f),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ny(i,e,t,n,s){let r=new WeakMap;function a(l){const d=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return f}function o(){r=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const iy={[Uh]:"LINEAR_TONE_MAPPING",[Oh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[Bh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Hh]:"NEUTRAL_TONE_MAPPING",[zh]:"CUSTOM_TONE_MAPPING"};function sy(i,e,t,n,s,r){const a=new ai(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new xn;d.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Pt([0,2,0,0,2,0],2));const h=new gg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new li(d,h),p=new nu(-1,1,1,-1,0,1);let g=null,M=null,m=!1,_,b=null,L=[],S=!1;this.setSize=function(C,E){a.setSize(C,E),o!==null&&o.setSize(C,E),c!==null&&c.setSize(C,E);for(let v=0;v<L.length;v++){const A=L[v];A.setSize&&A.setSize(C,E)}},this.setEffects=function(C){L=C,S=L.length>0&&L[0].isRenderPass===!0;const E=a.width,v=a.height;L.length>0&&o===null&&(o=new ai(E,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),c=new ai(E,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));const A=s===!0&&L.some(k=>k.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&l===null&&(l=new or(E,v),r===!0&&(l.format=rs,l.type=rr)),a.dispose(),a.depthTexture=A?l:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let k=0;k<L.length;k++){const U=L[k];U.setSize&&U.setSize(E,v),A&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(C,E){if(m||C.toneMapping===$i&&L.length===0)return!1;if(b=E,E!==null){const v=E.width,A=E.height;(a.width!==v||a.height!==A)&&this.setSize(v,A)}return S===!1&&C.setRenderTarget(a),_=C.toneMapping,C.toneMapping=$i,!0},this.hasRenderPass=function(){return S},this.end=function(C,E){C.toneMapping=_,m=!0;let v=a,A=o;for(let k=0;k<L.length;k++){const U=L[k];U.enabled!==!1&&(U.render(C,A,v,E),U.needsSwap!==!1&&(v=A,A=A===o?c:o))}if(g!==C.outputColorSpace||M!==C.toneMapping){g=C.outputColorSpace,M=C.toneMapping,h.defines={},bt.getTransfer(g)===Ut&&(h.defines.SRGB_TRANSFER="");const k=iy[M];k&&(h.defines[k]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,C.setRenderTarget(b),C.render(f,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const Of=new mn,kf=new or(1,1),Bf=new hf(1),zf=new Gc,$f=new a0,Hf=new df,Qd=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function pr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Qd[s];if(r===void 0&&(r=new Float32Array(s),Qd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function gn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wo(i,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ry(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ay(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function oy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function ly(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function cy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),_n(t,n)}}function uy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),_n(t,n)}}function dy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),_n(t,n)}}function hy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function py(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function my(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function gy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _y(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function xy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function vy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Ao(i){return i.version===0&&(i.compareFunction=ef,i.needsUpdate=!0),i}function yy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ao(kf):r=Of,t.setTexture2D(e||r,s)}function My(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||$f,s)}function Sy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ao(Bf):r=Hf,t.setTextureCube(e||r,s)}function by(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function Ey(i){switch(i){case 5126:return ry;case 35664:return ay;case 35665:return oy;case 35666:return ly;case 35674:return cy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return hy;case 35667:case 35671:return fy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return _y;case 36295:return xy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}function Ty(i,e){i.uniform1fv(this.addr,e)}function wy(i,e){const t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ay(i,e){const t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ry(i,e){const t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function Cy(i,e){const t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ly(i,e){const t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Py(i,e){const t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iy(i,e){i.uniform1iv(this.addr,e)}function Ny(i,e){i.uniform2iv(this.addr,e)}function Dy(i,e){i.uniform3iv(this.addr,e)}function Fy(i,e){i.uniform4iv(this.addr,e)}function Uy(i,e){i.uniform1uiv(this.addr,e)}function Oy(i,e){i.uniform2uiv(this.addr,e)}function ky(i,e){i.uniform3uiv(this.addr,e)}function By(i,e){i.uniform4uiv(this.addr,e)}function zy(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ao(kf):a=Of;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $y(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||$f,r[a])}function Hy(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ao(Bf):a=Hf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gy(i,e,t){const n=this.cache,s=e.length,r=wo(t,s);gn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function Vy(i){switch(i){case 5126:return Ty;case 35664:return wy;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Ly;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ny;case 35668:case 35672:return Dy;case 35669:case 35673:return Fy;case 5125:return Uy;case 36294:return Oy;case 36295:return ky;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}class Wy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ey(t.type)}}class qy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vy(t.type)}}class Xy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const bl=/(\w+)(\])?(\[|\.)?/g;function sh(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){const n=i.name,s=n.length;for(bl.lastIndex=0;;){const r=bl.exec(n),a=bl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sh(t,l===void 0?new Wy(o,i,e):new qy(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Xy(o),sh(t,h)),t=h}}}class ao{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ky(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function rh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Yy=37297;let Jy=0;function Zy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ah=new ht;function jy(i){bt._getMatrix(ah,bt.workingColorSpace,i);const e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function oh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zy(i.getShaderSource(e),o)}else return r}function Qy(i,e){const t=jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const eM={[Uh]:"Linear",[Oh]:"Reinhard",[kh]:"Cineon",[Bh]:"ACESFilmic",[$h]:"AgX",[Hh]:"Neutral",[zh]:"Custom"};function tM(i,e){const t=eM[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Za=new $;function nM(){bt.getLuminanceCoefficients(Za);const i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function sM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Dr(i){return i!==""}function lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(aM,oM)}function oM(i,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ec(t)}const lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(lM,cM)}function cM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const uM={[eo]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function dM(i){return uM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const hM={[Gr]:"ENVMAP_MODE_REFRACTION"};function fM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pM={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Mm]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function mM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pM[i.combine]||"ENVMAP_BLENDING_NONE"}function gM(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=dM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=fM(t),h=mM(t),f=iM(t),p=sM(r),g=s.createProgram();let M,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Dr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Dr).join(`
`),m.length>0&&(m+=`
`)):(M=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),m=[dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?xt.tonemapping_pars_fragment:"",t.toneMapping!==$i?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Ec(a),a=lh(a,t),a=ch(a,t),o=Ec(o),o=lh(o,t),o=ch(o,t),a=uh(a),o=uh(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===Ju?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ju?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=_+M+a,L=_+m+o,S=rh(s,s.VERTEX_SHADER,b),C=rh(s,s.FRAGMENT_SHADER,L);s.attachShader(g,S),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(U){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(S)||"",ne=s.getShaderInfoLog(C)||"",O=H.trim(),ae=V.trim(),G=ne.trim();let Z=!0,me=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,C);else{const X=oh(s,S,"vertex"),re=oh(s,C,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+O+`
`+X+`
`+re)}else O!==""?Je("WebGLProgram: Program Info Log:",O):(ae===""||G==="")&&(me=!1);me&&(U.diagnostics={runnable:Z,programLog:O,vertexShader:{log:ae,prefix:M},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(C),v=new ao(s,g),A=rM(s,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(g,Yy)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=C,this}let _M=0;class xM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new vM(e),t.set(e,n)),n}}class vM{constructor(e){this.id=_M++,this.code=e,this.usedTimes=0}}function yM(i){return i===vs||i===ho||i===fo}function MM(i,e,t,n,s,r){const a=new Vc,o=new xM,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,A,k,U,H,V){const ne=U.fog,O=H.geometry,ae=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Z=e.get(v.envMap||ae,G),me=f[v.type];let X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Je("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=re!==void 0?re.length:0;let Ce=0;O.morphAttributes.position!==void 0&&(Ce=1),O.morphAttributes.normal!==void 0&&(Ce=2),O.morphAttributes.color!==void 0&&(Ce=3);let ze,ie,Ie,Ne;if(me){const Oe=yi[me];ze=Oe.vertexShader,ie=Oe.fragmentShader}else{ze=v.vertexShader,ie=v.fragmentShader;const Oe=o.getVertexShaderStage(v),Ct=o.getFragmentShaderStage(v);o.update(v,Oe,Ct),Ie=Oe.id,Ne=Ct.id}const Ge=i.getRenderTarget(),Le=i.state.buffers.depth.getReversed(),nt=H.isInstancedMesh===!0,Ft=H.isBatchedMesh===!0,Ze=!!v.map,ft=!!v.matcap,it=!!Z,Xe=it&&Z.isPMREMTexture===!0,wt=!!v.aoMap,Ht=!!v.lightMap,Zt=!!v.bumpMap&&v.wireframe===!1,Et=!!v.normalMap,jt=!!v.displacementMap,Gt=!!v.emissiveMap,Bn=!!v.metalnessMap,Nn=!!v.roughnessMap,sn=v.anisotropy>0,W=v.clearcoat>0,vn=v.diffuseRoughness>0,zt=v.dispersion>0,vt=v.retroreflectivity>0,Ue=v.iridescence>0,qt=v.sheen>0,et=v.transmission>0,at=sn&&!!v.anisotropyMap,F=W&&!!v.clearcoatMap,T=W&&!!v.clearcoatNormalMap,J=W&&!!v.clearcoatRoughnessMap,ye=vn&&!!v.diffuseRoughnessMap,_e=Ue&&!!v.iridescenceMap,we=Ue&&!!v.iridescenceThicknessMap,De=qt&&!!v.sheenColorMap,de=qt&&!!v.sheenRoughnessMap,pe=!!v.specularMap,Ae=!!v.specularColorMap,B=!!v.specularIntensityMap,he=et&&!!v.transmissionMap,oe=et&&!!v.thicknessMap,Re=!!v.gradientMap,Me=!!v.alphaMap,be=v.alphaTest>0,Ye=!!v.alphaHash,pt=!!v.extensions;let Se=$i;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Qe=Xe?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ct={shaderID:me,shaderType:v.type,shaderName:v.name,vertexShader:ze,fragmentShader:ie,defines:v.defines,customVertexShaderID:Ie,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ft,batchingColor:Ft&&H._colorsTexture!==null,instancing:nt,instancingColor:nt&&H.instanceColor!==null,instancingMorph:nt&&H.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:ft,envMap:it,envMapMode:it&&Z.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Qe.length-1:null,envMapSize:Xe?Qe[0].width:null,aoMap:wt,lightMap:Ht,bumpMap:Zt,normalMap:Et,displacementMap:jt,emissiveMap:Gt,normalMapObjectSpace:Et&&v.normalMapType===Am,normalMapTangentSpace:Et&&v.normalMapType===po,packedNormalMap:Et&&v.normalMapType===po&&yM(v.normalMap.format),metalnessMap:Bn,roughnessMap:Nn,anisotropy:sn,anisotropyMap:at,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:vn,diffuseRoughnessMap:ye,dispersion:zt,retroreflection:vt,iridescence:Ue,iridescenceMap:_e,iridescenceThicknessMap:we,sheen:qt,sheenColorMap:De,sheenRoughnessMap:de,specularMap:pe,specularColorMap:Ae,specularIntensityMap:B,transmission:et,transmissionMap:he,thicknessMap:oe,gradientMap:Re,opaque:v.transparent===!1&&v.blending===Ur&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:be,alphaHash:Ye,combine:v.combine,mapUv:Ze&&p(v.map.channel),aoMapUv:wt&&p(v.aoMap.channel),lightMapUv:Ht&&p(v.lightMap.channel),bumpMapUv:Zt&&p(v.bumpMap.channel),normalMapUv:Et&&p(v.normalMap.channel),displacementMapUv:jt&&p(v.displacementMap.channel),emissiveMapUv:Gt&&p(v.emissiveMap.channel),metalnessMapUv:Bn&&p(v.metalnessMap.channel),roughnessMapUv:Nn&&p(v.roughnessMap.channel),anisotropyMapUv:at&&p(v.anisotropyMap.channel),clearcoatMapUv:F&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(v.sheenRoughnessMap.channel),specularMapUv:pe&&p(v.specularMap.channel),specularColorMapUv:Ae&&p(v.specularColorMap.channel),specularIntensityMapUv:B&&p(v.specularIntensityMap.channel),transmissionMapUv:he&&p(v.transmissionMap.channel),thicknessMapUv:oe&&p(v.thicknessMap.channel),alphaMapUv:Me&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Et||sn),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(Ze||Me),fog:!!ne,useFog:v.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&Et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Le,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ce,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:V.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mi,flipSided:v.side===$n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&v.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function M(v){const A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)A.push(k),A.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(m(A,v),_(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function _(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){const A=f[v.type];let k;if(A){const U=yi[A];k=fg.clone(U.uniforms)}else k=v.uniforms;return k}function L(v,A){let k=d.get(A);return k!==void 0?++k.usedTimes:(k=new gM(i,A,v,s),l.push(k),d.set(A,k)),k}function S(v){if(--v.usedTimes===0){const A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),d.delete(v.cacheKey),v.destroy()}}function C(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:b,acquireProgram:L,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:E}}function SM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function bM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,g,M,m,_){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:p,material:g,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:m,group:_},i[e]=b):(b.id=f.id,b.object=f,b.geometry=p,b.material=g,b.materialVariant=a(f),b.groupOrder=M,b.renderOrder=f.renderOrder,b.z=m,b.group=_),e++,b}function c(f,p,g,M,m,_,b){b.reversedDepth===!0&&(m=-m);const L=o(f,p,g,M,m,_);g.transmission>0?n.push(L):g.transparent===!0?s.push(L):t.push(L)}function l(f,p,g,M,m,_){const b=o(f,p,g,M,m,_);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):t.unshift(b)}function d(f,p){t.length>1&&t.sort(f||bM),n.length>1&&n.sort(p||hh),s.length>1&&s.sort(p||hh)}function h(){for(let f=e,p=i.length;f<p;f++){const g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function EM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new fh,i.set(n,[a])):s>=r.length?(a=new fh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function TM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new rt};break;case"SpotLight":t={position:new $,direction:new $,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function wM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let AM=0;function RM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CM(i){const e=new TM,t=wM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new $);const s=new $,r=new _t,a=new _t;function o(l){let d=0,h=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let p=0,g=0,M=0,m=0,_=0,b=0,L=0,S=0,C=0,E=0,v=0,A=0,k=0,U=0;l.sort(RM);for(let V=0,ne=l.length;V<ne;V++){const O=l[V],ae=O.color,G=O.intensity,Z=O.distance;let me=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===vs?me=O.shadow.map.texture:me=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=ae.r*G,h+=ae.g*G,f+=ae.b*G;else if(O.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(O.sh.coefficients[X],G);U++}else if(O.isSunLight){const X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=me;const Ce=re.getViewportCount();for(let ze=0;ze<Ce;ze++)n.sunShadowMatrix[M+ze]=re.getMatrix(ze),n.sunShadowCascade[M+ze]=re._cascadeData[ze];M+=Ce,g++}n.sun[p]=X,p++}else if(O.isDirectionalLight){const X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=me,n.directionalShadowMatrix[m]=O.shadow.matrix,C++}n.directional[m]=X,m++}else if(O.isSpotLight){const X=e.get(O);X.position.setFromMatrixPosition(O.matrixWorld),X.color.copy(ae).multiplyScalar(G),X.distance=Z,X.coneCos=Math.cos(O.angle),X.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),X.decay=O.decay,n.spot[b]=X;const re=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,re.updateMatrices(O),O.castShadow&&k++),n.spotLightMatrix[b]=re.matrix,O.castShadow){const le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[b]=le,n.spotShadowMap[b]=me,v++}b++}else if(O.isRectAreaLight){const X=e.get(O);X.color.copy(ae).multiplyScalar(G),X.halfWidth.set(O.width*.5,0,0),X.halfHeight.set(0,O.height*.5,0),n.rectArea[L]=X,L++}else if(O.isPointLight){const X=e.get(O);if(X.color.copy(O.color).multiplyScalar(O.intensity),X.distance=O.distance,X.decay=O.decay,O.castShadow){const re=O.shadow,le=t.get(O);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[_]=le,n.pointShadowMap[_]=me,n.pointShadowMatrix[_]=O.shadow.matrix,E++}n.point[_]=X,_++}else if(O.isHemisphereLight){const X=e.get(O);X.skyColor.copy(O.color).multiplyScalar(G),X.groundColor.copy(O.groundColor).multiplyScalar(G),n.hemi[S]=X,S++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;const H=n.hash;(H.sunLength!==p||H.directionalLength!==m||H.pointLength!==_||H.spotLength!==b||H.rectAreaLength!==L||H.hemiLength!==S||H.numSunShadows!==g||H.numDirectionalShadows!==C||H.numPointShadows!==E||H.numSpotShadows!==v||H.numSpotMaps!==A||H.numLightProbes!==U)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=L,n.point.length=_,n.hemi.length=S,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-k,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=U,H.sunLength=p,H.directionalLength=m,H.pointLength=_,H.spotLength=b,H.rectAreaLength=L,H.hemiLength=S,H.numSunShadows=g,H.numDirectionalShadows=C,H.numPointShadows=E,H.numSpotShadows=v,H.numSpotMaps=A,H.numLightProbes=U,n.version=AM++)}function c(l,d){let h=0,f=0,p=0,g=0,M=0,m=0;const _=d.matrixWorldInverse;for(let b=0,L=l.length;b<L;b++){const S=l[b];if(S.isSunLight){const C=n.sun[h];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(_),h++}else if(S.isDirectionalLight){const C=n.directional[f];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),f++}else if(S.isSpotLight){const C=n.spot[g];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(_),g++}else if(S.isRectAreaLight){const C=n.rectArea[M];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),a.identity(),r.copy(S.matrixWorld),r.premultiply(_),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const C=n.point[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(_),p++}else if(S.isHemisphereLight){const C=n.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(_),m++}}}return{setup:o,setupView:c,state:n}}function ph(i){const e=new CM(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function LM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ph(i),e.set(s,[o])):r>=a.length?(o=new ph(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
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
}`,NM=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],DM=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],mh=new _t,Tr=new $,El=new $;function FM(i,e,t){let n=new Yr;const s=new He,r=new He,a=new Bt,o=new _g,c=new xg,l={},d=t.maxTextureSize,h={[as]:$n,[$n]:as,[Mi]:Mi},f=new Ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:PM,fragmentShader:IM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new xn;g.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new li(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let _=this.type;this.render=function(E,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===nm&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eo);const k=i.getRenderTarget(),U=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Zs),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const ne=_!==this.type;ne&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(ae=>ae.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,ae=E.length;O<ae;O++){const G=E[O],Z=G.shadow;if(Z===void 0){Je("WebGLShadowMap:",G,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const me=Z.getFrameExtents();s.multiply(me),r.copy(Z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/me.x),s.x=r.x*me.x,Z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/me.y),s.y=r.y*me.y,Z.mapSize.y=r.y));const X=i.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=X,Z.map===null||ne===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Lr){if(G.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new ai(s.x,s.y,{format:vs,type:Ti,minFilter:An,magFilter:An,generateMipmaps:!1}),Z.map.texture.name=G.name+".shadowMap",Z.map.depthTexture=new or(s.x,s.y,Qn),Z.map.depthTexture.name=G.name+".shadowMapDepth",Z.map.depthTexture.format=os,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn}else G.isPointLight?(Z.map=new ru(s.x),Z.map.depthTexture=new hf(s.x,Ei)):(Z.map=new ai(s.x,s.y),Z.map.depthTexture=new or(s.x,s.y,Ei)),Z.map.depthTexture.name=G.name+".shadowMap",Z.map.depthTexture.format=os,this.type===eo?(Z.map.depthTexture.compareFunction=X?Qh:jh,Z.map.depthTexture.minFilter=An,Z.map.depthTexture.magFilter=An):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=pn,Z.map.depthTexture.magFilter=pn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);const re=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();G.isPointLight!==!0&&Z.updateMatrices(G,A);const le=Z.camera.layers.mask&4294967294?Z.camera.layers:A.layers;for(let Ce=0;Ce<re;Ce++){const ze=Z.getCamera(Ce);if(G.isPointLight){const ie=Z.camera,Ie=Z.matrix,Ne=G.distance||ie.far;Ne!==ie.far&&(ie.far=Ne,ie.updateProjectionMatrix()),Tr.setFromMatrixPosition(G.matrixWorld),ie.position.copy(Tr),El.copy(ie.position),El.add(NM[Ce]),ie.up.copy(DM[Ce]),ie.lookAt(El),ie.updateMatrixWorld(),Ie.makeTranslation(-Tr.x,-Tr.y,-Tr.z),mh.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(mh,ie.coordinateSystem,ie.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)i.setRenderTarget(Z.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(Z.map),i.clear());const ie=Z.getViewport(Ce);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),V.viewport(a)}n=Z.getFrustum(Ce),S(v,A,ze,G,le,this.type)}Z.isPointLightShadow!==!0&&this.type===Lr&&b(Z,A),Z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(k,U,H)};function b(E,v){const A=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new ai(s.x,s.y,{format:vs,type:Ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,A,f,M,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,A,p,M,null)}function L(E,v,A,k){let U=null;const H=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)U=H;else if(U=A.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const V=U.uuid,ne=v.uuid;let O=l[V];O===void 0&&(O={},l[V]=O);let ae=O[ne];ae===void 0&&(ae=U.clone(),O[ne]=ae,v.addEventListener("dispose",C)),U=ae}if(U.visible=v.visible,U.wireframe=v.wireframe,k===Lr?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:h[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const V=i.properties.get(U);V.light=A}return U}function S(E,v,A,k,U,H){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&H===Lr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const O=e.update(E),ae=E.material;if(Array.isArray(ae)){const G=O.groups;for(let Z=0,me=G.length;Z<me;Z++){const X=G[Z],re=ae[X.materialIndex];if(re&&re.visible){const le=L(E,re,k,H);E.onBeforeShadow(i,E,v,A,O,le,X),i.renderBufferDirect(A,null,O,le,E,X),E.onAfterShadow(i,E,v,A,O,le,X)}}}else if(ae.visible){const G=L(E,ae,k,H);E.onBeforeShadow(i,E,v,A,O,G,null),i.renderBufferDirect(A,null,O,G,E,null),E.onAfterShadow(i,E,v,A,O,G,null)}}const ne=E.children;for(let O=0,ae=ne.length;O<ae;O++)S(ne[O],v,A,k,U,H)}function C(E){E.target.removeEventListener("dispose",C);for(const A in l){const k=l[A],U=E.target.uuid;U in k&&(k[U].dispose(),delete k[U])}}}function UM(i,e){function t(){let B=!1;const he=new Bt;let oe=null;const Re=new Bt(0,0,0,0);return{setMask:function(Me){oe!==Me&&!B&&(i.colorMask(Me,Me,Me,Me),oe=Me)},setLocked:function(Me){B=Me},setClear:function(Me,be,Ye,pt,Se){Se===!0&&(Me*=pt,be*=pt,Ye*=pt),he.set(Me,be,Ye,pt),Re.equals(he)===!1&&(i.clearColor(Me,be,Ye,pt),Re.copy(he))},reset:function(){B=!1,oe=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,oe=null,Re=null,Me=null;return{setReversed:function(be){if(he!==be){const Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),he=be;const pt=Me;Me=null,this.setClear(pt)}},getReversed:function(){return he},setTest:function(be){be?Le(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(be){oe!==be&&!B&&(i.depthMask(be),oe=be)},setFunc:function(be){if(he&&(be=km[be]),Re!==be){switch(be){case Fl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case Hr:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case $l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=be}},setLocked:function(be){B=be},setClear:function(be){Me!==be&&(Me=be,he&&(be=1-be),i.clearDepth(be))},reset:function(){B=!1,oe=null,Re=null,Me=null,he=!1}}}function s(){let B=!1,he=null,oe=null,Re=null,Me=null,be=null,Ye=null,pt=null,Se=null;return{setTest:function(Qe){B||(Qe?Le(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Qe){he!==Qe&&!B&&(i.stencilMask(Qe),he=Qe)},setFunc:function(Qe,ct,Oe){(oe!==Qe||Re!==ct||Me!==Oe)&&(i.stencilFunc(Qe,ct,Oe),oe=Qe,Re=ct,Me=Oe)},setOp:function(Qe,ct,Oe){(be!==Qe||Ye!==ct||pt!==Oe)&&(i.stencilOp(Qe,ct,Oe),be=Qe,Ye=ct,pt=Oe)},setLocked:function(Qe){B=Qe},setClear:function(Qe){Se!==Qe&&(i.clearStencil(Qe),Se=Qe)},reset:function(){B=!1,he=null,oe=null,Re=null,Me=null,be=null,Ye=null,pt=null,Se=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let d={},h={},f={},p=new WeakMap,g=[],M=null,m=!1,_=null,b=null,L=null,S=null,C=null,E=null,v=null,A=new rt(0,0,0),k=0,U=!1,H=null,V=null,ne=null,O=null,ae=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,me=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=me>=1):X.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=me>=2);let re=null,le={};const Ce=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),ie=new Bt().fromArray(Ce),Ie=new Bt().fromArray(ze);function Ne(B,he,oe,Re){const Me=new Uint8Array(4),be=i.createTexture();i.bindTexture(B,be),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<oe;Ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(he+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return be}const Ge={};Ge[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Le(i.DEPTH_TEST),a.setFunc(Hr),Zt(!1),Et($u),Le(i.CULL_FACE),wt(Zs);function Le(B){d[B]!==!0&&(i.enable(B),d[B]=!0)}function nt(B){d[B]!==!1&&(i.disable(B),d[B]=!1)}function Ft(B,he){return f[B]!==he?(i.bindFramebuffer(B,he),f[B]=he,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ze(B,he){let oe=g,Re=!1;if(B){oe=p.get(he),oe===void 0&&(oe=[],p.set(he,oe));const Me=B.textures;if(oe.length!==Me.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ye=Me.length;be<Ye;be++)oe[be]=i.COLOR_ATTACHMENT0+be;oe.length=Me.length,Re=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Re=!0);Re&&i.drawBuffers(oe)}function ft(B){return M!==B?(i.useProgram(B),M=B,!0):!1}const it={[Xs]:i.FUNC_ADD,[sm]:i.FUNC_SUBTRACT,[rm]:i.FUNC_REVERSE_SUBTRACT};it[am]=i.MIN,it[om]=i.MAX;const Xe={[lm]:i.ZERO,[cm]:i.ONE,[um]:i.SRC_COLOR,[Dh]:i.SRC_ALPHA,[gm]:i.SRC_ALPHA_SATURATE,[pm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[dm]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[mm]:i.ONE_MINUS_DST_COLOR,[fm]:i.ONE_MINUS_DST_ALPHA,[_m]:i.CONSTANT_COLOR,[xm]:i.ONE_MINUS_CONSTANT_COLOR,[vm]:i.CONSTANT_ALPHA,[ym]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(B,he,oe,Re,Me,be,Ye,pt,Se,Qe){if(B===Zs){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Le(i.BLEND),m=!0),B!==im){if(B!==_||Qe!==U){if((b!==Xs||C!==Xs)&&(i.blendEquation(i.FUNC_ADD),b=Xs,C=Xs),Qe)switch(B){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",B);break}L=null,S=null,E=null,v=null,A.set(0,0,0),k=0,_=B,U=Qe}return}Me=Me||he,be=be||oe,Ye=Ye||Re,(he!==b||Me!==C)&&(i.blendEquationSeparate(it[he],it[Me]),b=he,C=Me),(oe!==L||Re!==S||be!==E||Ye!==v)&&(i.blendFuncSeparate(Xe[oe],Xe[Re],Xe[be],Xe[Ye]),L=oe,S=Re,E=be,v=Ye),(pt.equals(A)===!1||Se!==k)&&(i.blendColor(pt.r,pt.g,pt.b,Se),A.copy(pt),k=Se),_=B,U=!1}function Ht(B,he){B.side===Mi?nt(i.CULL_FACE):Le(i.CULL_FACE);let oe=B.side===$n;he&&(oe=!oe),Zt(oe),B.blending===Ur&&B.transparent===!1?wt(Zs):wt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Re=B.stencilWrite;o.setTest(Re),Re&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Gt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Le(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(B){H!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),H=B)}function Et(B){B!==em?(Le(i.CULL_FACE),B!==V&&(B===$u?i.cullFace(i.BACK):B===tm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),V=B}function jt(B){B!==ne&&(Z&&i.lineWidth(B),ne=B)}function Gt(B,he,oe){B?(Le(i.POLYGON_OFFSET_FILL),(O!==he||ae!==oe)&&(O=he,ae=oe,a.getReversed()&&(he=-he,oe=-oe),i.polygonOffset(he,oe))):nt(i.POLYGON_OFFSET_FILL)}function Bn(B){B?Le(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Nn(B){B===void 0&&(B=i.TEXTURE0+G-1),re!==B&&(i.activeTexture(B),re=B)}function sn(B,he,oe){oe===void 0&&(re===null?oe=i.TEXTURE0+G-1:oe=re);let Re=le[oe];Re===void 0&&(Re={type:void 0,texture:void 0},le[oe]=Re),(Re.type!==B||Re.texture!==he)&&(re!==oe&&(i.activeTexture(oe),re=oe),i.bindTexture(B,he||Ge[B]),Re.type=B,Re.texture=he)}function W(){const B=le[re];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function vn(){try{i.compressedTexImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function vt(){try{i.texSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Ue(){try{i.texSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function at(){try{i.texStorage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function F(){try{i.texStorage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function J(){try{i.texImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function ye(B){return h[B]!==void 0?h[B]:i.getParameter(B)}function _e(B,he){h[B]!==he&&(i.pixelStorei(B,he),h[B]=he)}function we(B){ie.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function De(B){Ie.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ie.copy(B))}function de(B,he){let oe=l.get(he);oe===void 0&&(oe=new WeakMap,l.set(he,oe));let Re=oe.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(he,B.name),i.uniformBlockBinding(he,Re,Re),oe.set(B,Re))}function pe(B,he,oe){const Me=l.get(he).get(B);c[Me]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,oe),c[Me]=oe)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},re=null,le={},f={},c={},p=new WeakMap,g=[],M=null,m=!1,_=null,b=null,L=null,S=null,C=null,E=null,v=null,A=new rt(0,0,0),k=0,U=!1,H=null,V=null,ne=null,O=null,ae=null,ie.set(0,0,i.canvas.width,i.canvas.height),Ie.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Le,disable:nt,bindFramebuffer:Ft,drawBuffers:Ze,useProgram:ft,setBlending:wt,setMaterial:Ht,setFlipSided:Zt,setCullFace:Et,setLineWidth:jt,setPolygonOffset:Gt,setScissorTest:Bn,activeTexture:Nn,bindTexture:sn,unbindTexture:W,compressedTexImage2D:vn,compressedTexImage3D:zt,texImage2D:T,texImage3D:J,pixelStorei:_e,getParameter:ye,updateUBOMapping:de,uniformBlockBinding:pe,texStorage2D:at,texStorage3D:F,texSubImage2D:vt,texSubImage3D:Ue,compressedTexSubImage2D:qt,compressedTexSubImage3D:et,scissor:we,viewport:De,reset:Ae}}function OM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,d=new WeakMap,h=new Set;let f;const p=new WeakMap,g=new Set,M=new FinalizationRegistry(F=>g.delete(F));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,T){return m?new OffscreenCanvas(F,T):Kr("canvas")}function b(F,T,J){let ye=1;const _e=at(F);if((_e.width>J||_e.height>J)&&(ye=J/Math.max(_e.width,_e.height)),ye<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const we=Math.floor(ye*_e.width),De=Math.floor(ye*_e.height);f===void 0&&(f=_(we,De));const de=T?_(we,De):f;return de.width=we,de.height=De,de.getContext("2d").drawImage(F,0,0,we,De),Je("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+we+"x"+De+")."),de}else return"data"in F&&Je("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),F;return F}function L(F){return F.generateMipmaps}function S(F){i.generateMipmap(F)}function C(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,T,J,ye,_e,we=!1){if(F!==null){if(i[F]!==void 0)return i[F];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let De;ye&&(De=e.get("EXT_texture_norm16"),De||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=T;if(T===i.RED&&(J===i.FLOAT&&(de=i.R32F),J===i.HALF_FLOAT&&(de=i.R16F),J===i.UNSIGNED_BYTE&&(de=i.R8),J===i.UNSIGNED_SHORT&&De&&(de=De.R16_EXT),J===i.SHORT&&De&&(de=De.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(de=i.R8UI),J===i.UNSIGNED_SHORT&&(de=i.R16UI),J===i.UNSIGNED_INT&&(de=i.R32UI),J===i.BYTE&&(de=i.R8I),J===i.SHORT&&(de=i.R16I),J===i.INT&&(de=i.R32I)),T===i.RG&&(J===i.FLOAT&&(de=i.RG32F),J===i.HALF_FLOAT&&(de=i.RG16F),J===i.UNSIGNED_BYTE&&(de=i.RG8),J===i.UNSIGNED_SHORT&&De&&(de=De.RG16_EXT),J===i.SHORT&&De&&(de=De.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(de=i.RG8UI),J===i.UNSIGNED_SHORT&&(de=i.RG16UI),J===i.UNSIGNED_INT&&(de=i.RG32UI),J===i.BYTE&&(de=i.RG8I),J===i.SHORT&&(de=i.RG16I),J===i.INT&&(de=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(de=i.RGB8UI),J===i.UNSIGNED_SHORT&&(de=i.RGB16UI),J===i.UNSIGNED_INT&&(de=i.RGB32UI),J===i.BYTE&&(de=i.RGB8I),J===i.SHORT&&(de=i.RGB16I),J===i.INT&&(de=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),J===i.UNSIGNED_INT&&(de=i.RGBA32UI),J===i.BYTE&&(de=i.RGBA8I),J===i.SHORT&&(de=i.RGBA16I),J===i.INT&&(de=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&De&&(de=De.RGB16_EXT),J===i.SHORT&&De&&(de=De.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),T===i.RGBA){const pe=we?mo:bt.getTransfer(_e);J===i.FLOAT&&(de=i.RGBA32F),J===i.HALF_FLOAT&&(de=i.RGBA16F),J===i.UNSIGNED_BYTE&&(de=pe===Ut?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&De&&(de=De.RGBA16_EXT),J===i.SHORT&&De&&(de=De.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function v(F,T){let J;return F?T===null||T===Ei||T===rr?J=i.DEPTH24_STENCIL8:T===Qn?J=i.DEPTH32F_STENCIL8:T===Vr&&(J=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===rr?J=i.DEPTH_COMPONENT24:T===Qn?J=i.DEPTH_COMPONENT32F:T===Vr&&(J=i.DEPTH_COMPONENT16),J}function A(F,T){return L(F)===!0||F.isFramebufferTexture&&F.minFilter!==pn&&F.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function k(F){const T=new WeakRef(F);n.get(F).__ref=T,g.add(T),M.register(F,T,T)}function U(F){const T=n.get(F).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function H(F){ne(F.target)}function V(F){O(F.target)}function ne(F){F.removeEventListener("dispose",H),U(F),G(F),F.isVideoTexture&&d.delete(F),F.isHTMLTexture&&h.delete(F)}function O(F){F.removeEventListener("dispose",V),U(F),me(F)}function ae(){for(const F of g){const T=F.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):ne(T))}g.clear(),h.clear()}function G(F){const T=n.get(F);if(T.__webglInit===void 0)return;const J=F.source,ye=p.get(J);if(ye){const _e=ye[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&Z(F),Object.keys(ye).length===0&&p.delete(J)}n.remove(F)}function Z(F){const T=n.get(F);i.deleteTexture(T.__webglTexture);const J=F.source,ye=p.get(J);delete ye[T.__cacheKey],a.memory.textures--}function me(F){const T=n.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();const J=F.depthTexture;if(J&&J.renderTarget===F&&ne(J),F.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let we=0;we<T.__webglFramebuffer[_e].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[_e][we]);else i.deleteFramebuffer(T.__webglFramebuffer[_e]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)i.deleteFramebuffer(T.__webglFramebuffer[_e]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)T.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[_e]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ye=F.textures;for(let _e=0,we=ye.length;_e<we;_e++){const De=n.get(ye[_e]);De.__webglTexture&&(i.deleteTexture(De.__webglTexture),a.memory.textures--),n.remove(ye[_e])}n.remove(F)}let X=0;function re(){X=0}function le(){return X}function Ce(F){X=F}function ze(){const F=X;return F>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,F}function ie(F){const T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function Ie(F,T){const J=n.get(F);if(F.isVideoTexture&&qt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){const ye=F.image;if(ye===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(J,F,T);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function Ne(F,T){const J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){Ht(J,F,T);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function Ge(F,T){const J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){Ht(J,F,T);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function Le(F,T){const J=n.get(F);if(F.version>0&&J.__version!==F.version){Zt(J,F,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}const nt={[sr]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Ft={[pn]:i.NEAREST,[Vh]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Ze={[Cm]:i.NEVER,[ef]:i.ALWAYS,[Lm]:i.LESS,[jh]:i.LEQUAL,[Pm]:i.EQUAL,[Qh]:i.GEQUAL,[Im]:i.GREATER,[Nm]:i.NOTEQUAL};function ft(F,T){if(T.type===Qn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===An||T.magFilter===to||T.magFilter===Pr||T.magFilter===bi||T.minFilter===An||T.minFilter===to||T.minFilter===Pr||T.minFilter===bi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,nt[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,nt[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,nt[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ft[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ft[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==Pr&&T.minFilter!==bi||T.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function it(F,T){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",H),k(T));const ye=T.source;let _e=p.get(ye);_e===void 0&&(_e={},p.set(ye,_e));const we=ie(T);if(we!==F.__cacheKey){_e[we]===void 0&&(_e[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),_e[we].usedTimes++;const De=_e[F.__cacheKey];De!==void 0&&(_e[F.__cacheKey].usedTimes--,De.usedTimes===0&&Z(T)),F.__cacheKey=we,F.__webglTexture=_e[we].texture}return J}function Xe(F,T,J){return Math.floor(Math.floor(F/J)/T)}function wt(F,T,J,ye){const we=F.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,ye,T.data);else{we.sort((B,he)=>B.start-he.start);let De=0;for(let B=1;B<we.length;B++){const he=we[De],oe=we[B],Re=he.start+he.count,Me=Xe(oe.start,T.width,4),be=Xe(he.start,T.width,4);oe.start<=Re+1&&Me===be&&Xe(oe.start+oe.count-1,T.width,4)===Me?he.count=Math.max(he.count,oe.start+oe.count-he.start):(++De,we[De]=oe)}we.length=De+1;const de=t.getParameter(i.UNPACK_ROW_LENGTH),pe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,he=we.length;B<he;B++){const oe=we[B],Re=Math.floor(oe.start/4),Me=Math.ceil(oe.count/4),be=Re%T.width,Ye=Math.floor(Re/T.width),pt=Me,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,be,Ye,pt,Se,J,ye,T.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Ht(F,T,J){let ye=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=i.TEXTURE_3D);const _e=it(F,T),we=T.source;t.bindTexture(ye,F.__webglTexture,i.TEXTURE0+J);const De=n.get(we);if(we.version!==De.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Se=bt.getPrimaries(bt.workingColorSpace),Qe=T.colorSpace===ss?null:bt.getPrimaries(T.colorSpace),ct=T.colorSpace===ss||Se===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let pe=b(T.image,!1,s.maxTextureSize);pe=et(T,pe);const Ae=r.convert(T.format,T.colorSpace),B=r.convert(T.type);let he=E(T.internalFormat,Ae,B,T.normalized,T.colorSpace,T.isVideoTexture);ft(ye,T);let oe;const Re=T.mipmaps,Me=T.isVideoTexture!==!0,be=De.__version===void 0||_e===!0,Ye=we.dataReady,pt=A(T,pe);if(T.isDepthTexture)he=v(T.format===rs,T.type),be&&(Me?t.texStorage2D(i.TEXTURE_2D,1,he,pe.width,pe.height):t.texImage2D(i.TEXTURE_2D,0,he,pe.width,pe.height,0,Ae,B,null));else if(T.isDataTexture)if(Re.length>0){Me&&be&&t.texStorage2D(i.TEXTURE_2D,pt,he,Re[0].width,Re[0].height);for(let Se=0,Qe=Re.length;Se<Qe;Se++)oe=Re[Se],Me?Ye&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,oe.width,oe.height,Ae,B,oe.data):t.texImage2D(i.TEXTURE_2D,Se,he,oe.width,oe.height,0,Ae,B,oe.data);T.generateMipmaps=!1}else Me?(be&&t.texStorage2D(i.TEXTURE_2D,pt,he,pe.width,pe.height),Ye&&wt(T,pe,Ae,B)):t.texImage2D(i.TEXTURE_2D,0,he,pe.width,pe.height,0,Ae,B,pe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,he,Re[0].width,Re[0].height,pe.depth);for(let Se=0,Qe=Re.length;Se<Qe;Se++)if(oe=Re[Se],T.format!==si)if(Ae!==null)if(Me){if(Ye)if(T.layerUpdates.size>0){const ct=Kd(oe.width,oe.height,T.format,T.type);for(const Oe of T.layerUpdates){const Ct=oe.data.subarray(Oe*ct/oe.data.BYTES_PER_ELEMENT,(Oe+1)*ct/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Oe,oe.width,oe.height,1,Ae,Ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,oe.width,oe.height,pe.depth,Ae,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,he,oe.width,oe.height,pe.depth,0,oe.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,oe.width,oe.height,pe.depth,Ae,B,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,he,oe.width,oe.height,pe.depth,0,Ae,B,oe.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Me&&be&&t.texStorage2D(i.TEXTURE_2D,pt,he,Re[0].width,Re[0].height);for(let Se=0,Qe=Re.length;Se<Qe;Se++)oe=Re[Se],T.format!==si?Ae!==null?Me?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,oe.width,oe.height,Ae,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,he,oe.width,oe.height,0,oe.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ye&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,oe.width,oe.height,Ae,B,oe.data):t.texImage2D(i.TEXTURE_2D,Se,he,oe.width,oe.height,0,Ae,B,oe.data)}else if(T.isDataArrayTexture)if(Me){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pt,he,pe.width,pe.height,pe.depth),Ye)if(T.layerUpdates.size>0){const Se=Kd(pe.width,pe.height,T.format,T.type);for(const Qe of T.layerUpdates){const ct=pe.data.subarray(Qe*Se/pe.data.BYTES_PER_ELEMENT,(Qe+1)*Se/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,pe.width,pe.height,1,Ae,B,ct)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Ae,B,pe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,pe.width,pe.height,pe.depth,0,Ae,B,pe.data);else if(T.isData3DTexture)Me?(be&&t.texStorage3D(i.TEXTURE_3D,pt,he,pe.width,pe.height,pe.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Ae,B,pe.data)):t.texImage3D(i.TEXTURE_3D,0,he,pe.width,pe.height,pe.depth,0,Ae,B,pe.data);else if(T.isFramebufferTexture){if(be)if(Me)t.texStorage2D(i.TEXTURE_2D,pt,he,pe.width,pe.height);else{let Se=pe.width,Qe=pe.height;for(let ct=0;ct<pt;ct++)t.texImage2D(i.TEXTURE_2D,ct,he,Se,Qe,0,Ae,B,null),Se>>=1,Qe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),pe.parentNode!==Se){Se.appendChild(pe),h.add(T),Se.onpaint=Qe=>{const ct=Qe.changedElements;for(const Oe of h)ct.includes(Oe.image)&&(Oe.needsUpdate=!0)},Se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pe);else{const ct=i.RGBA,Oe=i.RGBA,Ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Oe,Ct,pe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Me&&be){const Se=at(Re[0]);t.texStorage2D(i.TEXTURE_2D,pt,he,Se.width,Se.height)}for(let Se=0,Qe=Re.length;Se<Qe;Se++)oe=Re[Se],Me?Ye&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Ae,B,oe):t.texImage2D(i.TEXTURE_2D,Se,he,Ae,B,oe);T.generateMipmaps=!1}else if(Me){if(be){const Se=at(pe);t.texStorage2D(i.TEXTURE_2D,pt,he,Se.width,Se.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,B,pe)}else t.texImage2D(i.TEXTURE_2D,0,he,Ae,B,pe);L(T)&&T.mipmapsAutoUpdate===!0&&S(ye),De.__version=we.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Zt(F,T,J){if(T.image.length!==6)return;const ye=it(F,T),_e=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+J);const we=n.get(_e);if(_e.version!==we.__version||ye===!0){t.activeTexture(i.TEXTURE0+J);const De=bt.getPrimaries(bt.workingColorSpace),de=T.colorSpace===ss?null:bt.getPrimaries(T.colorSpace),pe=T.colorSpace===ss||De===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ae=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,he=[];for(let Oe=0;Oe<6;Oe++)!Ae&&!B?he[Oe]=b(T.image[Oe],!0,s.maxCubemapSize):he[Oe]=B?T.image[Oe].image:T.image[Oe],he[Oe]=et(T,he[Oe]);const oe=he[0],Re=r.convert(T.format,T.colorSpace),Me=r.convert(T.type);let be=E(T.internalFormat,Re,Me,T.normalized,T.colorSpace);const Ye=T.isVideoTexture!==!0,pt=we.__version===void 0||ye===!0,Se=_e.dataReady;let Qe=A(T,oe);ft(i.TEXTURE_CUBE_MAP,T);let ct;if(T.isDepthTexture){if(be=v(T.format===rs,T.type),pt)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,oe.width,oe.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,be,oe.width,oe.height,0,Re,Me,null)}else if(Ae){Ye&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,be,oe.width,oe.height);for(let Oe=0;Oe<6;Oe++){ct=he[Oe].mipmaps;for(let Ct=0;Ct<ct.length;Ct++){const on=ct[Ct];T.format!==si?Re!==null?Ye?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,0,0,on.width,on.height,Re,on.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,be,on.width,on.height,0,on.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,0,0,on.width,on.height,Re,Me,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct,be,on.width,on.height,0,Re,Me,on.data)}}}else{if(ct=T.mipmaps,Ye&&pt){ct.length>0&&Qe++;const Oe=at(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,be,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(B){Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,he[Oe].width,he[Oe].height,Re,Me,he[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,be,he[Oe].width,he[Oe].height,0,Re,Me,he[Oe].data);for(let Ct=0;Ct<ct.length;Ct++){const Rn=ct[Ct].image[Oe].image;Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,0,0,Rn.width,Rn.height,Re,Me,Rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,be,Rn.width,Rn.height,0,Re,Me,Rn.data)}}else{Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Re,Me,he[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,be,Re,Me,he[Oe]);for(let Ct=0;Ct<ct.length;Ct++){const on=ct[Ct];Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,0,0,Re,Me,on.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Ct+1,be,Re,Me,on.image[Oe])}}}L(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),we.__version=_e.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Et(F,T,J,ye,_e,we){const De=r.convert(J.format,J.colorSpace),de=r.convert(J.type),pe=E(J.internalFormat,De,de,J.normalized,J.colorSpace),Ae=n.get(T),B=n.get(J);if(B.__renderTarget=T,!Ae.__hasExternalTextures){const he=Math.max(1,T.width>>we),oe=Math.max(1,T.height>>we);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,we,pe,he,oe,T.depth,0,De,de,null):t.texImage2D(_e,we,pe,he,oe,0,De,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,_e,B.__webglTexture,0,vt(T)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,_e,B.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(F,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){const ye=T.depthTexture,_e=ye&&ye.isDepthTexture?ye.type:null,we=v(T.stencilBuffer,_e),De=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(T),we,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(T),we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,F)}else{const ye=T.textures;for(let _e=0;_e<ye.length;_e++){const we=ye[_e],De=r.convert(we.format,we.colorSpace),de=r.convert(we.type),pe=E(we.internalFormat,De,de,we.normalized,we.colorSpace);Ue(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(T),pe,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(F,T,J){const ye=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=n.get(T.depthTexture);_e.__renderTarget=T;const we=ye?T.depthTexture.image[0]:T.depthTexture.image;(!_e.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),ye?Le(T.depthTexture,0):Ie(T.depthTexture,0);const De=_e.__webglTexture,de=vt(T),pe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Ae=T.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===os)Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,De,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,De,0);else if(T.depthTexture.format===rs)Ue(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,pe,De,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,pe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bn(F){const T=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){const ye=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){const _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",_e)};ye.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=ye}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)Gt(T.__webglFramebuffer[ye],F,ye);else F.texture.mipmaps.length>0?Gt(T.__webglFramebuffer[0],F,0):Gt(T.__webglFramebuffer,F,0);else if(J){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=i.createRenderbuffer(),jt(T.__webglDepthbuffer[ye],F,!1);else{const _e=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,we)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),jt(T.__webglDepthbuffer,F,!1);else{const _e=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(F,T,J){const ye=n.get(F);T!==void 0&&Et(ye.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Bn(F)}function sn(F){const T=F.texture,J=n.get(F),ye=n.get(T);F.addEventListener("dispose",V),k(F);const _e=F.textures,we=F.isWebGLCubeRenderTarget===!0,De=_e.length>1;if(De||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=T.version,a.memory.textures++),we){J.__webglFramebuffer=[];for(let de=0;de<6;de++)if(T.mipmaps.length>0){J.__webglFramebuffer[de]=[];for(let pe=0;pe<T.mipmaps.length;pe++)J.__webglFramebuffer[de][pe]=i.createFramebuffer()}else J.__webglFramebuffer[de]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let de=0;de<T.mipmaps.length;de++)J.__webglFramebuffer[de]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(De)for(let de=0,pe=_e.length;de<pe;de++){const Ae=n.get(_e[de]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ue(F)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let de=0;de<_e.length;de++){const pe=_e[de];J.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[de]);const Ae=r.convert(pe.format,pe.colorSpace),B=r.convert(pe.type),he=E(pe.internalFormat,Ae,B,pe.normalized,pe.colorSpace,F.isXRRenderTarget===!0),oe=vt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,he,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,J.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(J.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),ft(i.TEXTURE_CUBE_MAP,T);for(let de=0;de<6;de++)if(T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Et(J.__webglFramebuffer[de][pe],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else Et(J.__webglFramebuffer[de],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);L(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(De){for(let de=0,pe=_e.length;de<pe;de++){const Ae=_e[de],B=n.get(Ae);let he=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,B.__webglTexture),ft(he,Ae),Et(J.__webglFramebuffer,F,Ae,i.COLOR_ATTACHMENT0+de,he,0),L(Ae)&&S(he)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,ye.__webglTexture),ft(de,T),T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Et(J.__webglFramebuffer[pe],F,T,i.COLOR_ATTACHMENT0,de,pe);else Et(J.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,de,0);L(T)?S(de):T.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Bn(F)}function W(F){const T=F.textures;for(let J=0,ye=T.length;J<ye;J++){const _e=T[J];if(L(_e)&&_e.mipmapsAutoUpdate===!0){const we=C(F),De=n.get(_e).__webglTexture;t.bindTexture(we,De),S(we),t.unbindTexture()}}}const vn=[];function zt(F){if(F.samples>0){if(Ue(F)===!1){const T=F.textures,J=F.width,ye=F.height;let _e=i.COLOR_BUFFER_BIT;const we=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(F),de=T.length>1;if(de)for(let Ae=0;Ae<T.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ae=0;Ae<T.length;Ae++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ae]);const B=n.get(T[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,J,ye,0,0,J,ye,_e,i.NEAREST),c===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+Ae),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&vn.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ae=0;Ae<T.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,De.__webglColorRenderbuffer[Ae]);const B=n.get(T[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){const T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function vt(F){return Math.min(s.maxSamples,F.samples)}function Ue(F){const T=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(F){const T=a.render.frame;d.get(F)!==T&&(d.set(F,T),F.update())}function et(F,T){const J=F.colorSpace,ye=F.format,_e=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Kn&&J!==ss&&(bt.getTransfer(J)===Ut?(ye!==si||_e!==Xn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",J)),T}function at(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=ze,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Ce,this.setTexture2D=Ie,this.setTexture2DArray=Ne,this.setTexture3D=Ge,this.setTextureCube=Le,this.rebindTextures=Nn,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Bn,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Ue,this.dispose=ae}function kM(i,e){function t(n,s=ss){let r;const a=bt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Ti)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===si)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Gl||n===Vl||n===Wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Xl||n===Kl||n===Yl||n===Jl||n===ho||n===Zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Xl)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ho)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ic)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===fc||n===pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mc||n===gc||n===fo||n===_c)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`;class $M{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ff(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ms({vertexShader:BM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new li(new To(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HM extends ls{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,f=null,p=null,g=null;const M=typeof XRWebGLBinding<"u",m=new $M,_={},b=t.getContextAttributes();let L=null,S=null;const C=[],E=[],v=new He;let A=null,k=null;const U=new qn;U.viewport=new Bt;const H=new qn;H.viewport=new Bt;const V=[U,H],ne=new Gg;let O=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let Ie=C[ie];return Ie===void 0&&(Ie=new jo,C[ie]=Ie),Ie.getTargetRaySpace()},this.getControllerGrip=function(ie){let Ie=C[ie];return Ie===void 0&&(Ie=new jo,C[ie]=Ie),Ie.getGripSpace()},this.getHand=function(ie){let Ie=C[ie];return Ie===void 0&&(Ie=new jo,C[ie]=Ie),Ie.getHandSpace()};function G(ie){const Ie=E.indexOf(ie.inputSource);if(Ie===-1)return;const Ne=C[Ie];Ne!==void 0&&(Ne.update(ie.inputSource,ie.frame,l||a),Ne.dispatchEvent({type:ie.type,data:ie.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",me);for(let ie=0;ie<C.length;ie++){const Ie=E[ie];Ie!==null&&(E[ie]=null,C[ie].disconnect(Ie))}O=null,ae=null,m.reset();for(const ie in _)delete _[ie];if(e.setRenderTarget(L),p=null,f=null,h=null,s=null,S=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),k!==null){const ie=k.camera;ie.fov=k.fov,ie.zoom=k.zoom,ie.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(L=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",me),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ge=null,Le=null;b.depth&&(Le=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=b.stencil?rs:os,Ge=b.stencil?rr:Ei);const nt={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ai(f.textureWidth,f.textureHeight,{format:si,type:Xn,depthTexture:new or(f.textureWidth,f.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Ne={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ai(p.framebufferWidth,p.framebufferHeight,{format:si,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function me(ie){for(let Ie=0;Ie<ie.removed.length;Ie++){const Ne=ie.removed[Ie],Ge=E.indexOf(Ne);Ge>=0&&(E[Ge]=null,C[Ge].disconnect(Ne))}for(let Ie=0;Ie<ie.added.length;Ie++){const Ne=ie.added[Ie];let Ge=E.indexOf(Ne);if(Ge===-1){for(let nt=0;nt<C.length;nt++)if(nt>=E.length){E.push(Ne),Ge=nt;break}else if(E[nt]===null){E[nt]=Ne,Ge=nt;break}if(Ge===-1)break}const Le=C[Ge];Le&&Le.connect(Ne)}}function X(ie,Ie){Ie===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(Ie.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let Ie=ie.near,Ne=ie.far;m.texture!==null&&(m.depthNear>0&&(Ie=m.depthNear),m.depthFar>0&&(Ne=m.depthFar)),ne.near=H.near=U.near=Ie,ne.far=H.far=U.far=Ne,(O!==ne.near||ae!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),O=ne.near,ae=ne.far),ne.layers.mask=ie.layers.mask|6,U.layers.mask=ne.layers.mask&-5,H.layers.mask=ne.layers.mask&-3;const Ge=ie.parent,Le=ne.cameras;X(ne,Ge);for(let nt=0;nt<Le.length;nt++)X(Le[nt],Ge);ne.projectionMatrix.copy(U.projectionMatrix),ne.projectionMatrixInverse.copy(U.projectionMatrixInverse),k===null&&ie.isPerspectiveCamera&&(k={camera:ie,fov:ie.fov,zoom:ie.zoom}),re(ie,ne,Ge)};function re(ie,Ie,Ne){Ne===null?ie.matrix.copy(Ie.matrixWorld):(ie.matrix.copy(Ne.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(Ie.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(Ie.projectionMatrix),ie.projectionMatrixInverse.copy(Ie.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ar*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(ie){c=ie,f!==null&&(f.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(ne)},this.getCameraTexture=function(ie){return _[ie]};let le=null;function Ce(ie,Ie){if(d=Ie.getViewerPose(l||a),g=Ie,d!==null){const Ne=d.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Ge=!1;Ne.length!==ne.cameras.length&&(ne.cameras.length=0,Ge=!0);for(let Ze=0;Ze<Ne.length;Ze++){const ft=Ne[Ze];let it=null;if(p!==null)it=p.getViewport(ft);else{const wt=h.getViewSubImage(f,ft);it=wt.viewport,Ze===0&&(e.setRenderTargetTextures(S,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(S))}let Xe=V[Ze];Xe===void 0&&(Xe=new qn,Xe.layers.enable(Ze),Xe.viewport=new Bt,V[Ze]=Xe),Xe.matrix.fromArray(ft.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(ft.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(it.x,it.y,it.width,it.height),Ze===0&&(ne.matrix.copy(Xe.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),Ge===!0&&ne.cameras.push(Xe)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();const Ze=h.getDepthInformation(Ne[0]);Ze&&Ze.isValid&&Ze.texture&&m.init(Ze,s.renderState)}if(Le&&Le.includes("camera-access")&&M){e.state.unbindTexture(),h=n.getBinding();for(let Ze=0;Ze<Ne.length;Ze++){const ft=Ne[Ze].camera;if(ft){let it=_[ft];it||(it=new ff,_[ft]=it);const Xe=h.getCameraImage(ft);it.sourceTexture=Xe}}}}for(let Ne=0;Ne<C.length;Ne++){const Ge=E[Ne],Le=C[Ne];Ge!==null&&Le!==void 0&&Le.update(Ge,Ie,l||a)}le&&le(ie,Ie),Ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ie}),g=null}const ze=new Nf;ze.setAnimationLoop(Ce),this.setAnimationLoop=function(ie){le=ie},this.dispose=function(){}}}const GM=new _t,Gf=new ht;Gf.set(-1,0,0,0,1,0,0,0,1);function VM(i,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Rf(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,b,L,S){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),h(m,_)):_.isMeshPhongMaterial?(r(m,_),d(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&p(m,_,S)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),M(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?c(m,_,b,L):_.isSpriteMaterial?l(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===$n&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===$n&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);const b=e.get(_),L=b.envMap,S=b.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(S)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function c(m,_,b,L){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*b,m.scale.value=L*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function l(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function d(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function h(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,b){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===$n&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function M(m,_){const b=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WM(i,e,t,n){let s={},r={};function a(b,L){const S=L.program;n.uniformBlockBinding(b,S,s[b.id])}function o(b,L){let S=s[b.id];S===void 0&&(g(b),S=c(b),s[b.id]=S,b.addEventListener("dispose",m));const C=L.program;n.updateUBOMapping(b,C);const E=e.render.frame;r[b.id]!==E&&(l(b),r[b.id]=E)}function c(b){const L=i.createBuffer(),S=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function l(b){const L=s[b.id],S=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let E=0,v=S.length;E<v;E++){const A=S[E];if(Array.isArray(A))for(let k=0,U=A.length;k<U;k++)d(A[k],E,k,C);else d(A,E,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,L,S,C){if(f(b,L,S,C)===!0){const E=b.__offset,v=b.value;if(Array.isArray(v)){let A=0;for(let k=0;k<v.length;k++){const U=v[k],H=M(U,!0);h(U,b.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function h(b,L,S){typeof b=="number"||typeof b=="boolean"?L[S]=b:b.isMatrix3?(L[S]=b.elements[0],L[S+1]=b.elements[1],L[S+2]=b.elements[2],L[S+3]=0,L[S+4]=b.elements[3],L[S+5]=b.elements[4],L[S+6]=b.elements[5],L[S+7]=0,L[S+8]=b.elements[6],L[S+9]=b.elements[7],L[S+10]=b.elements[8],L[S+11]=0):ArrayBuffer.isView(b)?L.set(b.subarray(0,L.length-S),S):b.toArray(L,S)}function f(b,L,S,C){const E=b.value,v=L+"_"+S;if(Array.isArray(E)){C[v]===void 0&&(C[v]=[]);const A=C[v];let k=!1;for(let U=0;U<E.length;U++)p(E[U],A,U)===!0&&(k=!0);return k}return p(E,C,v)}function p(b,L,S){if(L[S]===void 0)return typeof b=="number"||typeof b=="boolean"?L[S]=b:ArrayBuffer.isView(b)?L[S]=b.slice():L[S]=b.clone(),!0;{const C=L[S];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return L[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function g(b){const L=b.uniforms;let S=0;const C=16;for(let v=0,A=L.length;v<A;v++){const k=Array.isArray(L[v])?L[v]:[L[v]];for(let U=0,H=k.length;U<H;U++){const V=k[U],ne=Array.isArray(V.value)?V.value:[V.value],O=Array.isArray(L[v])||Array.isArray(V.value);let ae=S;for(let Z=0,me=ne.length;Z<me;Z++){const X=ne[Z],re=M(X,O),le=S%C,Ce=le%re.boundary,ze=le+Ce;S+=Ce,ze!==0&&C-ze<re.storage&&(S+=C-ze),Z===0&&(ae=S),S+=re.storage}const G=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new G((S-ae)/Float32Array.BYTES_PER_ELEMENT),V.__offset=ae}}const E=S%C;return E>0&&(S+=C-E),b.__size=S,b.__cache={},this}function M(b,L){const S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",b),L===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(b){const L=b.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function _(){for(const b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:_}}const qM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gi=null;function XM(){return gi===null&&(gi=new qc(qM,16,16,vs,Ti),gi.name="DFG_LUT",gi.minFilter=An,gi.magFilter=An,gi.wrapS=Si,gi.wrapT=Si,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}class Hb{constructor(e={}){const{canvas:t=Um(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const M=p,m=new Set([kc,Oc,Uc]),_=new Set([Xn,Ei,Vr,rr,Nc,Dc]),b=new Uint32Array(4),L=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let C=null,E=null;const v=[],A=[];let k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let H=!1,V=null,ne=null,O=null,ae=null;this._outputColorSpace=wn;let G=0,Z=0,me=null,X=-1,re=null;const le=new Bt,Ce=new Bt;let ze=null;const ie=new rt(0);let Ie=0,Ne=t.width,Ge=t.height,Le=1,nt=null,Ft=null;const Ze=new Bt(0,0,Ne,Ge),ft=new Bt(0,0,Ne,Ge);let it=!1;const Xe=new Yr,wt=new Kc;let Ht=!1,Zt=!1;const Et=new _t,jt=new $,Gt=new Bt,Bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nn=!1;function sn(){return me===null?Le:1}let W=n;function vn(w,z){return t.getContext(w,z)}let zt,vt,Ue,qt,et,at,F,T,J,ye,_e,we,De,de,pe,Ae,B,he,oe,Re,Me,be,Ye;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lc}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),W===null){const z="webgl2";if(W=vn(z,w),W===null)throw vn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),lt("WebGLRenderer: "+w.message),w}function pt(){zt=new Zv(W),zt.init(),Me=new kM(W,zt),vt=new zv(W,zt,e,Me),Ue=new UM(W,zt),vt.reversedDepthBuffer&&f&&Ue.buffers.depth.setReversed(!0),ne=W.createFramebuffer(),O=W.createFramebuffer(),ae=W.createFramebuffer(),qt=new ey(W),et=new SM,at=new OM(W,zt,Ue,et,vt,Me,qt),F=new Jv(U),T=new n_(W),be=new kv(W,T),J=new jv(W,T,qt,be),ye=new ny(W,J,T,be,qt),he=new ty(W,vt,at),pe=new $v(et),_e=new MM(U,F,zt,vt,be,pe),we=new VM(U,et),De=new EM,de=new LM(zt),B=new Ov(U,F,Ue,ye,g,c),Ae=new FM(U,ye,vt),Ye=new WM(W,qt,vt,Ue),oe=new Bv(W,zt,qt),Re=new Qv(W,zt,qt),qt.programs=_e.programs,U.capabilities=vt,U.extensions=zt,U.properties=et,U.renderLists=De,U.shadowMap=Ae,U.state=Ue,U.info=qt}M!==Xn&&(k=new sy(M,t.width,t.height,o,s,r));const Se=new HM(U,W);this.xr=Se,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const w=zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Le},this.setPixelRatio=function(w){w!==void 0&&(Le=w,this.setSize(Ne,Ge,!1))},this.getSize=function(w){return w.set(Ne,Ge)},this.setSize=function(w,z,ee=!0){if(Se.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=w,Ge=z,t.width=Math.floor(w*Le),t.height=Math.floor(z*Le),ee===!0&&(t.style.width=w+"px",t.style.height=z+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Ne*Le,Ge*Le).floor()},this.setDrawingBufferSize=function(w,z,ee){Ne=w,Ge=z,Le=ee,t.width=Math.floor(w*ee),t.height=Math.floor(z*ee),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(M===Xn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(le)},this.getViewport=function(w){return w.copy(Ze)},this.setViewport=function(w,z,ee,K){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,z,ee,K),Ue.viewport(le.copy(Ze).multiplyScalar(sn()).round())},this.getScissor=function(w){return w.copy(ft)},this.setScissor=function(w,z,ee,K){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,z,ee,K),Ue.scissor(Ce.copy(ft).multiplyScalar(sn()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(w){Ue.setScissorTest(it=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){Ft=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,ee=!0){let K=0;if(w){let j=!1;if(me!==null){const Pe=me.texture.format;j=m.has(Pe)}if(j){const Pe=me.texture.type,$e=_.has(Pe),Te=B.getClearColor(),ke=B.getClearAlpha(),Ve=Te.r,ut=Te.g,mt=Te.b;$e?(b[0]=Ve,b[1]=ut,b[2]=mt,b[3]=ke,W.clearBufferuiv(W.COLOR,0,b)):(L[0]=Ve,L[1]=ut,L[2]=mt,L[3]=ke,W.clearBufferiv(W.COLOR,0,L))}else K|=W.COLOR_BUFFER_BIT}z&&(K|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(K|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&W.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),B.dispose(),De.dispose(),de.dispose(),at.dispose(),et.dispose(),F.dispose(),ye.dispose(),J.dispose(),be.dispose(),Ye.dispose(),_e.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",gt),Se.removeEventListener("sessionend",Ss),fi.stop()};function Qe(w){w.preventDefault(),go("WebGLRenderer: Context Lost."),H=!0}function ct(){go("WebGLRenderer: Context Restored."),H=!1;const w=qt.autoReset,z=Ae.enabled,ee=Ae.autoUpdate,K=Ae.needsUpdate,j=Ae.type;pt(),qt.autoReset=w,Ae.enabled=z,Ae.autoUpdate=ee,Ae.needsUpdate=K,Ae.type=j}function Oe(w){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ct(w){const z=w.target;z.removeEventListener("dispose",Ct),on(z)}function on(w){Rn(w),et.remove(w)}function Rn(w){const z=et.get(w).programs;z!==void 0&&(z.forEach(function(ee){_e.releaseProgram(ee)}),w.isShaderMaterial&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,ee,K,j,Pe){z===null&&(z=Bn);const $e=j.isMesh&&j.matrixWorld.determinantAffine()<0,Te=oa(w,z,ee,K,j);Ue.setMaterial(K,$e);let ke=ee.index,Ve=1;if(K.wireframe===!0){if(ke=J.getWireframeAttribute(ee),ke===void 0)return;Ve=2}const ut=ee.drawRange,mt=ee.attributes.position;let We=ut.start*Ve,yt=(ut.start+ut.count)*Ve;Pe!==null&&(We=Math.max(We,Pe.start*Ve),yt=Math.min(yt,(Pe.start+Pe.count)*Ve)),ke!==null?(We=Math.max(We,0),yt=Math.min(yt,ke.count)):mt!=null&&(We=Math.max(We,0),yt=Math.min(yt,mt.count));const Nt=yt-We;if(Nt<0||Nt===1/0)return;be.setup(j,K,Te,ee,ke);let Tt,Lt=oe;if(ke!==null&&(Tt=T.get(ke),Lt=Re,Lt.setIndex(Tt)),j.isMesh)K.wireframe===!0?(Ue.setLineWidth(K.wireframeLinewidth*sn()),Lt.setMode(W.LINES)):Lt.setMode(W.TRIANGLES);else if(j.isLine){let Kt=K.linewidth;Kt===void 0&&(Kt=1),Ue.setLineWidth(Kt*sn()),j.isLineSegments?Lt.setMode(W.LINES):j.isLineLoop?Lt.setMode(W.LINE_LOOP):Lt.setMode(W.LINE_STRIP)}else j.isPoints?Lt.setMode(W.POINTS):j.isSprite&&Lt.setMode(W.TRIANGLES);if(j.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Kt=j._multiDrawStarts,qe=j._multiDrawCounts,ln=j._multiDrawCount,At=ke?T.get(ke).bytesPerElement:1,Ci=et.get(K).currentProgram.getUniforms();for(let un=0;un<ln;un++)Ci.setValue(W,"_gl_DrawID",un),Lt.render(Kt[un]/At,qe[un])}else if(j.isInstancedMesh)Lt.renderInstances(We,Nt,j.count);else if(ee.isInstancedBufferGeometry){const Kt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,Kt);Lt.renderInstances(We,Nt,qe)}else Lt.render(We,Nt)};function cs(w,z,ee,K){V!==null&&w.isNodeMaterial&&V.setObject(K,w),Ht===!0&&pe.setState(w,ee,!1),w.transparent===!0&&w.side===Mi&&w.forceSinglePass===!1?(w.side=$n,w.needsUpdate=!0,Dn(w,z,K),w.side=as,w.needsUpdate=!0,Dn(w,z,K),w.side=Mi):Dn(w,z,K)}this.compile=function(w,z,ee=null){ee===null&&(ee=w),V!==null&&V.renderStart(w,z,ee),E=de.get(ee),E.init(z),A.push(E),ee.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),w!==ee&&w.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),V!==null&&V.updateLights(E.state.lightsArray),Zt=this.localClippingEnabled,Ht=pe.init(this.clippingPlanes,Zt),Ht===!0&&pe.setGlobalState(this.clippingPlanes,z),V!==null&&Ae.render(E.state.shadowsArray,ee,z);const K=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Pe=j.material;if(Pe)if(Array.isArray(Pe))for(let $e=0;$e<Pe.length;$e++){const Te=Pe[$e];cs(Te,ee,z,j),K.add(Te)}else cs(Pe,ee,z,j),K.add(Pe)}),E=A.pop(),V!==null&&V.renderEnd(),K},this.compileAsync=function(w,z,ee=null){const K=this.compile(w,z,ee);return new Promise(j=>{function Pe(){if(K.forEach(function($e){const ke=et.get($e).currentProgram;(ke===void 0||ke.isReady())&&K.delete($e)}),K.size===0){j(w);return}setTimeout(Pe,10)}zt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let bn=null;function Ro(w){bn&&bn(w)}function gt(){fi.stop()}function Ss(){fi.start()}const fi=new Nf;fi.setAnimationLoop(Ro),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(w){bn=w,Se.setAnimationLoop(w),w===null?fi.stop():fi.start()},Se.addEventListener("sessionstart",gt),Se.addEventListener("sessionend",Ss),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(w,z);const ee=Se.enabled===!0&&Se.isPresenting===!0,K=k!==null&&(me===null||ee)&&k.begin(U,me);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(z),z=Se.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,z,me),E=de.get(w,A.length),E.init(z),E.state.textureUnits=at.getTextureUnits(),A.push(E),Et.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?wt.setFromArrayCamera(z):Xe.setFromProjectionMatrix(Et,ri,z.reversedDepth),Zt=this.localClippingEnabled,Ht=pe.init(this.clippingPlanes,Zt),C=De.get(w,v.length),C.init(),v.push(C),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const $e=U.xr.getDepthSensingMesh();$e!==null&&bs($e,z,-1/0,U.sortObjects)}bs(w,z,0,U.sortObjects),C.finish(),V!==null&&V.updateLights(E.state.lightsArray),U.sortObjects===!0&&C.sort(nt,Ft),Nn=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Nn&&B.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&pe.beginShadows();const j=E.state.shadowsArray;if(Ae.render(j,w,z),Ht===!0&&pe.endShadows(),(K&&k.hasRenderPass())===!1){const $e=C.opaque,Te=C.transmissive;if(E.setupLights(),z.isArrayCamera){const ke=z.cameras;if(Te.length>0)for(let Ve=0,ut=ke.length;Ve<ut;Ve++){const mt=ke[Ve];Es($e,Te,w,mt)}Nn&&B.render(w);for(let Ve=0,ut=ke.length;Ve<ut;Ve++){const mt=ke[Ve];Ri(C,w,mt,mt.viewport)}}else Te.length>0&&Es($e,Te,w,z),Nn&&B.render(w),Ri(C,w,z)}me!==null&&Z===0&&(at.updateMultisampleRenderTarget(me),at.updateRenderTargetMipmap(me)),K&&k.end(U),w.isScene===!0&&w.onAfterRender(U,w,z),be.resetDefaultState(),X=-1,re=null,A.pop(),A.length>0?(E=A[A.length-1],at.setTextureUnits(E.state.textureUnits),Ht===!0&&pe.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?C=v[v.length-1]:C=null,V!==null&&V.renderEnd()};function bs(w,z,ee,K){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)ee=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){const $e=z.isArrayCamera?wt:Xe;if(!w.frustumCulled||w.intersectsFrustum($e)){K&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Et);const Te=ye.update(w),ke=w.material;ke.visible&&C.push(w,Te,ke,ee,Gt.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){const $e=z.isArrayCamera?wt:Xe;if(!w.frustumCulled||w.intersectsFrustum($e)){const Te=ye.update(w),ke=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Gt.copy(Te.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Et)),Array.isArray(ke)){const Ve=Te.groups;for(let ut=0,mt=Ve.length;ut<mt;ut++){const We=Ve[ut],yt=ke[We.materialIndex];yt&&yt.visible&&C.push(w,Te,yt,ee,Gt.z,We,z)}}else ke.visible&&C.push(w,Te,ke,ee,Gt.z,null,z)}}}const Pe=w.children;for(let $e=0,Te=Pe.length;$e<Te;$e++)bs(Pe[$e],z,ee,K)}function Ri(w,z,ee,K){const{opaque:j,transmissive:Pe,transparent:$e}=w;E.setupLightsView(ee),Ht===!0&&pe.setGlobalState(U.clippingPlanes,ee),K&&Ue.viewport(le.copy(K)),j.length>0&&us(j,z,ee),Pe.length>0&&us(Pe,z,ee),$e.length>0&&us($e,z,ee),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Es(w,z,ee,K){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){const We=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new ai(1,1,{generateMipmaps:!0,type:We?Ti:Xn,minFilter:bi,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}const Pe=E.state.transmissionRenderTarget[K.id],$e=K.viewport||le;Pe.setSize($e.z*U.transmissionResolutionScale,$e.w*U.transmissionResolutionScale);const Te=U.getRenderTarget(),ke=U.getActiveCubeFace(),Ve=U.getActiveMipmapLevel();U.setRenderTarget(Pe),U.getClearColor(ie),Ie=U.getClearAlpha(),Ie<1&&U.setClearColor(16777215,.5),U.clear(),Nn&&B.render(ee);const ut=U.toneMapping;U.toneMapping=$i;const mt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),Ht===!0&&pe.setGlobalState(U.clippingPlanes,K),us(w,ee,K),at.updateMultisampleRenderTarget(Pe),at.updateRenderTargetMipmap(Pe),zt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let yt=0,Nt=z.length;yt<Nt;yt++){const Tt=z[yt],{object:Lt,geometry:Kt,material:qe,group:ln}=Tt;if(qe.side===Mi&&Lt.layers.test(K.layers)){const At=qe.side;qe.side=$n,qe.needsUpdate=!0,rn(Lt,ee,K,Kt,qe,ln),qe.side=At,qe.needsUpdate=!0,We=!0}}We===!0&&(at.updateMultisampleRenderTarget(Pe),at.updateRenderTargetMipmap(Pe))}U.setRenderTarget(Te,ke,Ve),U.setClearColor(ie,Ie),mt!==void 0&&(K.viewport=mt),U.toneMapping=ut}function us(w,z,ee){const K=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Pe=w.length;j<Pe;j++){const $e=w[j],{object:Te,geometry:ke,group:Ve}=$e;let ut=$e.material;ut.allowOverride===!0&&K!==null&&(ut=K),Te.layers.test(ee.layers)&&rn(Te,z,ee,ke,ut,Ve)}}function rn(w,z,ee,K,j,Pe){V!==null&&j.isNodeMaterial&&V.setObject(w,j),w.onBeforeRender(U,z,ee,K,j,Pe),w.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(U,z,ee,K,w,Pe),j.transparent===!0&&j.side===Mi&&j.forceSinglePass===!1?(j.side=$n,j.needsUpdate=!0,U.renderBufferDirect(ee,z,K,j,w,Pe),j.side=as,j.needsUpdate=!0,U.renderBufferDirect(ee,z,K,j,w,Pe),j.side=Mi):U.renderBufferDirect(ee,z,K,j,w,Pe),w.onAfterRender(U,z,ee,K,j,Pe)}function aa(w){let z=0;for(const ee of w)ee.texture!==null&&z++;return z}function Dn(w,z,ee){z.isScene!==!0&&(z=Bn);const K=et.get(w),j=E.state.lights,Pe=E.state.shadowsArray,$e=j.state.version,Te=_e.getParameters(w,j.state,Pe,z,ee,E.state.lightProbeGridArray),ke=_e.getProgramCacheKey(Te);let Ve=K.programs;K.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;const ut=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;K.envMap=F.get(w.envMap||K.environment,ut),K.envMapRotation=K.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Ve===void 0&&(w.addEventListener("dispose",Ct),Ve=new Map,K.programs=Ve,K.programVariants=new Map);let mt=Ve.get(ke);if(mt!==void 0){if(K.currentProgram===mt&&K.lightsStateVersion===$e)return mr(w,Te),mt}else Te.uniforms=_e.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,ee,Te),w.onBeforeCompile(Te,U),mt=_e.acquireProgram(Te,ke),Ve.set(ke,mt),K.uniforms=Te.uniforms;const We=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(We.clippingPlanes=pe.uniform),mr(w,Te),K.needsLights=Ts(w),K.lightsStateVersion=$e,K.needsLights&&(We.ambientLightColor.value=j.state.ambient,We.lightProbe.value=j.state.probe,We.sunLights.value=j.state.sun,We.sunLightShadows.value=j.state.sunShadow,We.directionalLights.value=j.state.directional,We.directionalLightShadows.value=j.state.directionalShadow,We.spotLights.value=j.state.spot,We.spotLightShadows.value=j.state.spotShadow,We.rectAreaLights.value=j.state.rectArea,We.ltc_1.value=j.state.rectAreaLTC1,We.ltc_2.value=j.state.rectAreaLTC2,We.pointLights.value=j.state.point,We.pointLightShadows.value=j.state.pointShadow,We.hemisphereLights.value=j.state.hemi,We.sunShadowMatrix.value=j.state.sunShadowMatrix,We.sunShadowCascade.value=j.state.sunShadowCascade,We.directionalShadowMatrix.value=j.state.directionalShadowMatrix,We.spotLightMatrix.value=j.state.spotLightMatrix,We.spotLightMap.value=j.state.spotLightMap,We.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=aa(E.state.lightProbeGridArray),K.currentProgram=mt,K.uniformsList=null,mt}function It(w,z,ee,K,j){const Pe=et.get(w),$e=Pe.currentProgram.id+","+K+","+j;let Te=Pe.programVariants.get($e);return Te===void 0?(Te=Dn(w,z,ee),Pe.programVariants.set($e,Te)):(Pe.currentProgram=Te,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=j),Te}function Wi(w){if(w.uniformsList===null){const z=w.currentProgram.getUniforms();w.uniformsList=ao.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function mr(w,z){const ee=et.get(w);ee.outputColorSpace=z.outputColorSpace,ee.batching=z.batching,ee.batchingColor=z.batchingColor,ee.instancing=z.instancing,ee.instancingColor=z.instancingColor,ee.instancingMorph=z.instancingMorph,ee.skinning=z.skinning,ee.morphTargets=z.morphTargets,ee.morphNormals=z.morphNormals,ee.morphColors=z.morphColors,ee.morphTargetsCount=z.morphTargetsCount,ee.numClippingPlanes=z.numClippingPlanes,ee.numIntersection=z.numClipIntersection,ee.vertexAlphas=z.vertexAlphas,ee.vertexTangents=z.vertexTangents,ee.toneMapping=z.toneMapping}function oa(w,z,ee,K,j){z.isScene!==!0&&(z=Bn),at.resetTextureUnits();const Pe=z.fog,$e=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,Te=me===null?U.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:bt.workingColorSpace,ke=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ve=F.get(K.envMap||$e,ke),ut=K.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,mt=!!ee.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!ee.morphAttributes.position,yt=!!ee.morphAttributes.normal,Nt=!!ee.morphAttributes.color;let Tt=$i;K.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Tt=U.toneMapping);const Lt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Kt=Lt!==void 0?Lt.length:0,qe=et.get(K),ln=E.state.lights;if(Ht===!0&&(Zt===!0||w!==re)){const Xt=w===re&&K.id===X;pe.setState(K,w,Xt)}let At=!1,Ci=!1;K.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==ln.state.version||j.isBatchedMesh&&qe.batching===!1||!j.isBatchedMesh&&qe.batching===!0||j.isBatchedMesh&&qe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&qe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&qe.instancing===!1||!j.isInstancedMesh&&qe.instancing===!0||j.isSkinnedMesh&&qe.skinning===!1||!j.isSkinnedMesh&&qe.skinning===!0||j.isInstancedMesh&&qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&qe.instancingMorph===!1&&j.morphTexture!==null||qe.envMap!==Ve||K.fog===!0&&qe.fog!==Pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==pe.numPlanes||qe.numIntersection!==pe.numIntersection)||qe.vertexAlphas!==ut||qe.vertexTangents!==mt||qe.morphTargets!==We||qe.morphNormals!==yt||qe.morphColors!==Nt||qe.morphTargetsCount!==Kt||qe.numLightProbeGrids!==aa(E.state.lightProbeGridArray)?At=!0:(qe.outputColorSpace!==Te||qe.toneMapping!==Tt)&&(Ci=!0):(At=!0,qe.__version=K.version);let un=qe.currentProgram;(At===!0||Ci===!0)&&(un=Ci===!0?It(K,z,j,Te,Tt):Dn(K,z,j),V&&K.isNodeMaterial&&V.onUpdateProgram(K,un,qe));let hs=!1,Hn=!1,pi=!1;const tt=un.getUniforms(),cn=qe.uniforms;if(Ue.useProgram(un.program)&&(hs=!0,Hn=!0,pi=!0),K.id!==X&&(X=K.id,Hn=!0),hs||re!==w){Ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),tt.setValue(W,"projectionMatrix",w.projectionMatrix),tt.setValue(W,"viewMatrix",w.matrixWorldInverse);const dn=tt.map.cameraPosition;dn!==void 0&&dn.setValue(W,jt.setFromMatrixPosition(w.matrixWorld)),vt.logarithmicDepthBuffer&&tt.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&tt.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,Hn=!0,pi=!0)}if(qe.needsLights&&(ln.state.sunShadowMap.length>0&&tt.setValue(W,"sunShadowMap",ln.state.sunShadowMap,at),ln.state.directionalShadowMap.length>0&&tt.setValue(W,"directionalShadowMap",ln.state.directionalShadowMap,at),ln.state.spotShadowMap.length>0&&tt.setValue(W,"spotShadowMap",ln.state.spotShadowMap,at),ln.state.pointShadowMap.length>0&&tt.setValue(W,"pointShadowMap",ln.state.pointShadowMap,at)),j.isSkinnedMesh){tt.setOptional(W,j,"bindMatrix"),tt.setOptional(W,j,"bindMatrixInverse");const Xt=j.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),tt.setValue(W,"boneTexture",Xt.boneTexture,at))}j.isBatchedMesh&&(tt.setOptional(W,j,"batchingTexture"),tt.setValue(W,"batchingTexture",j._matricesTexture,at),tt.setOptional(W,j,"batchingIdTexture"),tt.setValue(W,"batchingIdTexture",j._indirectTexture,at),tt.setOptional(W,j,"batchingColorTexture"),j._colorsTexture!==null&&tt.setValue(W,"batchingColorTexture",j._colorsTexture,at));const En=ee.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&he.update(j,ee,un),(Hn||qe.receiveShadow!==j.receiveShadow)&&(qe.receiveShadow=j.receiveShadow,tt.setValue(W,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(cn.envMapIntensity.value=z.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=XM()),Hn){if(tt.setValue(W,"toneMappingExposure",U.toneMappingExposure),qe.needsLights&&Fn(cn,pi),Pe&&K.fog===!0&&we.refreshFogUniforms(cn,Pe),we.refreshMaterialUniforms(cn,K,Le,Ge,E.state.transmissionRenderTarget[w.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Xt=S;let dn=0;for(const Yn of E.state.lightProbeGridArray)Yn.texture!==null&&(Xt.textures[dn]=Yn.texture,Xt.min[dn]=Yn.boundingBox.min,Xt.max[dn]=Yn.boundingBox.max,Xt.resolution[dn]=Yn.resolution,dn++);for(const Yn in Xt)Xt[Yn].length=dn;cn.probesSH.value=Xt.textures,cn.probesMin.value=Xt.min,cn.probesMax.value=Xt.max,cn.probesResolution.value=Xt.resolution}ao.upload(W,Wi(qe),cn,at)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ao.upload(W,Wi(qe),cn,at),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&tt.setValue(W,"center",j.center),tt.setValue(W,"modelViewMatrix",j.modelViewMatrix),tt.setValue(W,"normalMatrix",j.normalMatrix),tt.setValue(W,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){const Xt=K.uniformsGroups;for(let dn=0,Yn=Xt.length;dn<Yn;dn++){const la=Xt[dn];Ye.update(la,un),Ye.bind(la,un)}}return un}function Fn(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Ts(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(w,z,ee){const K=et.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),et.get(w.texture).__webglTexture=z,et.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ee,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){const ee=et.get(w);ee.__webglFramebuffer=z,ee.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,ee=0){me=w,G=z,Z=ee;let K=null,j=!1,Pe=!1;if(w){const Te=et.get(w);if(Te.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(W.FRAMEBUFFER,Te.__webglFramebuffer),le.copy(w.viewport),Ce.copy(w.scissor),ze=w.scissorTest,Ue.viewport(le),Ue.scissor(Ce),Ue.setScissorTest(ze),X=-1;return}else if(Te.__webglFramebuffer===void 0)at.setupRenderTarget(w);else if(Te.__hasExternalTextures)at.rebindTextures(w,et.get(w.texture).__webglTexture,et.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ut=w.depthTexture;if(Te.__boundDepthTexture!==ut){if(ut!==null&&et.has(ut)&&(w.width!==ut.image.width||w.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(w)}}const ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Pe=!0);const Ve=et.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?K=Ve[z][ee]:K=Ve[z],j=!0):w.samples>0&&at.useMultisampledRTT(w)===!1?K=et.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?K=Ve[ee]:K=Ve,le.copy(w.viewport),Ce.copy(w.scissor),ze=w.scissorTest}else le.copy(Ze).multiplyScalar(Le).floor(),Ce.copy(ft).multiplyScalar(Le).floor(),ze=it;if(ee!==0&&(K=ne),Ue.bindFramebuffer(W.FRAMEBUFFER,K)&&Ue.drawBuffers(w,K),Ue.viewport(le),Ue.scissor(Ce),Ue.setScissorTest(ze),j){const Te=et.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,ee)}else if(Pe){const Te=z;for(let ke=0;ke<w.textures.length;ke++){const Ve=et.get(w.textures[ke]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,ee,Te)}}else if(w!==null&&ee!==0){const Te=et.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Te.__webglTexture,ee)}X=-1};function ds(w){const z=et.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=vt.textureFormatReadable(w.format),z.__typeReadable=vt.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,ee,K,j,Pe,$e,Te=0){if(!(w&&w.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(ke=ke[$e],Array.isArray(ke)&&(ke=ke[0])),ke){Ue.bindFramebuffer(W.FRAMEBUFFER,ke);try{const Ve=w.textures[Te],ut=Ve.format,mt=Ve.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Te);const We=ds(Ve);if(We.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-K&&ee>=0&&ee<=w.height-j&&W.readPixels(z,ee,K,j,Me.convert(ut),Me.convert(mt),Pe)}finally{const Ve=me!==null?et.get(me).__webglFramebuffer:null;Ue.bindFramebuffer(W.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(w,z,ee,K,j,Pe,$e,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=et.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(ke=ke[$e],Array.isArray(ke)&&(ke=ke[0])),ke)if(z>=0&&z<=w.width-K&&ee>=0&&ee<=w.height-j){Ue.bindFramebuffer(W.FRAMEBUFFER,ke);const Ve=w.textures[Te],ut=Ve.format,mt=Ve.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Te);const We=ds(Ve);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,yt),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(z,ee,K,j,Me.convert(ut),Me.convert(mt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Nt=me!==null?et.get(me).__webglFramebuffer:null;Ue.bindFramebuffer(W.FRAMEBUFFER,Nt);const Tt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Om(W,Tt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,yt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(yt),W.deleteSync(Tt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,ee=0){const K=Math.pow(2,-ee),j=Math.floor(w.image.width*K),Pe=Math.floor(w.image.height*K),$e=z!==null?z.x:0,Te=z!==null?z.y:0;at.setTexture2D(w,0),W.copyTexSubImage2D(W.TEXTURE_2D,ee,0,0,$e,Te,j,Pe),Ue.unbindTexture()},this.copyTextureToTexture=function(w,z,ee=null,K=null,j=0,Pe=0){let $e,Te,ke,Ve,ut,mt,We,yt,Nt;const Tt=w.isCompressedTexture?w.mipmaps[Pe]:w.image;if(ee!==null)$e=ee.max.x-ee.min.x,Te=ee.max.y-ee.min.y,ke=ee.isBox3?ee.max.z-ee.min.z:1,Ve=ee.min.x,ut=ee.min.y,mt=ee.isBox3?ee.min.z:0;else{const tt=Math.pow(2,-j);$e=Math.floor(Tt.width*tt),Te=Math.floor(Tt.height*tt),w.isDataArrayTexture?ke=Tt.depth:w.isData3DTexture?ke=Math.floor(Tt.depth*tt):ke=1,Ve=0,ut=0,mt=0}K!==null?(We=K.x,yt=K.y,Nt=K.z):(We=0,yt=0,Nt=0);const Lt=Me.convert(z.format),Kt=Me.convert(z.type);let qe;z.isData3DTexture?(at.setTexture3D(z,0),qe=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(at.setTexture2DArray(z,0),qe=W.TEXTURE_2D_ARRAY):(at.setTexture2D(z,0),qe=W.TEXTURE_2D),Ue.activeTexture(W.TEXTURE0),Ue.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),Ue.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ue.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);const ln=Ue.getParameter(W.UNPACK_ROW_LENGTH),At=Ue.getParameter(W.UNPACK_IMAGE_HEIGHT),Ci=Ue.getParameter(W.UNPACK_SKIP_PIXELS),un=Ue.getParameter(W.UNPACK_SKIP_ROWS),hs=Ue.getParameter(W.UNPACK_SKIP_IMAGES);Ue.pixelStorei(W.UNPACK_ROW_LENGTH,Tt.width),Ue.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Tt.height),Ue.pixelStorei(W.UNPACK_SKIP_PIXELS,Ve),Ue.pixelStorei(W.UNPACK_SKIP_ROWS,ut),Ue.pixelStorei(W.UNPACK_SKIP_IMAGES,mt);const Hn=w.isDataArrayTexture||w.isData3DTexture,pi=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){const tt=et.get(w),cn=et.get(z),En=et.get(tt.__renderTarget),Xt=et.get(cn.__renderTarget);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,En.__webglFramebuffer),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let dn=0;dn<ke;dn++)Hn&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,et.get(w).__webglTexture,j,mt+dn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,et.get(z).__webglTexture,Pe,Nt+dn)),W.blitFramebuffer(Ve,ut,Ve+$e,ut+Te,We,yt,We+$e,yt+Te,W.DEPTH_BUFFER_BIT,W.NEAREST);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||et.has(w)){const tt=et.get(w),cn=et.get(z);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,O),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,ae);for(let En=0;En<ke;En++)Hn?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,tt.__webglTexture,j,mt+En):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,tt.__webglTexture,j),pi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,cn.__webglTexture,Pe,Nt+En):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,cn.__webglTexture,Pe),j!==0?W.blitFramebuffer(Ve,ut,Ve+$e,ut+Te,We,yt,We+$e,yt+Te,W.COLOR_BUFFER_BIT,W.NEAREST):pi?W.copyTexSubImage3D(qe,Pe,We,yt,Nt+En,Ve,ut,$e,Te):W.copyTexSubImage2D(qe,Pe,We,yt,Ve,ut,$e,Te);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else pi?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(qe,Pe,We,yt,Nt,$e,Te,ke,Lt,Kt,Tt.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(qe,Pe,We,yt,Nt,$e,Te,ke,Lt,Tt.data):W.texSubImage3D(qe,Pe,We,yt,Nt,$e,Te,ke,Lt,Kt,Tt):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pe,We,yt,$e,Te,Lt,Kt,Tt.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pe,We,yt,Tt.width,Tt.height,Lt,Tt.data):W.texSubImage2D(W.TEXTURE_2D,Pe,We,yt,$e,Te,Lt,Kt,Tt);Ue.pixelStorei(W.UNPACK_ROW_LENGTH,ln),Ue.pixelStorei(W.UNPACK_IMAGE_HEIGHT,At),Ue.pixelStorei(W.UNPACK_SKIP_PIXELS,Ci),Ue.pixelStorei(W.UNPACK_SKIP_ROWS,un),Ue.pixelStorei(W.UNPACK_SKIP_IMAGES,hs),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(qe),Ue.unbindTexture()},this.initRenderTarget=function(w){et.get(w).__webglFramebuffer===void 0&&at.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?at.setTextureCube(w,0):w.isData3DTexture?at.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?at.setTexture2DArray(w,0):at.setTexture2D(w,0),Ue.unbindTexture()},this.resetState=function(){G=0,Z=0,me=null,Ue.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}function gh(i,e){if(e===Tm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===xc||e===Zh){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===xc)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Vf(i){const e=new Map,t=new Map,n=i.clone();return Wf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Wf(i.children[n],e.children[n],t)}class KM extends fr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new QM(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new uS(t)}),this.register(function(t){return new dS(t)}),this.register(function(t){return new hS(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new cS(t)}),this.register(function(t){return new lS(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new _h(t,St.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new _h(t,St.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new fS(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=$r.extractUrlBase(e);a=$r.resolveURL(l,this.path)}else a=$r.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Pf(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qf){try{a[St.KHR_BINARY_GLTF]=new pS(e)}catch(h){s&&s(h);return}r=JSON.parse(a[St.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new AS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],f=r.extensionsRequired||[];switch(h){case St.KHR_MATERIALS_UNLIT:a[h]=new ZM;break;case St.KHR_DRACO_MESH_COMPRESSION:a[h]=new mS(r,this.dracoLoader);break;case St.KHR_TEXTURE_TRANSFORM:a[h]=new gS;break;case St.KHR_MESH_QUANTIZATION:a[h]=new _S;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function YM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const St={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class JM{constructor(e){this.parser=e,this.name=St.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const d=new rt(16777215);c.color!==void 0&&d.setRGB(c.color[0],c.color[1],c.color[2],Kn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $g(d),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Bg(d),l.distance=h;break;case"spot":l=new Og(d),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),vi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class ZM{constructor(){this.name=St.KHR_MATERIALS_UNLIT}getMaterialType(){return Js}extendParams(e,t,n){const s=[];e.color=new rt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Kn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wn))}return Promise.all(s)}}class jM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class QM{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new He(r,r)}return Promise.all(s)}}class eS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class tS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class nS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class iS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new rt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Kn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,wn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class sS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class rS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new rt().setRGB(r[0],r[1],r[2],Kn),Promise.all(s)}}class aS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class oS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new rt().setRGB(r[0],r[1],r[2],Kn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,wn)),Promise.all(s)}}class lS{constructor(e){this.parser=e,this.name=St.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class cS{constructor(e){this.parser=e,this.name=St.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?di:null}extendMaterialParams(e,t){const n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class uS{constructor(e){this.parser=e,this.name=St.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class dS{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class hS{constructor(e){this.parser=e,this.name=St.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}}class _h{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=s.byteOffset||0,l=s.byteLength||0,d=s.count,h=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,f,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(p),d,h,f,s.mode,s.filter),p})})}else return null}}class fS{constructor(e){this.name=St.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Zn.TRIANGLES&&l.mode!==Zn.TRIANGLE_STRIP&&l.mode!==Zn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(d=>(c[l]=d,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const d=l.pop(),h=d.isGroup?d.children:[d],f=l[0].count,p=[];for(const g of h){const M=new _t,m=new $,_=new Vi,b=new $(1,1,1),L=new C0(g.geometry,g.material,f);for(let C=0;C<f;C++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,C),c.ROTATION&&_.fromBufferAttribute(c.ROTATION,C),c.SCALE&&b.fromBufferAttribute(c.SCALE,C),L.setMatrixAt(C,M.compose(m,_,b));let S=null;for(const C in c)if(C==="_COLOR_0"){const E=c[C];L.instanceColor=new _o(E.array,E.itemSize,E.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(S===null){const v=L.geometry;S=new xn,S.name=v.name;for(const A in v.attributes)S.setAttribute(A,v.attributes[A]);for(const A in v.morphAttributes)S.morphAttributes[A]=v.morphAttributes[A];v.index!==null&&S.setIndex(v.index),S.morphTargetsRelative=v.morphTargetsRelative;for(const A of v.groups)S.addGroup(A.start,A.count,A.materialIndex);v.boundingBox!==null&&(S.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(S.boundingSphere=v.boundingSphere.clone()),S.drawRange.start=v.drawRange.start,S.drawRange.count=v.drawRange.count,S.userData=Object.assign({},v.userData),L.geometry=S}const E=c[C];S.setAttribute(C,new _o(E.array,E.itemSize,E.normalized))}Jt.prototype.copy.call(L,g),this.parser.assignFinalMaterial(L),p.push(L)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const qf="glTF",wr=12,xh={JSON:1313821514,BIN:5130562};class pS{constructor(e){this.name=St.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-wr,r=new DataView(e,wr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===xh.JSON){const l=new Uint8Array(e,wr+a,o);this.content=n.decode(l)}else if(c===xh.BIN){const l=wr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=St.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const d in a){const h=Tc[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=Tc[d]||d.toLowerCase();if(a[d]!==void 0){const f=n.accessors[e.attributes[d]],p=tr[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,f){s.decodeDracoFile(d,function(p){for(const g in p.attributes){const M=p.attributes[g],m=c[g];m!==void 0&&(M.normalized=m)}h(p)},o,l,Kn,f)})})}}class gS{constructor(){this.name=St.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class _S{constructor(){this.name=St.KHR_MESH_QUANTIZATION}}class Xf extends ur{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,d=s-t,h=(n-t)/d,f=h*h,p=f*h,g=e*l,M=g-l,m=-2*p+3*f,_=p-f,b=1-m,L=_-f+h;for(let S=0;S!==o;S++){const C=a[M+S+o],E=a[M+S+c]*d,v=a[g+S+o],A=a[g+S]*d;r[S]=b*C+L*E+m*v+_*A}return r}}const xS=new Vi;class vS extends Xf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return xS.fromArray(r).normalize().toArray(r),r}}const Zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vh={9728:pn,9729:An,9984:Vh,9985:to,9986:Pr,9987:bi},yh={33071:Si,33648:uo,10497:sr},Tl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yS={CUBICSPLINE:void 0,LINEAR:qr,STEP:Wr},wl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function MS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new eu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:as})),i.DefaultMaterial}function _s(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function SS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,d=e.length;l<d;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],c=[];for(let l=0,d=e.length;l<d;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const d=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function bS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ES(i){let e;const t=i.extensions&&i.extensions[St.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Al(t.attributes):e=i.indices+":"+Al(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Al(i.targets[n]);return e}function Al(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function wc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function TS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wS=new _t;class AS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new YM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Fg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Hg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Pf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return _s(r,o,s),vi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,d]of a.children.entries())r(d,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[St.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load($r.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Tl[s.type],o=tr[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new ei(l,a,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Tl[s.type],l=tr[s.componentType],d=l.BYTES_PER_ELEMENT,h=d*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let M,m;if(p&&p!==h){const _=Math.floor(f/p),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+_+":"+s.count;let L=t.cache.get(b);L||(M=new l(o,_*p,s.count*p/d),L=new y0(M,p/d),t.cache.add(b,L)),m=new Wc(L,c,f%p/d,g)}else o===null?M=new l(s.count*c):M=new l(o,f,s.count*c),m=new ei(M,c,g);if(s.sparse!==void 0){const _=Tl.SCALAR,b=tr[s.sparse.indices.componentType],L=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,C=new b(a[1],L,s.sparse.count*_),E=new l(a[2],S,s.sparse.count*c);o!==null&&(m=new ei(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,A=C.length;v<A;v++){const k=C[v];if(m.setX(k,E[v*c]),c>=2&&m.setY(k,E[v*c+1]),c>=3&&m.setZ(k,E[v*c+2]),c>=4&&m.setW(k,E[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return d.magFilter=vh[f.magFilter]||An,d.minFilter=vh[f.minFilter]||bi,d.wrapS=yh[f.wrapS]||sr,d.wrapT=yh[f.wrapT]||sr,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==pn&&d.minFilter!==An,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const a=s.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(p,g){t.parse(f,p,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(f){l=!0;const p=new Blob([f],{type:a.mimeType});return c=o.createObjectURL(p),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(c).then(function(f){return new Promise(function(p,g){let M=p;t.isImageBitmapLoader===!0&&(M=function(m){const _=new mn(m);_.needsUpdate=!0,p(_)}),t.load($r.resolveURL(f,r.path),M,void 0,g)})})}const h=d.then(function(f){return l===!0&&o.revokeObjectURL(c),vi(f,a),f.userData.mimeType=a.mimeType||TS(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[St.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[St.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[St.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new uf,oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Yc,oi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return eu}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[St.KHR_MATERIALS_UNLIT]){const h=s[St.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new rt(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Kn),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,wn)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Mi);const d=r.alphaMode||wl.OPAQUE;if(d===wl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===wl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Js&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new He(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Js&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Js){const h=r.emissiveFactor;o.emissive=new rt().setRGB(h[0],h[1],h[2],Kn)}return r.emissiveTexture!==void 0&&a!==Js&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,wn)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),vi(h,r),t.associations.set(h,{materials:e}),r.extensions&&_s(s,h,r),h})}createUniqueName(e){const t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[St.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Mh(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],d=ES(l),h=s[d];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[St.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Mh(new xn,l,t),l.mode===Zn.TRIANGLE_STRIP?f=f.then(p=>gh(p,Zh)):l.mode===Zn.TRIANGLE_FAN&&(f=f.then(p=>gh(p,xc))),s[d]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const d=a[c].material===void 0?MS(this.cache):this.getDependency("material",a[c].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){const l=c.slice(0,c.length-1),d=c[c.length-1],h=[];for(let p=0,g=d.length;p<g;p++){const M=d[p],m=a[p];let _;const b=l[p];if(m.mode===Zn.TRIANGLES||m.mode===Zn.TRIANGLE_STRIP||m.mode===Zn.TRIANGLE_FAN||m.mode===void 0){const L=r.isSkinnedMesh===!0,S=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");L&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),_=L&&S?new w0(M,b):new li(M,b),_.isSkinnedMesh===!0&&_.normalizeSkinWeights()}else if(m.mode===Zn.LINES)_=new cf(M,b);else if(m.mode===Zn.LINE_STRIP)_=new Jc(M,b);else if(m.mode===Zn.LINE_LOOP)_=new P0(M,b);else if(m.mode===Zn.POINTS)_=new I0(M,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(_.geometry.morphAttributes).length>0&&bS(_,r),_.name=t.createUniqueName(r.name||"mesh_"+e),vi(_,r),m.extensions&&_s(s,_,m),t.assignFinalMaterial(_),h.push(_)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&_s(s,h[0],r),h[0];const f=new xs;r.extensions&&_s(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qn(e0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new nu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],c=[];for(let l=0,d=a.length;l<d;l++){const h=a[l];if(h){o.push(h);const f=new _t;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Xc(o,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],d=[];for(let h=0,f=s.channels.length;h<f;h++){const p=s.channels[h],g=s.samplers[p.sampler],M=p.target,m=M.node,_=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",_)),c.push(this.getDependency("accessor",b)),l.push(g),d.push(M))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(d)]).then(function(h){const f=h[0],p=h[1],g=h[2],M=h[3],m=h[4],_=[];for(let L=0,S=f.length;L<S;L++){const C=f[L],E=p[L],v=g[L],A=M[L],k=m[L];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();const U=n._createAnimationTracks(C,E,v,A,k);if(U)for(let H=0;H<U.length;H++)_.push(U[H])}const b=new Rg(r,void 0,_);return vi(b,s),b})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,d=o.length;l<d;l++)a.push(n.getDependency("node",o[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const d=l[0],h=l[1],f=l[2];f!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(f,wS)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);if(d.userData.pivot!==void 0&&h.length>0){const p=d.userData.pivot,g=h[0];d.pivot=new $().fromArray(p),d.position.x-=p[0],d.position.y-=p[1],d.position.z-=p[2],g.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let d;if(r.isBone===!0?d=new lf:l.length>1?d=new xs:l.length===1?d=l[0]:d=new Jt,d!==l[0])for(let h=0,f=l.length;h<f;h++)d.add(l[h]);if(r.name&&(d.userData.name=r.name,d.name=a),vi(d,r),r.extensions&&_s(n,d,r),r.matrix!==void 0){const h=new _t;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(d);s.associations.set(d,{...h})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new xs;n.name&&(r.name=s.createUniqueName(n.name)),vi(r,n),n.extensions&&_s(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let d=0,h=c.length;d<h;d++){const f=c[d];f.parent!==null?r.add(Vf(f)):r.add(f)}const l=d=>{const h=new Map;for(const[f,p]of s.associations)(f instanceof oi||f instanceof mn)&&h.set(f,p);return d.traverse(f=>{const p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Zi[r.path]===Zi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let d;switch(Zi[r.path]){case Zi.weights:d=Qr;break;case Zi.rotation:d=ea;break;case Zi.translation:case Zi.scale:d=yo;break;default:switch(n.itemSize){case 1:d=Qr;break;case 2:case 3:default:d=yo;break}break}const h=s.interpolation!==void 0?yS[s.interpolation]:qr,f=this._getArrayFromAccessor(n);for(let p=0,g=c.length;p<g;p++){const M=new d(c[p]+"."+Zi[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),a.push(M)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=wc(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof ea?vS:Xf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function RS(i,e,t){const n=e.attributes,s=new ui;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new $(c[0],c[1],c[2]),new $(l[0],l[1],l[2])),o.normalized){const d=wc(tr[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new $,c=new $;for(let l=0,d=r.length;l<d;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){const M=wc(tr[f.componentType]);c.multiplyScalar(M)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new wi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Mh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(const a in n){const o=Tc[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return bt.workingColorSpace!==Kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),vi(i,e),RS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?SS(i,e.targets,t):i})}function CS(i,e,t){const n=m=>[i[m][0]*e,i[m][1]*t],s=(m,_)=>[(m[0]+_[0])/2,(m[1]+_[1])/2],r=s(n(33),n(133)),a=s(n(362),n(263)),o=Math.atan2(a[1]-r[1],a[0]-r[0]),c=Math.cos(-o),l=Math.sin(-o),d=s(r,a),h=Math.hypot(a[0]-r[0],a[1]-r[1])||1,f=m=>{const[_,b]=n(m),L=_-d[0],S=b-d[1];return[(L*c-S*l)/h,(L*l+S*c)/h]},p=(m,_)=>Math.abs(f(m)[0]-f(_)[0]),g=(m,_)=>Math.abs(f(m)[1]-f(_)[1]),M=(f(454)[0]-f(1)[0])/Math.max(1e-6,f(1)[0]-f(234)[0]);return{F:{faceW:p(234,454),faceH:g(10,152),jawW:p(172,397),jawW2:p(58,288),lowJaw:p(150,379),chinW:p(176,400),eyeW:(p(33,133)+p(362,263))/2,eyeOpen:(g(159,145)+g(386,374))/2,eyeIn:p(133,362),noseW:p(129,358),alarW:p(64,294),nostril:p(98,327),noseL:g(168,2),noseTip:g(168,1),mouthW:p(61,291),upLip:g(0,13),lowLip:g(14,17),lipsH:g(0,17),chinH:g(17,152),philtrum:g(2,0),forehead:g(10,168),browEye:(g(105,159)+g(334,386))/2,browSpan:p(70,300),cheekLow:p(123,352),midFace:g(168,0)},yaw:M,roll:o*180/Math.PI,D:h}}const In={feats:["faceW","faceH","jawW","jawW2","lowJaw","chinW","eyeW","eyeOpen","eyeIn","noseW","alarW","nostril","noseL","noseTip","mouthW","upLip","lowLip","lipsH","chinH","philtrum","forehead","browEye","browSpan","cheekLow","midFace"],sig:[.02,.03,.03,.03,.03,.04,.03,.1,.03,.03,.03,.03,.03,.03,.03,.12,.12,.08,.05,.08,.08,.1,.04,.03,.03],sliders:["head/head-scale-horiz","head/head-scale-vert","head/head-fat","head/head-oval","head/head-round","head/head-square","head/head-triangular","head/head-invertedtriangular","chin/chin-height","chin/chin-jaw-drop","chin/chin-bones","nose/nose-scale-horiz","nose/nose-scale-vert","nose/nose-nostrils-width","mouth/mouth-scale-horiz","mouth/mouth-scale-vert","mouth/mouth-upperlip-volume","mouth/mouth-lowerlip-volume","mouth/mouth-trans:down|up","eyes/eye-scale","eyes/eye-trans","eyes/eye-height2","forehead/forehead-scale-vert","eyebrows/eyebrows-trans:down|up"],uni:[0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],k:{f:{F0:[2.1761,2.5423,1.764,1.9464,1.2592,.7303,.4551,.148,.5449,.6449,.5953,.5226,.7626,.6702,.7684,.083,.1326,.2179,.5445,.2621,.7552,.2616,1.8512,1.9447,1.0247],J:[[-.0382,-.4067,-.036,-.0411,-.0398,-.0327,-.022,-.0298,.022,-.0186,-.021,-.022,-.1297,-.1238,.0153,-.0143,-.0309,-.047,-.0787,-.0494,-.1019,-.033,-.0227,-.0215,-.1791],[.0244,.4332,.0262,.0262,.0309,.0268,.0033,.0187,-.0033,.018,.0221,.0227,.1348,.1253,.0109,.0157,.0284,.0451,.0995,.0484,.1053,.0389,.003,.0055,.1832],[.0908,.0042,.1498,.1615,.0841,.0316,-.0014,-.0096,.0014,.0179,.0151,.0137,-.0091,-.0199,-4e-4,-2e-4,-.0053,-.0047,.0161,.0126,-.0107,.0048,.0066,.0861,.0035],[.2,-.0204,.0727,.1087,.0091,-.0086,-.0134,-.0066,.0134,-.0104,-.0183,-.0137,.0031,.0115,-.037,-.0041,-.0021,-.0076,-.0262,-.0154,.0256,-.0023,.0418,.1264,-.0122],[.1933,-.0498,.0862,.127,.0118,-.0098,-.0244,-.0109,.0244,-.0216,-.0314,-.0269,-.0275,-.0321,-.0311,-.0028,-.0077,-.0119,-.0147,3e-4,.0041,-3e-4,.0257,.1268,-.0273],[.0626,.0648,.1347,.1301,.0891,.0344,.0017,-.0052,-.0017,.0311,.0312,.0255,.0032,-.0097,-.0025,3e-4,-.0195,-.0221,.0391,.0209,.0236,.0101,.0373,.078,.0242],[.1271,.0274,.2001,.2225,.1082,.0414,.0026,-.006,-.0026,.031,.0251,.0205,-.0061,-.021,-.0148,-.0054,5e-4,-.0034,.0177,.0196,-4e-4,.0098,.0328,.1401,.0134],[.0115,.0072,-.0795,-.0683,-.0501,-.013,6e-4,.0038,-6e-4,-.0203,-.0248,-.022,-.0028,-.0015,-.0981,-.0012,.0191,.015,-.0104,.0062,-7e-4,-.0045,.0095,-.0157,.0034],[3e-4,.2129,.0175,.0044,.0669,.0604,5e-4,-.0037,-5e-4,.0241,.0291,.0287,.0066,-.0028,.0159,7e-4,.0142,.0157,.1887,.0028,-8e-4,.0013,.0097,-.0084,.0093],[.0056,.0171,.0116,.0093,.0171,.0121,.0035,-.0011,-.0035,.0083,.0103,.0086,.0032,.0022,.0028,2e-4,-.0018,-.0016,.0116,.0029,.001,.0015,.0079,.0042,.0061],[.0245,.0105,.0593,.0556,.0435,.0185,2e-4,.0021,-2e-4,.0063,.0063,.0056,.0019,-3e-4,-.0032,-0,-.0022,-.0029,.0113,.0021,-.0019,.001,.0091,.0253,.004],[-7e-4,-.024,.0063,.0071,.008,.0078,0,6e-4,-0,.0102,.0087,.0072,-.011,-.0112,.0014,-3e-4,.0033,.0037,-.0043,.0011,-.0135,-.0031,7e-4,.0034,-.0099],[.0162,.0494,.0145,.0162,-.0083,-.0173,.0067,-7e-4,-.0067,.0118,.0139,.0156,.044,.0544,.0166,.0027,.0062,.0082,.0025,-.058,.0526,.0027,.0154,.023,-.014],[-.0041,-.0185,.0027,.002,.0034,.0031,-.005,1e-4,.005,.0035,.0032,.0035,-.0089,-.0075,-.0023,.0031,.002,.0057,-.0011,-.0047,-.0094,-.0023,-.0051,-.0024,-.0137],[-.021,-.0033,-.0147,-.0176,-.0117,-.0058,8e-4,6e-4,-8e-4,.0185,.0212,.0209,.006,.0078,.1247,-.0047,-.0038,-.0085,.0066,-.0114,.0041,-6e-4,-.0017,-.0039,-.0054],[-.0111,-.0105,-.0115,-.0087,-.0077,-.0039,-.0043,-.0018,.0043,-.0044,-.0043,-.0034,-0,9e-4,.0197,.0365,.0263,.0598,-.0387,-.0294,-.0022,.0013,-.0078,-.0091,-.0294],[-6e-4,.0013,6e-4,.0012,-.0039,-.0034,-.001,.0021,.001,.0028,.0026,.0024,.0039,.005,.0046,.0111,-.0104,7e-4,-.0099,.0038,.0028,-.001,-.0012,.003,.0077],[.003,.0029,.0045,.007,.0038,.0021,-.0028,1e-4,.0028,7e-4,7e-4,.0014,-.0023,-.0015,.0079,-.0058,.0297,.0217,-.0117,-.0044,-5e-4,-0,-3e-4,.0045,-.0066],[.012,-.032,.0483,.0401,.0398,.0202,.0033,.0027,-.0033,.0282,.0308,.0329,-.0283,-.0203,.0123,-.01,-.0117,-.0203,.1236,-.0864,-.0207,-.0085,.0085,.027,-.1146],[.0336,.0301,.0148,.0194,.0075,7e-4,.0272,.0161,-.0272,-.0054,-.0067,-.004,.0124,.0114,-4e-4,-4e-4,-.002,-.0024,.0106,-5e-4,.01,.0142,.0244,.0205,.0119],[-.1902,-.224,-.1558,-.1782,-.096,-.048,-.0294,-.0061,.0294,-.0243,-.0218,-.0201,-.0687,-.0624,-.0587,-.0078,-.0122,-.0194,-.0528,-.0229,-.0601,-.0202,-.0977,-.1371,-.0916],[-.0078,-.0126,-.0147,-.0135,-.0179,-.0128,.0012,.0293,-.0012,-.0132,-.0148,-.0125,-1e-4,-5e-4,-.0016,-.001,-9e-4,-.0011,-.0035,-.0044,-.0034,-.002,-.0164,-.0134,-.0045],[.0016,-.0058,5e-4,-.0022,-.0019,-.0025,.006,.003,-.006,-.0012,-.0012,-.0014,.0024,.0056,.0031,-3e-4,-4e-4,-.0014,-.0087,-.0038,.0057,-.0019,.0083,.0022,-.0015],[-.0161,-.0016,-.026,-.0252,-.0247,-.0166,-3e-4,.0035,3e-4,-.0097,-.0109,-.0084,.0119,.0102,-.0031,-.0019,-.0036,-.0055,-.0055,-.0028,3e-4,.0368,-.0086,-.0164,.0091]]},m:{F0:[2.157,2.7296,1.7251,1.9038,1.2393,.7267,.4408,.1332,.5592,.6705,.6254,.5514,.8308,.7455,.807,.0814,.1416,.2242,.5763,.2684,.8298,.2395,1.8141,1.9327,1.0993],J:[[-.0521,-.3805,-.0229,-.0311,-.0314,-.0294,-.0126,-.0244,.0126,-.0202,-.018,-.0183,-.1178,-.103,.002,-.0127,-.0317,-.0441,-.0678,-.0631,-.0876,-.0271,-.0255,-.03,-.181],[.045,.3996,.0297,.0315,.0418,.0386,.0144,.0275,-.0144,.0225,.0237,.0218,.1246,.1078,.0036,.0202,.0391,.0586,.0782,.0527,.0856,.0379,.0259,.0283,.1773],[.0647,.031,.1407,.1452,.0779,.027,-8e-4,7e-4,8e-4,.016,.0124,.0141,-.0057,-.0121,.0041,-.0039,-.001,-.0041,.0355,.0027,.0026,-.0011,.0046,.0782,-.003],[.1978,-.0399,.0802,.1165,.0307,.0055,.0109,.0126,-.0109,-.03,-.0352,-.0311,-.0159,-.0103,-.0145,-8e-4,-2e-4,-.001,-.0166,-.0149,.0085,-.0041,.0986,.1168,-.0308],[.1895,-.0789,.1068,.1446,.0364,.0028,-.0037,.0115,.0037,-.0304,-.0368,-.0305,-.0207,-.016,-.0097,.0049,-.0076,-.0043,-.0115,-.0297,-.0127,-.0038,.0607,.1241,-.0504],[.0613,.0276,.1647,.1643,.0986,.0312,.0061,.0012,-.0061,.0036,.0072,.0065,-.0028,-.0081,.0068,8e-4,-.0046,-.0054,.0311,.0014,.0033,4e-4,.0193,.0622,-.0014],[.0974,-.0309,.2009,.2137,.1035,.0289,-.0044,-.0021,.0044,.0124,.0083,.0107,-.0144,-.0197,.0217,.0036,-.0032,-.0011,.0112,-.0119,-.0148,-.0034,.0119,.1118,-.0262],[.0221,.0077,-.0492,-.0392,-.019,-.0027,4e-4,.0018,-4e-4,-.0224,-.0214,-.0206,-.0079,-.0073,-.0651,.0089,.0111,.0169,-.0029,.0029,-.0013,.0064,.031,-.0129,-.0051],[.0254,.204,.0475,.043,.0637,.0502,.0066,-1e-4,-.0066,.0429,.0443,.0454,.0173,.0092,.0365,9e-4,.0095,.0103,.1682,1e-4,.0081,.0016,.0144,.0302,.0174],[.0019,.0226,.0044,.0041,.0091,.0072,.001,7e-4,-.001,.0078,.0077,.0076,.002,.0026,.0019,.001,.0019,.0029,.0172,-.001,.0015,1e-4,.0063,.0049,.001],[.0284,.0255,.0707,.071,.0446,.0168,.0081,3e-4,-.0081,.0072,.007,.0067,.0022,.0011,-9e-4,-4e-4,-.001,-6e-4,.0195,-.0016,.006,-.002,.0138,.0319,7e-4],[-.0102,-.018,-.0033,-.0044,-.0027,-5e-4,-.0054,-.0063,.0054,.0149,.0136,.014,-.0105,-.0109,-.0097,3e-4,.0015,.0019,-.0066,.0023,-.005,.0029,-.0082,.0046,-.0083],[.0102,.0091,.0121,.0092,.0018,-.0085,.0015,.0063,-.0015,.0059,.0088,.0111,.0303,.0409,.0042,-.009,.0039,-.0051,-.0027,-.0472,.0337,-.0015,.0056,.0124,-.0168],[-.0027,-.0013,-4e-4,8e-4,-.003,-.0016,.0017,-.003,-.0017,.005,.0044,.0055,-.0052,-.0064,-.0034,.0028,.0033,.0061,.0023,2e-4,-.0048,-.0013,-.009,.0015,-.005],[.0036,.0068,-7e-4,-.0043,.0022,.0029,-.0024,.003,.0024,.0253,.0275,.0246,.0051,.0046,.1481,-.0066,-.0062,-.0128,.0113,-.0045,.0077,9e-4,.0136,.0175,6e-4],[.0159,.0194,-0,.006,-4e-4,.0019,.0094,8e-4,-.0094,-.0053,-.0085,-.0072,3e-4,-.0026,-.0069,.0298,.0317,.0624,-.0278,-.0171,.0016,-9e-4,.0067,.0056,-.0168],[-5e-4,5e-4,-.0047,-.006,-.0025,-.0018,-.0026,-3e-4,.0026,.0026,.0023,.0018,.002,.0031,.0034,.0045,-.0039,6e-4,-.0044,-7e-4,.0029,.0031,.0036,.0032,.0013],[.012,.017,.0072,.0107,.004,.0013,.0017,-7e-4,-.0017,8e-4,5e-4,6e-4,.003,.0038,.0131,-1e-4,.0265,.0256,-.0078,-.0082,.0043,.0015,.0057,.0058,-.0052],[-.0092,-.0265,.0253,.0197,.0203,.0098,-.0021,-.0059,.0021,.0147,.0193,.0209,-.0279,-.0227,.0234,-.0074,9e-4,-.0064,.1163,-.0867,-.0217,-.0015,-.0113,.0038,-.1147],[.0187,.024,.011,.015,.0028,-.0014,.0257,.01,-.0257,4e-4,-9e-4,-1e-4,.0123,.0105,.0074,-.0023,-8e-4,-.003,.0077,-.0014,.0083,.008,.0234,.013,.0109],[-.2004,-.2636,-.1684,-.1925,-.1045,-.0512,-.03,-.0094,.03,-.0359,-.034,-.0325,-.0844,-.0779,-.0882,-.0062,-.0103,-.0173,-.0648,-.0234,-.0737,-.0221,-.1087,-.1496,-.1078],[-.0027,.0017,-.0026,4e-4,-.0104,-.0095,.0095,.021,-.0095,-.0085,-.0083,-.0058,.0113,.0116,-.0099,.0013,-5e-4,.0016,-.0035,-.0056,-.0021,.0042,-.0068,-.0059,.0058],[-.0215,-.0165,-.0079,-.0119,-.0017,-7e-4,-.0032,-.003,.0032,.0034,.0054,.0039,-.0037,-.0029,-.013,.0015,4e-4,.0011,-.0117,.0014,-.0037,7e-4,-.0133,-.0135,-.0023],[-.0011,.0146,-.0139,-.0104,-.0149,-.0117,.0037,.0027,-.0037,-.0043,-.0071,-.0051,.0158,.0141,-.0107,-.0013,7e-4,-6e-4,-.0068,.0045,.0017,.0295,-.0046,.0027,.0203]]}}},LS=.6,Kf=.8;function PS(i,e="f",{strength:t=1,tau:n=LS,sig:s=Kf}={}){const r=In.k[e]||In.k.f,a=In.sliders.length,o=In.feats.length,c=In.feats.map((S,C)=>1/(In.sig[C]*s*r.F0[C])),l=In.feats.map((S,C)=>(i[S]==null?0:i[S]-r.F0[C])*c[C]),d=r.J.map(S=>S.map((C,E)=>C*c[E])),h=Array.from({length:a},(S,C)=>Array.from({length:a},(E,v)=>{let A=0;for(let k=0;k<o;k++)A+=d[C][k]*d[v][k];return A+(C===v?1/(n*n):0)})),f=d.map(S=>S.reduce((C,E,v)=>C+E*l[v],0));let p=Array(a).fill(1),g=1;for(let S=0;S<40;S++){const C=h.map(E=>E.reduce((v,A,k)=>v+A*p[k],0));g=Math.hypot(...C),p=C.map(E=>E/g)}const M=In.uni.map(S=>S?0:-1);let m=Array(a).fill(0),_=m.slice(),b=1;for(let S=0;S<600;S++){const C=h.map((A,k)=>A.reduce((U,H,V)=>U+H*_[V],0)-f[k]),E=_.map((A,k)=>Math.max(M[k],Math.min(1,A-C[k]/g))),v=(1+Math.sqrt(1+4*b*b))/2;_=E.map((A,k)=>A+(b-1)/v*(A-m[k])),m=E,b=v}const L={};return In.sliders.forEach((S,C)=>{const E=Math.round(m[C]*t*100)/100;Math.abs(E)>=.03&&(L[S]=Math.max(M[C],Math.min(1,E)))}),L}const Yf=i=>Object.fromEntries(In.feats.map((e,t)=>[e,i==null?void 0:i[t]])),Sh=i=>Array.isArray(i==null?void 0:i.fp)&&i.fp.length===In.feats.length?PS(Yf(i.fp),i.k==="m"?"m":"f",{strength:i.fs??1}):null,bh={faceW:["cara mais larga","cara mais estreita"],faceH:["cara mais comprida","cara mais curta"],jawW:["maxilar mais largo","maxilar mais estreito"],chinW:["queixo mais largo","queixo mais fino"],chinH:["queixo mais alto","queixo mais curto"],eyeW:["olhos maiores","olhos mais pequenos"],eyeOpen:["olhos mais abertos","olhos mais fechados"],eyeIn:["olhos mais afastados","olhos mais juntos"],noseW:["nariz mais largo","nariz mais estreito"],noseL:["nariz mais comprido","nariz mais curto"],mouthW:["boca mais larga","boca mais pequena"],lipsH:["lábios mais grossos","lábios mais finos"],forehead:["testa mais alta","testa mais baixa"]};function Jf(i,e="f"){const t=In.k[e]||In.k.f,n=Yf(i);return In.feats.map((s,r)=>({f:s,z:(n[s]-t.F0[r])/(In.sig[r]*Kf*t.F0[r])})).filter(s=>bh[s.f]&&Math.abs(s.z)>=1.2).sort((s,r)=>Math.abs(r.z)-Math.abs(s.z)).slice(0,5).map(s=>bh[s.f][s.z>0?0:1])}const Eh="0.4.1633559619",IS=()=>{try{return localStorage.getItem("facemesh-base")||`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${Eh}/`}catch{return`https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@${Eh}/`}};let Hs=null;function NS(){if(Hs)return Hs;const i=IS();return Hs=new Promise((e,t)=>{const n=()=>{try{const r=new window.FaceMesh({locateFile:a=>i+a});r.setOptions({maxNumFaces:1,refineLandmarks:!0,minDetectionConfidence:.4,minTrackingConfidence:.4}),r.initialize().then(()=>e(r),t)}catch(r){t(r)}};if(window.FaceMesh)return n();const s=document.createElement("script");s.src=i+"face_mesh.js",s.crossOrigin="anonymous",s.onload=n,s.onerror=()=>t(new Error("Não foi possível carregar o MediaPipe (sem rede?).")),document.head.appendChild(s)}),Hs.catch(()=>{Hs=null}),Hs}const DS=i=>new Promise((e,t)=>{const n=URL.createObjectURL(i),s=new Image;s.onload=()=>e(s),s.onerror=()=>{URL.revokeObjectURL(n),t(new Error("Esta imagem não abre. Usa um JPG ou PNG."))},s.src=n});async function FS(i,e="f"){const t=await DS(i),n=Math.min(1,1280/Math.max(t.naturalWidth,t.naturalHeight)),s=document.createElement("canvas");s.width=Math.round(t.naturalWidth*n),s.height=Math.round(t.naturalHeight*n),s.getContext("2d").drawImage(t,0,0,s.width,s.height),URL.revokeObjectURL(t.src);const r=await NS(),a=await new Promise(d=>{r.reset(),r.onResults(h=>{var f,p;return d(((p=(f=h.multiFaceLandmarks)==null?void 0:f[0])==null?void 0:p.map(g=>[g.x,g.y,g.z]))||null)}),r.send({image:s})});if(!a)return{canvas:s,error:"Não encontrei uma cara nesta foto. Usa uma foto de frente, com a cara inteira à vista e boa luz."};const o=CS(a,s.width,s.height),c=[];(o.yaw<.78||o.yaw>1.28)&&c.push("A cara está um pouco de lado: com uma foto de frente fica mais fiel."),Math.abs(o.roll)>20&&c.push("A cabeça está inclinada; foi endireitada para medir."),o.D<40&&c.push("A cara é pequena na foto: uma foto mais perto dá mais detalhe.");const l=In.feats.map(d=>Math.round(o.F[d]*1e4)/1e4);return{canvas:s,lm:a,fp:l,words:Jf(l,e),warn:c}}const US=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109,33,133,159,145,362,263,386,374,168,1,2,98,327,129,358,61,291,0,13,14,17],OS=[["","Manequim (rápido)"],["f","Mulher"],["m","Homem"]],kS=[["long01","Comprido"],["culturalibre_hair_01","Comprido liso"],["ponytail01","Rabo-de-cavalo"],["rehmanpolanski_hair_bun_brown","Carrapito"],["braid01","Trança"],["elvs_double_mh_braid","Duas tranças"],["bob01","Bob"],["toigo_blunt_bob_with_bangs","Bob com franja"],["short03","Curto (pixie)"],["short02","Curto"],["culturalibre_hair_05","Curto despenteado"],["culturalibre_hair_02","Curto puxado para trás"],["afro01","Afro"],["none","Sem cabelo"]],BS=[["#2a1d15","Castanho escuro"],["#5b3a22","Castanho"],["#0f0c0b","Preto"],["#9c7446","Loiro escuro"],["#d6b47a","Loiro"],["#8a3a1c","Ruivo"],["#8f8b86","Grisalho"],["#e6e1d8","Branco"]],zS=[["clara","Clara"],["media","Média"],["morena","Morena"],["escura","Escura"],["asiatica","Asiática"]],$S=[["casual","Casual"],["elegante","Elegante"],["desporto","Desporto"],["vestido","Vestido (mulher)"]],Th={f:{casual:"female_casualsuit01",elegante:"female_elegantsuit01",desporto:"female_sportsuit01",vestido:"toigo_halter_dress_midi"},m:{casual:"male_casualsuit02",elegante:"male_elegantsuit01",desporto:"male_casualsuit04",vestido:"male_casualsuit02"}},wh={clara:["caucasian",""],media:["caucasian","#e3b993"],morena:["caucasian","#b98660"],escura:["african",""],asiatica:["asian",""]},HS={caucasian:{caucasian:1,african:0,asian:0},african:{caucasian:0,african:1,asian:0},asian:{caucasian:0,african:0,asian:1}},GS=i=>i!=null&&i.k?[i.k,i.age||30,i.skin||"clara",i.hair||"",i.hc||"",i.out||"casual",Array.isArray(i.fp)?`${i.fp.join(",")}@${i.fs??1}`:""].join("|"):"",Rl=i=>({k:i,age:30,skin:"clara",hair:i==="f"?"long01":"short02",hc:"#2a1d15",out:"casual"});function VS(i){const e=Math.max(1,Math.min(90,+i.age||30)),t=e<30?"young":e<55?"middleage":"old",[n,s]=wh[i.skin]||wh.clara,r=i.k==="f"?"female":"male";return{name:"pessoa",gender:i.k==="f"?0:1,...HS[n],skin:`${t}_${n}_${r}`,...s?{skinTint:s}:{},hair:i.hair||(i.k==="f"?"long01":"short02"),hairTint:i.hc||"#2a1d15",hairColor:i.hc||"#2a1d15",outfit:(Th[i.k]||Th.f)[i.out||"casual"],shoes:"shoes01",eyes:"brown",detail:"medium",facialHair:"none",makeup:0,faceShapes:!1,speechShapes:!1,animations:!1,restPose:"A",...Sh(i)?{modifiers:Sh(i)}:{}}}const WS="portal-pessoas3d",Zf=()=>new Promise(i=>{try{const e=indexedDB.open(WS,1);e.onupgradeneeded=()=>e.result.createObjectStore("glb"),e.onsuccess=()=>i(e.result),e.onerror=()=>i(null)}catch{i(null)}});async function qS(i){const e=await Zf();return e?new Promise(t=>{try{const n=e.transaction("glb").objectStore("glb").get(i);n.onsuccess=()=>t(n.result||null),n.onerror=()=>t(null)}catch{t(null)}}):null}async function XS(i,e){const t=await Zf();if(t)try{t.transaction("glb","readwrite").objectStore("glb").put(e,i)}catch{}}const KS="ara3d-0.30",Ar=new Map,YS=()=>{try{return localStorage.getItem("ara3d-assets")||void 0}catch{return}};async function JS(i){const e=await new KM().parseAsync(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength),""),t=new ui().setFromObject(e.scene);return{scene:e.scene,height:t.max.y-t.min.y}}function Gb(i,e){const t=`${KS}|${GS(i)}`;return Ar.has(t)||(Ar.set(t,(async()=>{var o;const n=await qS(t);if(n)try{return await JS(n)}catch{}const{createCharacter:s}=await Ws(async()=>{const{createCharacter:c}=await import("./index-C_UcQjsZ.js");return{createCharacter:c}},__vite__mapDeps([0,1,2,3,4,5,6,7])),r=await s(VS(i),{animations:"none",detail:"medium",assetsUrl:YS(),onProgress:e});(o=r.glb)!=null&&o.length&&XS(t,r.glb);const a=new ui().setFromObject(r.scene);return{scene:r.scene,height:r.height||a.max.y-a.min.y}})()),Ar.get(t).catch(()=>Ar.delete(t))),Ar.get(t).then(({scene:n,height:s})=>{const r=Vf(n);return r.traverse(a=>{a.isMesh&&(a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1)}),{scene:r,height:s}})}const oo=i=>i*Math.PI/180,ta=(i,e,t)=>Math.max(e,Math.min(t,i)),nr=1.6,jf=269,Qf=.3,ZS=new Set(["parede","porta","janela","vao","armario","estante"]),jS=[["aputure storm 700x",168e3,35],["aputure storm 400x",45800,35],["aputure storm 80c",17500,35],["aputure ls 600d pro",76500,55],["aputure ls 600d",76500,55],["aputure ls 600x pro",50500,55],["aputure ls 300x",15300,55],["nanlite forza 150b",21e3,55],["nanlite forza 150",25400,55],["arri skypanel s60-c",11100,105],["arri 650 plus fresnel",10750,54],["arri 300 plus fresnel",4500,55],["arri 150 fresnel",1500,44]],QS=i=>String(i||"").toLowerCase().replace(/\s+/g," ").trim();function eb(i){if(!i)return null;const e=` ${QS(`${i.brand||""} ${i.name||""}`)} `;return jS.find(([t])=>e.includes(` ${t} `))||null}const tb={"COB / LED pontual":{day:110,bicolor:75,rgb:65,tungsten:75},Fresnel:{tungsten:17,day:50,bicolor:45,rgb:45},HMI:50,"Painel LED":25,Softlight:10,"Tubo LED":10,Prático:6,Tungsténio:20},nb={"COB / LED pontual":55,Fresnel:45,HMI:50,Tungsténio:60},ib=i=>{const e=tb[i.type];return e==null?30:typeof e=="number"?e:e[i.color]||e.day};function Ac(i,e=(i==null?void 0:i.specs)||{}){if(+e.lux1m>0)return{cd:+e.lux1m,beam:+e.beam||50,from:"ficha"};const t=eb(i);if(t)return{cd:t[1],beam:t[2],from:"ficha"};const n=+e.beam||50,s=nb[e.type],r=s?ta(Math.pow(s/n,1.1),.3,8):1;return{cd:(+e.watts||150)*ib(e)*r,beam:n,from:"estimado"}}const sb=i=>i>=300?0:i>=170?.4:Math.log(.5)/Math.log(Math.cos(oo(Math.min(i,169)/2))),rb={"Full CTO":.63,"3/4 CTO":.7,"1/2 CTO":.8,"1/4 CTO":.89,"1/8 CTO":.94,"Full CTB":.36,"1/2 CTB":.6,"1/4 CTB":.8,"1/8 CTB":.9,"Plus Green":.9,"Minus Green":.85},ab={"COB / LED pontual":.03,Fresnel:.03,HMI:.05,Tungsténio:.03,"Painel LED":.2,Softlight:.5,Prático:.01};function ob(i,{info:e,G:t}){var c;const n=[],s=[],r=[];for(const l of i){const d=oo(l.rot||0),h=Math.cos(d),f=Math.sin(d);if(!l.off){if(l.kind==="light"){const p=e(l),g=p.s||{},M=Ac(p.g,g),m=is(p.mod),_=is(p.acc),b=M.cd*Math.min(1,Math.pow(M.beam/55,1.1)),L=Ph(p.g);let S=L&&!m?Pp(L,M,Nl(l,L,M.beam)):M.cd,C=g.type==="Tubo LED"?(+g.length_m||1.2)*.04:ab[g.type]||.05,E=g.type==="Tubo LED"?{w:+g.length_m||1.2,h:.04}:g.type==="Painel LED"?{w:.65,h:.3}:g.type==="Softlight"?{w:1.2,h:.4}:{w:.18,h:.18,circ:!0};m&&(m.kind==="fresnel"?S=M.cd*2**Ip(m,Nl(l,m,25)):S=(m.diffusing?b:M.cd)*2**m.stops,m.diffusing?(C=m.round?Math.PI*(m.w/2)**2:m.w*m.h,E={w:m.w,h:m.h,circ:m.round,sphere:m.kind==="lantern"}):(C=Math.max(.02,Math.PI*(m.w/2)**2),E={w:m.w,h:m.w,circ:!0})),_&&(S*=2**_.stops);const v=l.diff&&Ys(l.diff);v&&(S*=v.T,v.d>=.5&&C<.25&&(C=.25,E={w:.5,h:.5})),S*=(rb[l.gel]??1)*p.level;const A=oo(+l.tilt||0),k=Math.cos(A);n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:l.height==null||l.height===""?2.2:+l.height,d:[h*k,f*k,Math.sin(A)],I:S,n:sb(p.beam),tube:g.type==="Tubo LED"&&!m,axis:[-f,h,0],area:C,cap:C>=.15,from:L!=null&&L.cdS&&!m?"ficha":M.from,shape:E,cct:p.k||5600,rgb:g.color==="rgb"&&l.rgb?l.rgb:null,mod:(m==null?void 0:m.kind)||null,acc:(_==null?void 0:_.kind)||null,beam:p.beam})}if(l.kind==="natural"){const p=ta(l.intensity==null||l.intensity===""?100:+l.intensity,0,100)/100;if(l.type==="sol"){const g=oo(l.elev==null||l.elev===""?35:+l.elev);n.push({id:l.id,kind:"sun",indoor:!!l.indoor,E:(+l.lux>0?+l.lux:1e5)*p,r:[h*Math.cos(g),f*Math.cos(g),-Math.sin(g)],cct:+l.cct||5600})}else l.type==="janela"?n.push({id:l.id,kind:"light",x:l.x,y:l.y,z:1.5,d:[h,f,0],I:4e3*p*1.96,n:1,area:1.96,cap:!0,from:"estimado",shape:{w:1.4,h:1.4},cct:+l.cct||6e3,window:!0}):n.push({id:l.id,kind:"sky",x:l.x,y:l.y,E:1e4*p,cct:+l.cct||7e3})}if(l.kind==="mod"){const p=t(l.gear_id),g=is(p)||{kind:"frame",w:1.2,h:1.2},M=g.w,m=g.h,_=l.fabric??((c=p==null?void 0:p.specs)==null?void 0:c.fabric)??"",b=S=>s.push({id:l.id,type:"seg",x:l.x,y:l.y,ux:-f,uy:h,half:M/2,z0:Math.max(.2,nr-m/2),z1:nr+m/2,t:S}),L=(S,C)=>r.push({id:l.id,kind:S,x:l.x,y:l.y,z:nr,nrm:[h,f,0],A:M*m,w:M,h:m,...C});if(g.kind==="bounce"||/ultrabounce/i.test(_)){const S=Ru[_]||Ru.Branco;b(.05),L("bounce",{rho:S[0],tint:S[1]||null})}else if(g.kind==="flag"||/negativo|duvetyne/i.test(_))b(.02);else{const S=Ys(_||(g.kind==="net"?"Single Net":""));if(!S)continue;b(S.T*(1-S.d)+1e-4),S.d>0&&L("frame",{T:S.T*S.d})}}l.kind==="set"&&ZS.has(l.piece)&&s.push({id:l.id,type:"rect",piece:l.piece,x:l.x,y:l.y,c:h,s:f,hw:(+l.w||1)/2,hh:(+l.h||.2)/2,zTop:l.piece==="janela"&&l.ht==null?2.6:ki(l)[1],z:ki(l),t:l.piece==="janela"?.85:l.piece==="vao"?1:0})}}const a=[];for(const l of s.filter(d=>d.piece==="janela"||d.piece==="vao")){const d=s.find(f=>f.piece==="parede"&&Math.abs(f.c*l.s-f.s*l.c)<.17&&Math.abs(-(l.x-f.x)*f.s+(l.y-f.y)*f.c)<Math.max(.3,f.hh+l.hh)&&Math.abs((l.x-f.x)*f.c+(l.y-f.y)*f.s)<f.hw+.05),h={x:l.x,y:l.y,c:l.c,s:l.s,half:l.hw,z0:l.z[0],z1:l.z[1],t:l.t};a.push(h),d&&((d.holes||(d.holes=[])).push({u:(l.x-d.x)*d.c+(l.y-d.y)*d.s,half:l.hw,z0:l.z[0],z1:l.z[1],t:l.t}),l.merged=!0)}const o={src:n,occ:s.filter(l=>!l.merged),bounces:r,openings:a};for(const l of r){const d=[1,-1].map(h=>ep(o,l,null,{skip:l.id,surface:[l.nrm[0]*h,l.nrm[1]*h,0]}).E);l.E=d,l.L=l.kind==="bounce"?[l.rho*d[0]/Math.PI,l.rho*d[1]/Math.PI]:[l.T*d[1]/Math.PI,l.T*d[0]/Math.PI]}return o}function lb(i,e,t,n,s,r,a){const o=(_,b)=>{const L=_-i.x,S=b-i.y;return[L*i.c+S*i.s,-L*i.s+S*i.c]},[c,l]=o(e,t),[d,h]=o(s,r),f=d-c,p=h-l;let g=0,M=1;for(const[_,b]of[[-f,c+i.hw],[f,i.hw-c],[-p,l+i.hh],[p,i.hh-l]]){if(_===0){if(b<0)return-1;continue}const L=b/_;if(_<0){if(L>M)return-1;L>g&&(g=L)}else{if(L<g)return-1;L<M&&(M=L)}}const m=(g+M)/2;return n+(a-n)*m>=i.zTop?-1:(i._u=c+f*m,i._z=n+(a-n)*m,m)}function cb(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=i.c,d=i.s,h=o*d-c*l;if(Math.abs(h)<1e-9)return!1;const f=i.x-e,p=i.y-t,g=(f*d-p*l)/h,M=(f*c-p*o)/h;if(g<=0||g>=1||Math.abs(M)>i.half)return!1;const m=n+(a-n)*g;return m>=i.z0&&m<=i.z1}function ub(i,e,t,n,s,r,a){const o=s-e,c=r-t,l=o*i.uy-c*i.ux;if(Math.abs(l)<1e-9)return-1;const d=i.x-e,h=i.y-t,f=(d*i.uy-h*i.ux)/l,p=(d*c-h*o)/l;if(f<=0||f>=1||Math.abs(p)>i.half)return-1;const g=n+(a-n)*f;return g>=i.z0&&g<=i.z1?f:-1}function lo(i,e,t,n,s,r,a,o){var d;const c=Math.hypot(s-e,r-t,a-n)||1;let l=1;for(const h of i.occ){if(h.id===o)continue;const f=h.type==="rect"?lb(h,e,t,n,s,r,a):ub(h,e,t,n,s,r,a);if(f>0&&f*c>.2){const p=(d=h.holes)==null?void 0:d.find(g=>Math.abs(h._u-g.u)<=g.half&&h._z>=g.z0&&h._z<=g.z1);if(l*=p?p.t:h.t,l<.005)return 0}}return l}function ep(i,e,t,{skip:n,surface:s}={}){const r=[];let a=0;const o=(c,l,d)=>{if(!(l>0))return;let h=1;if(s){if(h=d[0]*s[0]+d[1]*s[1]+d[2]*s[2],h<=0)return}else t&&(h=(1+d[0]*t[0]+d[1]*t[1]+d[2]*t[2])/2);const f=l*h;f<1e-6||(a+=f,r.push({id:c,E:f}))};for(const c of i.src){if(c.id===n)continue;if(c.kind==="sun"){const _=[-c.r[0],-c.r[1],-c.r[2]];let b=lo(i,e.x,e.y,e.z,e.x+_[0]*60,e.y+_[1]*60,e.z+_[2]*60,n);b&&c.indoor&&!(i.openings||[]).some(L=>cb(L,e.x,e.y,e.z,e.x+_[0]*60,e.y+_[1]*60,e.z+_[2]*60))&&(b=0),o(c.id,c.E*b,_);continue}if(c.kind==="sky"){const _=c.x-e.x,b=c.y-e.y,L=1.2,S=Math.hypot(_,b,L)||1,C=lo(i,e.x,e.y,e.z,c.x,c.y,e.z,n);o(c.id,c.E*Math.max(.15,C),[_/S,b/S,L/S]);continue}const l=e.x-c.x,d=e.y-c.y,h=e.z-c.z,f=Math.hypot(l,d,h)||1e-6,p=[l/f,d/f,h/f];let g;if(c.tube){const _=p[0]*c.axis[0]+p[1]*c.axis[1];g=c.I*Math.sqrt(Math.max(0,1-_*_))}else if(c.n===0)g=c.I;else{const _=p[0]*c.d[0]+p[1]*c.d[1]+p[2]*c.d[2];g=_>0?c.I*Math.pow(_,c.n):0}if(!(g>0))continue;let M=g/Math.max(f,Qf)**2;if(c.cap&&(M=Math.min(M,.9*Math.PI*(c.I/c.area))),M<1e-4)continue;const m=lo(i,c.x,c.y,c.z,e.x,e.y,e.z,n);m&&o(c.id,M*m,[-p[0],-p[1],-p[2]])}return{E:a,parts:r}}function tp(i,e,t=null){const n=ep(i,e,t);for(const s of i.bounces){const r=e.x-s.x,a=e.y-s.y,o=e.z-s.z,c=Math.hypot(r,a,o)||1e-6,l=(r*s.nrm[0]+a*s.nrm[1])/c,d=l>=0?0:1,h=s.L[d],f=Math.abs(l);if(!(h>0)||f<.001)continue;let p=Math.min(h*s.A*f/Math.max(c,Qf)**2,.9*Math.PI*h);const g=lo(i,s.x,s.y,s.z,e.x,e.y,e.z,s.id);if(p*=g,!(p>1e-4))continue;const M=[-r/c,-a/c,-o/c],m=t?p*(1+M[0]*t[0]+M[1]*t[1]+M[2]*t[2])/2:p;m>1e-6&&(n.E+=m,n.parts.push({id:s.id,E:m}))}return n.parts.sort((s,r)=>r.E-s.E),n}function np(i,e,t=1.5){if(!e)return null;const n=e.x-i.x,s=e.y-i.y,r=t-i.z,a=Math.hypot(n,s,r);return a>.001?[n/a,s/a,r/a]:null}const db={iso:800,fps:25,shutter:180,nd:0,t:2.8},Cl=[1,1.1,1.3,1.4,1.6,1.8,2,2.2,2.5,2.8,3.2,3.5,4,4.5,5,5.6,6.3,7.1,8,9,10,11,13,14,16,18,20,22],ip=i=>ta(+i.shutter||180,1,360)/360/(+i.fps||25),es=(i,e)=>jf*i*i/((+e.iso||800)*ip(e))*2**(+e.nd||0),hb=(i,e)=>Math.sqrt(Math.max(0,i)/2**(+e.nd||0)*(+e.iso||800)*ip(e)/jf),Ah=[.5,.7,1,1.4,2,2.8,4,5.6,8,11,16,22,32,45,64],sp=i=>i===1?"⅓":i===2?"⅔":"";function Gs(i){if(!(i>0))return"—";const e=Math.round(2*Math.log2(i)*3),t=Math.floor(e/3),n=t+2;return n<0?"abaixo de T0.5":n>=Ah.length?"acima de T64":`T${Ah[n]}${e-t*3?" "+sp(e-t*3):""}`}function Ui(i){const e=Math.round(i*3);if(!e)return"0";const t=Math.abs(e),n=Math.floor(t/3);return`${e>0?"+":"−"}${n||""}${sp(t%3)}`}const Sn=i=>(i>=1e5?`${Math.round(i/1e3)} mil`:i>=1e4?`${(Math.round(i/100)/10).toLocaleString("pt-PT")} mil`:i>=100?Math.round(i/10)*10:i>=10?Math.round(i):(Math.round(i*10)/10).toLocaleString("pt-PT"))+" lx";function fb(i,e,t,n){const s=i.src.find(p=>p.id===e);if(!s||s.kind!=="light")return null;const r=t.x-s.x,a=t.y-s.y,o=t.z-s.z,c=Math.hypot(r,a,o)||1,l=[r/c,a/c,o/c];let d;if(s.tube){const p=l[0]*s.axis[0]+l[1]*s.axis[1];d=s.I*Math.sqrt(Math.max(0,1-p*p))}else if(s.n===0)d=s.I;else{const p=l[0]*s.d[0]+l[1]*s.d[1]+l[2]*s.d[2];d=p>0?s.I*Math.pow(p,s.n):0}const h=d/s.area,f=.18*es(+n.t||2.8,n)/Math.PI;return{L:h,stops:h>0?Math.log2(h/f):-1/0}}const Rc=[[-4,"#5B3FD0"],[-3,"#3A55E0"],[-2,"#2D8EE8"],[-1,"#2BB9C4"],[0,"#3FC46F"],[1,"#E3D33F"],[2,"#F2993A"],[3,"#E5484D"],[4,"#F4F1E8"]],pb=Object.fromEntries(Rc.map(([i,e])=>[i,[1,3,5].map(t=>parseInt(e.slice(t,t+2),16))]));function mb(i,{x0:e,y0:t,x1:n,y1:s,cells:r=9e3,cam:a=null,camZ:o=1.5,Ereq:c}){const l=Math.max(1,(n-e)*(s-t)),d=Math.max(.08,Math.sqrt(l/r)),h=Math.max(2,Math.ceil((n-e)/d)+1),f=Math.max(2,Math.ceil((s-t)/d)+1),p=new Float32Array(h*f);for(let E=0;E<f;E++)for(let v=0;v<h;v++){const A={x:e+v*d,y:t+E*d,z:nr};p[E*h+v]=Math.log2(Math.max(.001,tp(i,A,np(A,a,o)).E)/c)}const g=ta(Math.floor(900/h),2,8),M=(h-1)*g,m=(f-1)*g,_=document.createElement("canvas");_.width=M,_.height=m;const b=_.getContext("2d"),L=b.createImageData(M,m),S=L.data,C=new Int8Array(M*m);for(let E=0;E<m;E++){const v=E/g,A=Math.min(f-2,Math.floor(v)),k=v-A;for(let U=0;U<M;U++){const H=U/g,V=Math.min(h-2,Math.floor(H)),ne=H-V,O=p[A*h+V],ae=p[A*h+V+1],G=p[(A+1)*h+V],Z=p[(A+1)*h+V+1],me=(O*(1-ne)+ae*ne)*(1-k)+(G*(1-ne)+Z*ne)*k;C[E*M+U]=me<-4.5?-9:ta(Math.round(me),-4,4)}}for(let E=0;E<m;E++)for(let v=0;v<M;v++){const A=C[E*M+v],k=(E*M+v)*4;if(A===-9)continue;const U=v&&C[E*M+v-1]!==A||E&&C[(E-1)*M+v]!==A,[H,V,ne]=pb[A],O=U?.55:1;S[k]=H*O,S[k+1]=V*O,S[k+2]=ne*O,S[k+3]=U?200:A===4?175:105}return b.putImageData(L,0,0),{url:_.toDataURL("image/png"),x:e,y:t,w:(h-1)*d,h:(f-1)*d}}const ja=()=>Math.random().toString(36).slice(2,10),_i=i=>i*Math.PI/180,Oi=(i,e,t)=>Math.max(e,Math.min(t,i)),Ll=i=>i.intensity==null||i.intensity===""?100:+i.intensity,ji={parede:["Parede",4,.15],porta:["Porta",.9,.1],janela:["Janela",1.2,.15],mesa:["Mesa",1.4,.8],sofa:["Sofá",2,.9],cama:["Cama",2,1.6],cadeira:["Cadeira",.5,.5],balcao:["Balcão",3,.7],armario:["Armário",1.2,.6],estante:["Estante",1,.35],tapete:["Tapete",2,1.4],movel:["Outro móvel",.8,.5],vao:["Vão aberto",1,.15],carro:["Carro",4.5,1.8],barco:["Barco",4,1.5]},Rr={"Super 35":24.89,"Full frame":36,"APS-C":23.5,"Micro 4/3":17.3,"65 mm":54.12},So=[["","Sem gelatina",0,0],["Full CTO","Full CTO",159,0],["3/4 CTO","3/4 CTO",124,0],["1/2 CTO","1/2 CTO",81,0],["1/4 CTO","1/4 CTO",42,0],["1/8 CTO","1/8 CTO",20,0],["Full CTB","Full CTB",-131,0],["1/2 CTB","1/2 CTB",-68,0],["1/4 CTB","1/4 CTB",-30,0],["1/8 CTB","1/8 CTB",-12,0],["Plus Green","Plus Green",0,0],["Minus Green","Minus Green",0,0],["ND .3","ND 0.3 (−1 stop)",0,1],["ND .6","ND 0.6 (−2 stops)",0,2],["ND .9","ND 0.9 (−3 stops)",0,3]],Vs={sol:"Sol",janela:"Luz de janela",ceu:"Céu / ambiente"},Rh=Ih,Ch=Dp,Pl=[["auto","Da luz chave"],["2700","2700K"],["3200","3200K"],["4300","4300K"],["5600","5600K"],["6500","6500K"]];function Qa(i){const e=Oi(i||5600,1e3,2e4)/100,t=e<=66?255:329.698727446*Math.pow(e-60,-.1332047592),n=e<=66?99.4708025861*Math.log(e)-161.1195681661:288.1221695283*Math.pow(e-60,-.0755148492),s=e>=66?255:e<=19?0:138.5177312231*Math.log(e-10)-305.0447927307;return`rgb(${[t,n,s].map(r=>Math.round(Oi(r,0,255))).join(",")})`}const Ks=i=>So.find(e=>e[0]===(i||""))||So[0],rp=(i,e)=>{const t=Ks(e)[2];return t?Math.round(1e6/(1e6/i+t)/50)*50:i};function gb(i,e,t,n={}){var Eu,Tu;const{characters:s=[],base:r=""}=n,a={items:[],...t.data||{}},o={sel:null,view:null,drag:null,anim:null,playing:!1,markFor:null,viewCam:null,lux:!1};try{o.layers=!!localStorage.getItem("portal-lm-layers")}catch{}let c=[],l=[],d=[],h=[];const f=u=>l.find(x=>x.id===u),p=u=>{const x=String(u??"").replace(",",".").match(/\d+(?:\.\d+)?/);if(!x)return null;let y=+x[0];return y>3&&(y/=100),y>=.5&&y<=2.5?y:null},g=u=>String(u||"").trim().toLowerCase(),M=u=>{var y,R,P;const x=u&&h.find(N=>g(N.name)===g(u));return x?p((P=(R=(y=x.info)==null?void 0:y.wardrobe)==null?void 0:R.measures)==null?void 0:P.altura):null},m=u=>+u.h>0?+u.h:M(u.name),_=u=>u.map(x=>x.kind==="person"?{...x,ph:m(x)||void 0}:x),b=u=>`${u.toLocaleString("pt-PT",{minimumFractionDigits:2,maximumFractionDigits:2})} m`;Np().then(()=>{Tt&&ln()});let L;const S=Tp({id:t.id,at:t.updated_at||null,get:()=>a,redraw:()=>gt(),root:i}),C=()=>{clearTimeout(L),L=setTimeout(()=>S.write(),500),Mp()},E=u=>c.find(x=>x.id===u),v=Cp({get:()=>a.items,set:u=>{a.items=u,a.items.some(x=>x.id===o.sel)||(o.sel=null)},after:()=>{gt(),C()},notify:u=>yn(u)});a.limit==null&&(a.limit=!0);const A=()=>{var u,x;return((x=(u=a.versions)==null?void 0:u.find(y=>y.id===a.vid))==null?void 0:x.name)||"Versão 1"},k=[["light","Luzes",Wt.bulb],["camera","Câmaras",Wt.camera],["mod","Modificadores",'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16" stroke-dasharray="2 2"/></svg>'],["stand","Tripés",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8M12 11l-7 10M12 11l7 10M12 11v10"/><circle cx="12" cy="4" r="1.5"/></svg>']],U=[["person","Pessoa",Wt.team],["natural","Luz natural",'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/></svg>'],["set","Décor",Wt.home]];i.innerHTML=`
    <div class="lm lm-full">
      <div class="lm-canvas" tabindex="0" aria-label="Mapa de luz"><svg data-svg xmlns="http://www.w3.org/2000/svg"></svg><div class="lm-3dmap" data-m3 hidden></div><div class="lm-scale"><i></i><span>1 m</span></div><div class="lm-hint" data-hint></div></div>
      <div class="lm-actions">
        ${a.shot_id||a.location_id?'<span class="lm-links" data-links></span>':""}
        <label class="lm-limit" title="Ligado: só o que está na lista de equipamento. Desligado: também o catálogo geral, e o que juntares entra sozinho na lista."><input type="checkbox" data-limit ${a.limit?"checked":""}><span class="lm-sw"></span><span data-limitlabel>${a.limit?"Só a lista de equipamento":"Lista + catálogo geral"}</span></label>
        <button type="button" class="lm-ab" data-undo title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button>
        <button type="button" class="lm-ab${o.lux?" on":""}" data-lux aria-pressed="${o.lux}" title="Lux na cara de cada pessoa, diafragma e mapa de calor"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 16a7 7 0 0 1 14 0z"/><path d="M12 9v3M4 20h16"/></svg><span class="lm-abl">Lux</span></button>
        <button type="button" class="lm-ab" data-map3d aria-pressed="false" title="Ver e mexer no mapa em 3D (subir, descer, rodar e apontar as luzes)"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg><span class="lm-abl">3D</span></button>
        <button type="button" class="lm-ab${(Eu=a.sun)!=null&&Eu.lat?" has":""}" data-sunb aria-pressed="false" title="Onde e quando: o sol no décor à hora de filmar"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><span class="lm-abl">Sol</span></button>
        <button type="button" class="lm-ab" data-fit title="Ver tudo">${Wt.fit}</button>
        <button type="button" class="lm-ab" data-png title="Exportar imagem">PNG</button>
        <button type="button" class="lm-ab primary" data-pdf>${Wt.open} PDF</button>
        ${n.onOptions?`<button type="button" class="lm-ab" data-opt title="Opções" aria-label="Opções">${Wt.dots}</button>`:""}
      </div>
      <div class="pv-tools lm-tools" role="toolbar" aria-label="Juntar ao mapa">
        ${k.map(([u,x,y])=>`<button type="button" data-tool="${u}" title="${x}" aria-haspopup="dialog">${y}<span>${x}</span></button>`).join("")}
        <hr>
        ${U.map(([u,x,y])=>`<button type="button" data-tool="${u}" title="${x}" aria-haspopup="dialog">${y}<span>${x}</span></button>`).join("")}
        <hr>
        <button type="button" data-layers-t title="Camadas: ligar e desligar luzes"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg><span>Camadas</span></button>
        <button type="button" data-drawer-t title="Legenda, consumo e material">${Wt.list}<span>Legenda</span></button>
        <hr>
        <button type="button" class="lm-versb" data-versb title="Versões deste mapa (sol, nublado…)"><b data-vname>${ge(A())}</b> ▾</button>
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
    </div>`;const H=i.querySelector("[data-svg]"),V=i.querySelector(".lm-canvas"),ne=()=>{const u=new Map,x=new Set,y=R=>R&&u.set(R,(u.get(R)||0)+1);return a.items.forEach(R=>{if(R.kind==="camera"&&R.shot_id){[R.gear_id,R.lens_id,R.stand_id].forEach(P=>{P&&!x.has(P)&&(x.add(P),y(P))});return}[R.gear_id,R.lens_id,R.mod_id,R.acc_id,R.stand_id].forEach(y)}),u},O=u=>{const x=E(u.gear_id),y=(x==null?void 0:x.specs)||{},R=y.cct?Oi(+u.cct||y.cct[1],y.cct[0],y.cct[1]):+u.cct||+u.temp||5600,P=rp(R,u.gel),N=E(u.mod_id),I=E(u.acc_id),D=is(N),q=is(I),Y=Ph(x);let ce=Fp(x?Ac(x,y).beam:+u.beam||50,D,q,u,Y);y.type==="Prático"&&!D&&(ce=360);const Q=Ks(u.gel)[3],se=Oi(Ll(u),0,100)/100/Math.pow(2,Q),te=+y.watts||0,xe=u.off?0:te*(["HMI"].includes(y.type)?1:Math.max(.08,Oi(Ll(u),0,100)/100)),ue=y.color==="rgb"&&u.rgb?u.rgb:Qa(P);return{g:x,s:y,cct:R,k:P,beam:ce,level:se,watts:te,draw:xe,color:ue,mod:N,acc:I,m:D,ma:q,F:Y}},ae=(u,x,y)=>x==="acc_id"?Op(E(u.gear_id),E(u.mod_id),y,c):kp(E(u.gear_id),y,c),G=()=>{let u=0,x=0,y=0;const R={};return a.items.forEach(P=>{var N;P.kind==="light"&&(R[P.id]="L"+ ++u),P.kind==="camera"&&(R[P.id]=P.shot_id&&((N=f(P.shot_id))==null?void 0:N.code)||P.code||"C"+ ++x),P.kind==="natural"&&(R[P.id]="N"+ ++y)}),R},Z=()=>a.items.find(u=>u.kind==="camera"&&u.id===o.viewCam)||a.items.find(u=>u.kind==="camera"&&u.id===o.sel)||a.items.find(u=>u.kind==="camera")||null,me=(u=Z())=>({...db,wb:5600,...a.expo||{},...(u==null?void 0:u.expo)||{}}),X=(u,x,y)=>{if(u){const R=a.items.find(P=>P.id===u.id)||u;R.expo={...R.expo||{},[x]:y}}else a.expo={...a.expo||{},[x]:y}};let re=null,le=null,Ce="",ze=null;const ie=u=>u.height==null||u.height===""?1.5:+u.height,Ie=u=>u.ph?Math.round(u.ph*.93*100)/100:nr,Ne=u=>u.find(x=>x.kind==="camera"&&x.id===o.viewCam)||u.find(x=>x.kind==="camera"&&x.id===o.sel)||u.find(x=>x.kind==="camera")||null,Ge=u=>ob(u,{info:O,G:E});function Le(u,x,y){const R={x:u.x,y:u.y,z:Ie(u)},P=me(y?a.items.find(q=>q.id===y.id)||y:null),N=tp(x,R,y?np(R,y,ie(y)):null),I=N.parts[0],D=N.E-((I==null?void 0:I.E)||0);return{E:N.E,parts:N.parts,N:hb(N.E,P),rel:N.E>0?Math.log2(N.E/es(+P.t,P)):-1/0,key:I,ratio:I&&D>I.E*.02?N.E/D:null}}const nt=u=>u>=-4.5?Rc.find(([x])=>x===Math.max(-4,Math.min(4,Math.round(u))))[1]:"#8A8A99",Ft=(u,x=G())=>{var R;const y=a.items.find(P=>P.id===u);return y?y.kind==="mod"?((R=E(y.gear_id))==null?void 0:R.name)||"Rebatedor":`${x[u]||""}${y.kind==="natural"?` ${Vs[y.type]||""}`:""}`.trim():"?"},Ze=u=>(u>=10?Math.round(u):Math.round(u*10)/10).toLocaleString("pt-PT");function ft(){let u=1/0,x=1/0,y=-1/0,R=-1/0;if(a.items.forEach(q=>[q,...q.path||[]].forEach(Y=>{u=Math.min(u,Y.x),x=Math.min(x,Y.y),y=Math.max(y,Y.x),R=Math.max(R,Y.y)})),!Number.isFinite(u))return null;const P=(u+y)/2,N=(x+R)/2,I=Math.min(30,(y-u)/2+3),D=Math.min(30,(R-x)/2+3);return{x0:P-I,y0:N-D,x1:P+I,y1:N+D}}const it=[[0,"Sem"],[1,"0.3"],[2,"0.6"],[3,"0.9"],[4,"1.2"],[5,"1.5"],[6,"1.8"],[7,"2.1"]];let Xe=(()=>{try{return matchMedia("(max-width: 700px)").matches}catch{return!1}})();function wt(u){const x=i.querySelector("[data-luxp]");if(x.hidden=!o.lux,!o.lux){x.innerHTML="";return}const y=me();if(u||!x.querySelector("[data-luxdyn]")){x.innerHTML=`<div class="lm-lux-h" data-luxmin role="button" tabindex="0" title="Encolher / abrir"><b>Lux na cara</b><span data-luxwho></span><button type="button" class="lm-cv-x" data-luxx aria-label="Fechar o Lux" title="Fechar">${Wt.close}</button></div>
        <div class="lm-lux-f">
          <label>ISO<input data-ex="iso" type="number" min="25" max="25600" step="1" value="${y.iso}"></label>
          <label>fps<input data-ex="fps" type="number" min="1" max="240" step="any" value="${y.fps}"></label>
          <label>Obturador<input data-ex="shutter" type="number" min="1" max="360" step="0.5" value="${y.shutter}"></label>
          <label title="ND na câmara (filtro na matte box ou interno)">ND<select data-ex="nd">${it.map(([Y,ce])=>`<option value="${Y}" ${Y===+y.nd?"selected":""}>${ce}</option>`).join("")}</select></label>
          <label title="O diafragma a que queres filmar: o mapa de calor mostra os stops acima e abaixo dele">Diafragma<select data-ex="t">${Cl.map(Y=>`<option value="${Y}" ${Y===+y.t?"selected":""}>T${Y}</option>`).join("")}</select></label>
          <label title="Balanço de brancos da câmara">Balanço<select data-ex="wb">${Pl.map(([Y,ce])=>`<option value="${Y}" ${String(Y)===String(y.wb)?"selected":""}>${ce}</option>`).join("")}</select></label>
        </div><p class="lm-lux-cam" data-luxcam></p><div data-luxdyn></div>
        <p class="lm-lux-n">Aproximado: fichas técnicas ou estimativa pelo consumo. Confirma com o fotómetro.</p>`,x.querySelectorAll("[data-ex]").forEach(Y=>{Y.addEventListener("focus",()=>v.push("exposição"),{once:!0}),Y.addEventListener(Y.tagName==="SELECT"?"change":"input",()=>{const ce=Y.dataset.ex,Q=ce==="wb"&&Y.value==="auto"?"auto":Number(Y.value);ce!=="wb"&&!(Q>0)&&ce!=="nd"||(X(Z(),ce,Q),rn(),zn(),C())})}),x.querySelector("[data-luxx]").onclick=Y=>{Y.stopPropagation(),on(!1)};const q=()=>{Xe&&Me("lux"),Xe=!Xe,wt()};x.querySelector("[data-luxmin]").onclick=q,x.querySelector("[data-luxmin]").onkeydown=Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),q())}}x.classList.toggle("min",Xe),x.querySelectorAll("[data-ex]").forEach(q=>{document.activeElement!==q&&(q.value=String(y[q.dataset.ex]??""))});const R=ee(),P=Ne(R),N=G(),I=es(+y.t,y);x.querySelector("[data-luxcam]").textContent=P?`Exposição da câmara ${N[P.id]||""} (cada câmara tem a sua)`:"Exposição de referência do mapa",x.querySelector("[data-luxwho]").textContent=Xe?`T${y.t} · ${Sn(I)}`:`a ${nr.toLocaleString("pt-PT")} m${P?`, virada para ${N[P.id]||"a câmara"}`:""}`;const D=+y.shutter/360/(+y.fps||25);x.querySelector("[data-luxdyn]").innerHTML=`<p class="lm-lux-req">Para <b>T${y.t}</b> a cara precisa de <b>${Sn(I)}</b><small>1/${Math.round(1/D)} s${+y.nd?` · ND −${y.nd} stops`:""}</small></p>
      <div class="lm-lux-b">${Rc.map(([q,Y])=>`<span title="${q?Ui(q)+" stop"+(Math.abs(q)>1?"s":""):"No diafragma"}"><i style="background:${Y}"></i><b>${q?Ui(q):"0"}</b><small>${Sn(I*2**q).replace(" lx","")}</small></span>`).join("")}</div>`}const Ht=`portal-lm-view-${t.id}`,Zt=(()=>{try{const u=JSON.parse(localStorage.getItem(Ht)||"null");return u&&[u.cx,u.cy,u.k].every(Number.isFinite)?u:null}catch{return null}})();let Et=0,jt=(Zt==null?void 0:Zt.pose)||null;function Gt(){clearTimeout(Et),Et=setTimeout(()=>{const u=o.view;if(!u)return;const{w:x,h:y}=Rn();if(x){o.map3d&&(It!=null&&It.pose)&&(jt=It.pose()||jt);try{localStorage.setItem(Ht,JSON.stringify({cx:(x/2-u.x)/u.k,cy:(y/2-u.y)/u.k,k:u.k,m3:!!o.map3d,pose:jt,vc:o.viewCam||null,hu:!!o.hideUnder}))}catch{}}},300)}function Bn(){const u=Zt,{w:x,h:y}=Rn();if(!u||!x){cs();return}o.view={k:u.k,x:x/2-u.cx*u.k,y:y/2-u.cy*u.k},o.hideUnder=!!u.hu,u.vc&&!o.viewCam&&a.items.some(R=>R.id===u.vc&&R.kind==="camera")&&(o.viewCam=u.vc),gt(),u.m3&&oa(!0)}const Nn=Intl.DateTimeFormat().resolvedOptions().timeZone||"Europe/Lisbon";let sn=null,W=null,vn="",zt="";const vt=()=>!!(a.sun&&Number.isFinite(+a.sun.lat)),Ue=()=>{const u=a.sun,x=[u.date,u.lat,u.lng,u.tz].join("|");return(sn==null?void 0:sn.key)!==x&&(sn={key:x,d:Bo(u.date,+u.lat,+u.lng,u.tz||Nn)}),sn.d},qt=()=>{const u=a.sun,x=Hp(Gp(u.date,u.time,u.tz||Nn),+u.lat,+u.lng);return{...x,lux:Wp(x.el,u.sky),cct:Vp(x.el)}},et=()=>{const u=a.items.filter(y=>y.kind==="person"||y.kind==="camera"),x=u.length?u:a.items.filter(y=>y.kind!=="set");return x.length?{x:x.reduce((y,R)=>y+R.x,0)/x.length,y:x.reduce((y,R)=>y+R.y,0)/x.length}:{x:0,y:0}},at=(u,x)=>{const y=_i(u.rot||0),R=[-Math.sin(y),Math.cos(y)],P=(x.x-u.x)*R[0]+(x.y-u.y)*R[1]>=0?1:-1;return[R[0]*P,R[1]*P]};function F(){if(!vt()||a.sun.auto===!1)return;const u=qt();let x=a.items.find(P=>P.kind==="natural"&&P.type==="sol"&&P.auto);x||(x={id:ja(),kind:"natural",type:"sol",auto:!0,notes:""},a.items.push(x));const y=qp(u.az,+a.sun.north||0),R=et();Object.assign(x,{indoor:a.sun.ie==="int",rot:Math.round(y),elev:Math.max(1,Math.round(u.el)),cct:u.cct,lux:u.lux,intensity:u.el>0?100:0,x:Math.round((R.x-Math.cos(_i(y))*6)*10)/10,y:Math.round((R.y-Math.sin(_i(y))*6)*10)/10})}function T(){const u=a.sun;if(!vt()||!_a[u.under]||o.hideUnder)return"";const x=[u.lat,u.lng,u.under,u.north,u.ox,u.oy,u.op].join("|");return x!==vn&&(vn=x,zt=`<g opacity="${u.op??.55}" transform="translate(${+u.ox||0} ${+u.oy||0}) rotate(${-(+u.north||0)})" pointer-events="none">${Xp(+u.lat,+u.lng,u.under).map(y=>`<image href="${ge(y.url)}" x="${y.x.toFixed(2)}" y="${y.y.toFixed(2)}" width="${(y.s+.02).toFixed(2)}" height="${(y.s+.02).toFixed(2)}" preserveAspectRatio="none"/>`).join("")}<circle r="0.25" fill="none" stroke="#ffd76a" stroke-width="0.06"/></g>`),zt}function J(u){if(!vt()||a.sun.ie!=="int")return"";const x=qt();if(x.el<=1)return"";const y=et(),R=+a.sun.north||0;return u.filter(P=>P.kind==="set"&&P.piece==="janela").map(P=>{const N=Du(P,at(P,y),x.az,x.el,R,...ki(P));return N?`<polygon points="${N.map(I=>I.map(D=>D.toFixed(2)).join(",")).join(" ")}" fill="#ffd76a" fill-opacity="0.22" stroke="#ffd76a" stroke-opacity="0.5" stroke-width="0.02" pointer-events="none"/>`:""}).join("")}function ye(u=132){const x=a.sun,y=Ue(),R=qt(),P=+x.north||0,N=u/2-14,I=u/2,D=(fe,Ee)=>{const Ke=_i($o(fe,P)),Rt=N*(1-Math.max(0,Ee)/90);return[I+Math.cos(Ke)*Rt,I+Math.sin(Ke)*Rt]},q=y.path.filter(fe=>fe.el>-.5),Y=q.map(fe=>D(fe.az,fe.el).map(Ee=>Ee.toFixed(1)).join(",")).join(" "),ce=q.filter(fe=>fe.m%120===0).map(fe=>{const[Ee,Ke]=D(fe.az,fe.el);return`<circle cx="${Ee}" cy="${Ke}" r="1.6" fill="#ffd76a"/><text x="${Ee}" y="${Ke-4}" font-size="8" text-anchor="middle" fill="#cfcab8">${fe.m/60}h</text>`}).join(""),Q=_i($o(0,P)),se=[[0,"N"],[90,"E"],[180,"S"],[270,"O"]].map(([fe,Ee])=>{const Ke=_i($o(fe,P));return`<text x="${I+Math.cos(Ke)*(N+8)}" y="${I+Math.sin(Ke)*(N+8)+3}" font-size="9" font-weight="${Ee==="N"?800:600}" text-anchor="middle" fill="${Ee==="N"?"#ff8a7a":"#9a978c"}">${Ee}</text>`}).join(""),te=Ne(a.items),xe=te?(()=>{const fe=_i(te.rot||0);return`<line x1="${I}" y1="${I}" x2="${I+Math.cos(fe)*N*.95}" y2="${I+Math.sin(fe)*N*.95}" stroke="#8a95ff" stroke-width="2" stroke-linecap="round"/>`})():"",ue=R.el>-.5?(()=>{const[fe,Ee]=D(R.az,R.el);return`<line x1="${I}" y1="${I}" x2="${fe}" y2="${Ee}" stroke="#ffd76a" stroke-opacity="0.5"/><circle cx="${fe}" cy="${Ee}" r="6" fill="#ffd76a" stroke="#101017" stroke-width="1.5"/>`})():"";return`<svg viewBox="0 0 ${u} ${u}" width="${u}" height="${u}" aria-hidden="true"><circle cx="${I}" cy="${I}" r="${N}" fill="rgba(16,16,23,.55)" stroke="rgba(244,241,232,.25)"/><circle cx="${I}" cy="${I}" r="${N*(1-30/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><circle cx="${I}" cy="${I}" r="${N*(1-60/90)}" fill="none" stroke="rgba(244,241,232,.08)"/><line x1="${I}" y1="${I}" x2="${I+Math.cos(Q)*N}" y2="${I+Math.sin(Q)*N}" stroke="#ff8a7a" stroke-opacity="0.45"/>${se}${Y?`<polyline points="${Y}" fill="none" stroke="#ffd76a" stroke-opacity="0.55" stroke-width="1.5" stroke-dasharray="3 2"/>`:""}${ce}${xe}${ue}</svg>`}function _e(){const u=i.querySelector("[data-sundial]");if(!u)return;const x=vt()&&!o.sunOpen&&!o.map3d;if(u.hidden=!x,!x)return;const y=qt();u.innerHTML=`${ye()}<span>${ge(a.sun.time)} · ${y.el>0?`${ko(y.az)} ${Math.round(y.el)}°`:"sol posto"}${a.sun.ie==="int"?" · interior":""}</span>`;const R=i.querySelector("[data-undertog]");R&&(R.hidden=!(vt()&&_a[a.sun.under]&&!o.map3d),R.classList.toggle("on",!o.hideUnder),R.textContent=o.hideUnder?"Mostrar o mapa por baixo":"Tirar o mapa por baixo")}const we=()=>{const u=a.sun,x=Ue(),y=qt(),R=+u.north||0,P=G(),N=[];N.push(y.el>0?`<b>☀ ${ge(u.time)}</b> — vem de ${ko(y.az)} (${Math.round(y.az)}°), ${Math.round(y.el)}° de altura · ${Sn(y.lux)} · ${y.cct}K`:`<b>${ge(u.time)}</b> — o sol está abaixo do horizonte (${Math.round(y.el)}°)`),x.polar?N.push(x.polar==="dia"?"Sol o dia todo.":"O sol não nasce neste dia."):N.push(`Nasce ${ga(x.rise)} · põe-se ${ga(x.set)} · mais alto às ${ga(x.noon)} (${Math.round(x.maxEl)}°)`),(x.goldenPm||x.goldenAm)&&N.push(`Golden hour ${[x.goldenAm,x.goldenPm].filter(Boolean).join(" e ")} · blue hour ${[x.blueAm,x.bluePm].filter(Boolean).join(" e ")}`),a.items.filter(D=>D.kind==="camera").forEach(D=>{const q=Nu(D.rot||0,R);N.push(`<span class="lm-sun-cam">${ge(P[D.id]||"Câmara")}</span> aponta para ${ko(q)}: ${ge(zp(y.az,y.el,q).txt)}`)}),u.ie==="int"&&!a.items.some(D=>D.kind==="set"&&D.piece==="janela")&&N.push("Interior sem janelas na planta: o sol não entra. Desenha as janelas (Décor → Janela).");const I=et();return u.ie==="int"&&a.items.filter(D=>D.kind==="set"&&D.piece==="janela").forEach((D,q)=>{const Y=$p(x,D,at(D,I),R),ce=!!Du(D,at(D,I),y.az,y.el,R,...ki(D));N.push(`Janela ${q+1}: ${Y?`sol direto ${Y}${ce?" · <b>agora entra</b>":""}`:"sem sol direto neste dia"}`)}),u.wx&&N.push(`Tempo previsto: ${ge(u.wx)}`),N.map(D=>`<p>${D}</p>`).join("")};async function De(){if(W)return W;const{data:u}=await Tn.from("locations").select("id, name, info").eq("project_id",e.id).order("name"),{placeAddr:x}=await Ws(async()=>{const{placeAddr:y}=await import("./studio-DAy9kgYe.js").then(R=>R.aq);return{placeAddr:y}},__vite__mapDeps([4,2,3,1,5]));return W=(u||[]).map(y=>{var R;return{id:y.id,name:y.name,geo:((R=y.info)==null?void 0:R.geo)||null,addr:x(e,y,u)}}),W}async function de(){var D;const u=await De();let x=a.location_id||null,y="",R="";const P=a.shot_id||((D=a.items.find(q=>q.kind==="camera"&&q.shot_id))==null?void 0:D.shot_id);if(P){const{data:q}=await Tn.from("shots").select("scene_id").eq("id",P).maybeSingle();if(q!=null&&q.scene_id){const{data:Y}=await Tn.from("scenes").select("location_id, time_of_day, int_ext").eq("id",q.scene_id).maybeSingle();Y&&(x||(x=Y.location_id),y=Y.time_of_day||"",R=/^INT/i.test(Y.int_ext||"")?"int":/EXT/i.test(Y.int_ext||"")?"ext":"")}}const N=u.find(q=>q.id===x)||null;let I=new Date().toISOString().slice(0,10);try{const{shootDays:q}=await Ws(async()=>{const{shootDays:se}=await import("./shootdays-CuCLxI_M.js");return{shootDays:se}},__vite__mapDeps([5,2,3])),Y=se=>String(se||"").trim().toLowerCase(),ce=(await q(e)).filter(se=>se.date&&se.date>=I),Q=N&&ce.find(se=>Y(se.place)===Y(N.name))||ce[0];Q&&(I=Q.date)}catch{}return{loc:N,date:I,tod:y,ie:R||(a.items.some(q=>q.kind==="set"&&q.piece==="janela")?"int":"ext")}}async function pe(u,x,y){const R=i.querySelector("[data-sun-st]");R&&(R.textContent="A procurar o sítio…");let P=x!=null&&x.geo?{lat:x.geo.lat,lng:x.geo.lng,label:x.geo.label}:null;if(!P){const{geocode:I}=await Ws(async()=>{const{geocode:q}=await import("./studio-DAy9kgYe.js").then(Y=>Y.ap);return{geocode:q}},__vite__mapDeps([4,2,3,1,5])),D=y||(x==null?void 0:x.addr);P=D?await I(D):null}if(!P)return R&&(R.textContent=x?`${x.name} não tem morada (ou não a encontrei). Escreve a morada ou cola um link do Google Maps.`:"Não encontrei esse sítio."),!1;Object.assign(u,{loc_id:(x==null?void 0:x.id)||null,label:(x==null?void 0:x.name)||String(P.label||y).split(",").slice(0,2).join(","),lat:Math.round(P.lat*1e6)/1e6,lng:Math.round(P.lng*1e6)/1e6});const N=await Ou(u.lat,u.lng,u.date);return u.tz=N.tz,N.sky?(u.sky=N.sky,u.wx=(zo.find(I=>I[0]===N.sky)||[])[1]+(N.cloud!=null?` (nuvens ${Math.round(N.cloud)}%)`:"")):delete u.wx,!0}function Ae(){var u;sn=null,F(),(u=i.querySelector("[data-sunb]"))==null||u.classList.toggle("has",vt()),rn(),B(),C()}function B(){const u=i.querySelector("[data-sun-info]");u&&vt()&&(u.innerHTML=we());const x=i.querySelector("[data-sun-dial]");x&&vt()&&(x.innerHTML=ye(150));const y=i.querySelector("[data-sun-tl]");y&&vt()&&(y.textContent=a.sun.time)}async function he(){const u=i.querySelector("[data-sunp]");if(u.hidden=!o.sunOpen,!o.sunOpen){u.innerHTML="";return}u.innerHTML='<p class="lm-sun-wait">A preparar…</p>';const x=await De();if(!vt()){const se=await de(),te={date:se.date,time:"12:00",north:0,under:"mapa",op:.55,ox:0,oy:0,sky:"limpo",auto:!0,ie:se.ie};u.innerHTML='<p class="lm-sun-wait">A procurar o sítio…</p>',se.loc&&await pe(te,se.loc)?(te.time=Fu(se.tod,Bo(te.date,te.lat,te.lng,te.tz)),a.sun=te,sn=null,F(),C()):o.sunDraft=te}const y=a.sun||o.sunDraft,R=vt(),P=R?Ue():null,N=R&&P.rise!=null?Math.max(0,Math.floor((P.rise-60)/15)*15):0,I=R&&P.set!=null?Math.min(1435,Math.ceil((P.set+90)/15)*15):1435;u.innerHTML=`<div class="lm-lux-h"><b>Sol · onde e quando</b><span class="small">${R?ge(y.label||""):""}</span><button type="button" class="lm-cv-x" data-sunx aria-label="Fechar" title="Fechar">${Wt.close}</button></div>
      <div class="lm-sun-g">
        <label class="lm-sun-w">Sítio<select data-sun-loc><option value="">${x.length?"— escolher décor —":"—"}</option>${x.map(se=>`<option value="${se.id}" ${se.id===y.loc_id?"selected":""}>${ge(se.name)}${se.geo||se.addr?"":" (sem morada)"}</option>`).join("")}<option value="_q" ${R&&!y.loc_id?"selected":""}>Outro sítio (morada ou link)…</option></select></label>
        <div class="lm-sun-q" data-sun-qrow ${R&&!y.loc_id?"":"hidden"}><input data-sun-q placeholder="Morada, sítio ou link do Google Maps" value="${R&&!y.loc_id?ge(y.label||""):""}"><button type="button" class="btn sm" data-sun-find>Procurar</button></div>
        <p class="small muted" data-sun-st>${R?"":"Escolhe o décor (com morada) ou escreve onde é."}</p>
      </div>
      ${R?`<div class="lm-sun-top"><div class="lm-sun-dial" data-sun-dial>${ye(150)}</div><div class="lm-sun-info" data-sun-info>${we()}</div></div>
      <div class="lm-sun-f3"><label>Dia<input type="date" data-sun-k="date" value="${ge(y.date)}"></label><label>Hora<input type="time" step="300" data-sun-k="time" value="${ge(y.time)}"></label>
        <label>Céu<select data-sun-k="sky">${zo.map(([se,te])=>`<option value="${se}" ${se===(y.sky||"limpo")?"selected":""}>${te}</option>`).join("")}</select></label></div>
      <label class="lm-sun-r">Ao longo do dia <b data-sun-tl>${ge(y.time)}</b><input type="range" data-sun-k="tmin" min="${N}" max="${I}" step="5" value="${Uu(y.time)}"></label>
      <div class="lm-sun-f3"><label>Décor<select data-sun-k="ie"><option value="ext">Exterior</option><option value="int" ${y.ie==="int"?"selected":""}>Interior</option></select></label>
        ${(()=>{const se=Ne(a.items);if(!se)return"";const te=Nu(se.rot||0,+y.north||0),xe=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSO","SO","OSO","O","ONO","NO","NNO"];return`<label class="lm-sun-w2">${ge(G()[se.id]||"Câmara")} aponta para<select data-sun-k="camdir">${xe.map((ue,fe)=>`<option value="${fe*22.5}" ${Math.round(te/22.5)%16===fe?"selected":""}>${ue}</option>`).join("")}</select></label>`})()}</div>
      <label class="lm-sun-r">Norte da planta <b data-sun-nl>${Math.round(+y.north||0)}°</b><input type="range" data-sun-k="north" min="-180" max="180" step="1" value="${Math.round(+y.north||0)}"></label>
      <div class="lm-sun-f3"><label>Por baixo<select data-sun-k="under"><option value="off">Nada</option><option value="mapa" ${y.under==="mapa"?"selected":""}>Mapa</option><option value="sat" ${y.under==="sat"?"selected":""}>Satélite</option></select></label>
        <label>Mover x (m)<input type="number" step="0.5" data-sun-k="ox" value="${+y.ox||0}"></label><label>Mover y (m)<input type="number" step="0.5" data-sun-k="oy" value="${+y.oy||0}"></label></div>
      <label class="lm-sun-r">Opacidade do mapa<input type="range" data-sun-k="op" min="0.15" max="1" step="0.05" value="${y.op??.55}"></label>
      <label class="check"><input type="checkbox" data-sun-k="auto" ${y.auto!==!1?"checked":""}> Pôr este sol no mapa (luz, Lux e 3D seguem a hora)</label>
      <p class="small muted lm-sun-hint">Roda o norte até a planta bater com o mapa por baixo (o círculo amarelo é a morada; "Mover" acerta o sítio). ${_a[y.under]?ge(_a[y.under].credit):""}</p>`:""}`,u.querySelector("[data-sunx]").onclick=()=>be(!1);const D=u.querySelector("[data-sun-dial]");D&&(D.onpointerdown=se=>{const te=D.getBoundingClientRect(),xe=te.left+te.width/2,ue=te.top+te.height/2,fe=Math.atan2(se.clientY-ue,se.clientX-xe),Ee=+a.sun.north||0;D.setPointerCapture(se.pointerId),D.classList.add("drag"),D.onpointermove=Ke=>{const Rt=Math.atan2(Ke.clientY-ue,Ke.clientX-xe);a.sun.north=Math.round(((Ee-(Rt-fe)*180/Math.PI)%360+540)%360-180);const dt=u.querySelector('[data-sun-k="north"]');dt&&(dt.value=a.sun.north),u.querySelector("[data-sun-nl]").textContent=`${a.sun.north}°`,vn="",Ae()},D.onpointerup=()=>{D.onpointermove=null,D.classList.remove("drag"),he()}});const q=u.querySelector("[data-sun-loc]"),Y=u.querySelector("[data-sun-qrow]"),ce=async(se,te)=>{const xe=a.sun?{...a.sun}:{...o.sunDraft};await pe(xe,se,te)&&(a.sun||(xe.time=Fu("",Bo(xe.date,xe.lat,xe.lng,xe.tz))),a.sun=xe,delete o.sunDraft,Ae(),he())};q.onchange=()=>{const se=q.value;Y.hidden=se!=="_q",se&&se!=="_q"?ce(x.find(te=>te.id===se)):se==="_q"&&u.querySelector("[data-sun-q]").focus()};const Q=()=>{const se=u.querySelector("[data-sun-q]").value.trim();se&&ce(null,se)};u.querySelector("[data-sun-find]").onclick=Q,u.querySelector("[data-sun-q]").onkeydown=se=>{se.key==="Enter"&&(se.preventDefault(),Q())},u.querySelectorAll("[data-sun-k]").forEach(se=>{se.addEventListener(se.type==="range"?"input":"change",async()=>{const te=se.dataset.sunK,xe=a.sun;if(xe){if(te==="tmin"){xe.time=ga(+se.value);const ue=u.querySelector('[data-sun-k="time"]');ue&&(ue.value=xe.time)}else if(te==="auto"){if(xe.auto=se.checked,!se.checked){const ue=a.items.find(fe=>fe.kind==="natural"&&fe.type==="sol"&&fe.auto);ue&&a.items.splice(a.items.indexOf(ue),1)}}else if(te==="north"||te==="op"||te==="ox"||te==="oy")xe[te]=+se.value,te==="north"&&(u.querySelector("[data-sun-nl]").textContent=`${Math.round(xe.north)}°`);else if(te==="camdir"){const ue=Ne(a.items);if(ue){xe.north=Math.round(((+se.value-(ue.rot||0)-90)%360+540)%360-180);const fe=u.querySelector('[data-sun-k="north"]');fe&&(fe.value=xe.north),u.querySelector("[data-sun-nl]").textContent=`${xe.north}°`}}else if(xe[te]=se.value,te==="time"){const ue=u.querySelector('[data-sun-k="tmin"]');ue&&(ue.value=Uu(xe.time))}if(te==="date"){const ue=await Ou(xe.lat,xe.lng,xe.date);xe.tz=ue.tz,ue.sky?(xe.sky=ue.sky,xe.wx=(zo.find(fe=>fe[0]===ue.sky)||[])[1]+(ue.cloud!=null?` (nuvens ${Math.round(ue.cloud)}%)`:"")):delete xe.wx,sn=null,Ae(),he();return}Ae()}})})}let oe=null,Re=!1;function Me(u){if(Re)return;Re=!0,u!=="pop"&&Tt&&Kt(),u!=="sun"&&o.sunOpen&&be(!1),u!=="layers"&&o.layers&&(o.layers=!1,Oe()),u!=="lux"&&o.lux&&!Xe&&(Xe=!0,wt()),u!=="vers"&&(i.querySelector("[data-versp]").hidden=!0);const x=i.querySelector("[data-drawer]");u!=="drawer"&&!x.hidden&&(x.hidden=!0,i.querySelector("[data-drawer-t]").classList.remove("on")),u!=="props"&&o.sel&&(o.sel=null,oe=null,zn(),Ri()),Re=!1}function be(u){u&&Me("sun"),o.sunOpen=u;const x=i.querySelector("[data-sunb]");x.classList.toggle("on",u),x.setAttribute("aria-pressed",String(u)),he(),_e()}const Ye=()=>Math.random().toString(36).slice(2,9);function pt(){var u;(u=a.versions)!=null&&u.length||(a.vid=a.vid||Ye(),a.versions=[{id:a.vid,name:"Versão 1"}],a.vdata={}),a.vdata||(a.vdata={})}function Se(u){if(pt(),u===a.vid||!a.vdata[u])return;a.vdata[a.vid]={items:a.items,sun:a.sun||null};const x=a.vdata[u];a.items=x.items||[],a.sun=x.sun||void 0,a.sun||delete a.sun,delete a.vdata[u],a.vid=u,o.sel=null,v.clear(),sn=null,vn="",gt(),C(),ct(),o.sunOpen&&he(),yn(`Versão: ${A()}`)}function Qe(u){pt();const x=Ye(),y=JSON.parse(JSON.stringify({items:a.items,sun:a.sun||null}));a.vdata[a.vid]={items:a.items,sun:a.sun||null},a.versions.push({id:x,name:`Versão ${a.versions.length+1}`}),a.items=y.items,a.sun=y.sun||void 0,a.sun||delete a.sun,a.vid=x,v.clear(),gt(),C(),ct()}function ct(){var R;const u=i.querySelector("[data-vname]");u&&(u.textContent=A());const x=i.querySelector("[data-versp]");if(!x||x.hidden)return;const y=(R=a.versions)!=null&&R.length?a.versions:[{id:a.vid||"",name:"Versão 1"}];x.innerHTML=`<div class="lm-lux-h"><b>Versões deste mapa</b><button type="button" class="lm-cv-x" data-versx aria-label="Fechar" title="Fechar">${Wt.close}</button></div>
      <p class="small muted">Cada versão tem as suas luzes, posições e sol (ex.: "Sol" e "Nublado"). Muda-se aqui; o resto do Studio vê a que estiver escolhida.</p>
      <div class="lm-vers-l">${y.map(P=>`<div class="lm-vers-r${P.id===(a.vid||y[0].id)?" on":""}"><button type="button" class="lm-vers-go" data-vgo="${P.id}">${P.id===(a.vid||y[0].id)?"●":"○"}</button><input value="${ge(P.name)}" data-vren="${P.id}" aria-label="Nome da versão">${y.length>1&&P.id!==a.vid?`<button type="button" class="icon-btn sm" data-vdel="${P.id}" aria-label="Apagar a versão" title="Apagar a versão">${Wt.trash}</button>`:""}</div>`).join("")}</div>
      <button type="button" class="btn primary sm" data-vnew>${Wt.plus} Nova versão (cópia desta)</button>`,x.querySelector("[data-versx]").onclick=()=>{x.hidden=!0},x.querySelector("[data-vnew]").onclick=()=>{var P;Qe(),(P=x.querySelector(`[data-vren="${a.vid}"]`))==null||P.select()},x.querySelectorAll("[data-vgo]").forEach(P=>{P.onclick=()=>Se(P.dataset.vgo)}),x.querySelectorAll("[data-vren]").forEach(P=>{P.onchange=()=>{pt();const N=a.versions.find(D=>D.id===P.dataset.vren)||a.versions[0];N.name=P.value.trim()||N.name,C();const I=i.querySelector("[data-vname]");I&&(I.textContent=A())},P.onkeydown=N=>{N.key==="Enter"&&P.blur(),N.stopPropagation()}}),x.querySelectorAll("[data-vdel]").forEach(P=>{P.onclick=async()=>{const N=a.versions.find(I=>I.id===P.dataset.vdel);!N||!await Fo(`Apagar a versão "${N.name}"? As luzes e o sol dessa versão perdem-se.`)||(a.versions=a.versions.filter(I=>I.id!==N.id),delete a.vdata[N.id],C(),ct())}})}function Oe(){var N;const u=i.querySelector("[data-layers]");if(!u||(u.hidden=!o.layers,(N=i.querySelector("[data-layers-t]"))==null||N.classList.toggle("on",!!o.layers),!o.layers))return;const x=G(),y=a.items.filter(I=>I.kind==="light"||I.kind==="natural"),R=JSON.stringify(y.map(I=>[I.id,I.off,I.intensity,I.gear_id,I.cct,I.type,o.sel===I.id]));if(u.dataset.sig===R)return;u.dataset.sig=R;const P=I=>I?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.9 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/></svg>';u.innerHTML=`<div class="lm-lay-h"><b>Luzes</b><span>${y.filter(I=>!I.off).length} de ${y.length} ligadas</span><button type="button" class="link-btn small" data-layall>${y.some(I=>I.off)?"Ligar todas":"Desligar todas"}</button></div>
      ${y.length?y.map(I=>{const D=I.kind==="light"?O(I):null,q=I.kind==="light"?D.g?D.g.name:"Luz":Vs[I.type]||"Luz natural",Y=I.kind==="light"?D.color:Qa(+I.cct||5600);return`<div class="lm-lay${I.off?" off":""}${o.sel===I.id?" sel":""}" data-lay="${I.id}"><button type="button" class="lm-lay-eye" data-layeye="${I.id}" aria-label="${I.off?"Ligar":"Desligar"} ${ge(x[I.id]||"")}" title="${I.off?"Ligar":"Desligar"}">${P(!I.off)}</button><i style="background:${Y}"></i><b>${ge(x[I.id]||"")}</b><span>${ge(q)}</span><small>${I.kind==="light"?`${Math.round(+I.intensity||0)}%`:I.auto?"auto":""}</small></div>`}).join(""):'<p class="small muted">Ainda não há luzes no mapa.</p>'}`,u.querySelectorAll("[data-layeye]").forEach(I=>{I.onclick=D=>{D.stopPropagation();const q=a.items.find(Y=>Y.id===I.dataset.layeye);q&&(v.push(q.off?"ligar luz":"desligar luz"),q.off?delete q.off:q.off=!0,gt(),C())}}),u.querySelectorAll("[data-lay]").forEach(I=>{I.onclick=()=>{o.sel=I.dataset.lay,gt()}}),u.querySelector("[data-layall]").onclick=()=>{const I=y.some(D=>D.off);v.push(I?"ligar luzes":"desligar luzes"),y.forEach(D=>{I?delete D.off:D.off=!0}),gt(),C()}}const Ct=u=>{var R;if(u.key!=="Tab"||u.ctrlKey||u.metaKey||u.altKey)return;const x=u.target;if((R=x==null?void 0:x.closest)!=null&&R.call(x,"input, select, textarea, [contenteditable], .modal"))return;u.preventDefault();const y=!document.body.classList.contains("lm-clean");if(document.body.classList.toggle("lm-clean",y),y&&!o.cleanHinted&&(o.cleanHinted=!0,yn("Só o mapa. Tab volta a mostrar tudo.")),!y){const P=document.getElementById("toast");P&&/^Só o mapa/.test(P.textContent||"")&&(P.hidden=!0)}requestAnimationFrame(()=>{o.map3d&&(It==null||It.update(mr(ee(),Ge(ee()),Ne(ee()))))})};document.addEventListener("keydown",Ct);function on(u){u&&(Me("lux"),Xe=matchMedia("(max-width: 700px)").matches),o.lux=u;const x=i.querySelector("[data-lux]");x.classList.toggle("on",u),x.setAttribute("aria-pressed",String(u)),wt(!0),rn()}function Rn(){const u=V.getBoundingClientRect();return{w:u.width,h:u.height,r:u}}function cs(){const{w:u,h:x}=Rn();if(!a.items.length)return o.view={x:u/2,y:x/2,k:60},gt();let y=1/0,R=1/0,P=-1/0,N=-1/0;a.items.forEach(D=>{y=Math.min(y,D.x),R=Math.min(R,D.y),P=Math.max(P,D.x),N=Math.max(N,D.y)});const I=Math.max(20,Math.min(120,Math.min(u/(P-y+7),x/(N-R+7))));o.view={k:I,x:u/2-(y+P)/2*I,y:x/2-(R+N)/2*I},gt()}const bn=(u,x,y,R,P={})=>`<text x="${u}" y="${x}" text-anchor="${P.a||"middle"}" font-size="${y}" fill="${P.fill||"#F4F1E8"}" ${P.op?`fill-opacity="${P.op}"`:""} ${P.halo?`stroke="#101017" stroke-width="${y*.28}" paint-order="stroke" stroke-linejoin="round"`:""} font-family="Instrument Sans, sans-serif" font-weight="${P.w||600}" pointer-events="none">${ge(R)}</text>`;function Ro(u,x,y,R){var ce,Q,se;const P=y?" sel":"",N=te=>`<g class="lm-item${P}${u.off?" off":""}" data-id="${u.id}" transform="translate(${u.x} ${u.y}) rotate(${u.rot||0})"${u.off?' opacity="0.35"':""}>${te}</g>`;if(u.kind==="light"){const te=O(u),xe=!te.g,ue=re==null?void 0:re.src.find(Fe=>Fe.id===u.id),fe=me(),Ee=ue?Oi(Math.sqrt(ue.I/es(+fe.t,fe))*(te.beam>=300?.75:1),.6,12):Oi(1+5*Math.sqrt((te.watts||300)/600)*Math.sqrt(te.level),.8,10),Ke=`lg-${t.id}-${u.id}`;R.push(`<radialGradient id="${Ke}" cx="0" cy="0" r="${Ee}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${te.color}" stop-opacity="${.15+.4*te.level}"/><stop offset="0.6" stop-color="${te.color}" stop-opacity="${.06+.15*te.level}"/><stop offset="1" stop-color="${te.color}" stop-opacity="0"/></radialGradient>`);const Rt=_i(Math.min(te.beam,359)/2),dt=o.lux?"none":`url(#${Ke})`,Vt=te.beam>=300?`<circle r="${Ee*.75}" fill="${dt}" ${o.lux?`stroke="${te.color}" stroke-opacity="0.35" stroke-width="0.015"`:""} pointer-events="none"/>`:`<path d="M0 0 L${Ee*Math.cos(-Rt)} ${Ee*Math.sin(-Rt)} A${Ee} ${Ee} 0 ${te.beam>180?1:0} 1 ${Ee*Math.cos(Rt)} ${Ee*Math.sin(Rt)} Z" fill="${dt}" stroke="${te.color}" stroke-opacity="0.35" stroke-width="0.015" pointer-events="none"/>`,Qt=te.s.type||u.type||"";let Mt;const Dt=xe?"#FF6B5E":"#0B0B14";if(Qt==="Tubo LED"){const Fe=te.s.length_m||1.2;Mt=`<rect x="-0.05" y="${-Fe/2}" width="0.1" height="${Fe}" rx="0.05" fill="${te.color}" stroke="${Dt}" stroke-width="0.02"/>`}else Qt==="Painel LED"||Qt==="Softlight"?Mt=`<rect x="-0.14" y="-0.4" width="0.22" height="0.8" rx="0.04" fill="${te.color}" stroke="${Dt}" stroke-width="0.03"/>`:Qt==="Prático"?Mt=`<circle r="0.15" fill="${te.color}" stroke="${Dt}" stroke-width="0.02"/>`:Qt==="HMI"?Mt=`<rect x="-0.3" y="-0.22" width="0.42" height="0.44" rx="0.06" fill="#2a2a33" stroke="${xe?Dt:"#F4F1E8"}" stroke-width="0.025"/><circle cx="0.12" r="0.16" fill="${te.color}"/>`:Mt=`<circle r="0.2" fill="${te.color}" stroke="${Dt}" stroke-width="0.03"/><rect x="0.13" y="-0.13" width="0.15" height="0.26" fill="#0B0B14" stroke="${te.color}" stroke-width="0.015"/>`;const an=te.m,Gn=te.ma;let $t="";if(an){const Fe=an.w,je="#F4F1E8",st=an.kind;if(["softbox","octa","strip","dome"].includes(st)){const kt=st==="dome"?.55:.42;$t=`<path d="M0.22 -0.12 L${.22+kt} ${-Fe/2} L${.22+kt} ${Fe/2} L0.22 0.12 Z" fill="${je}" fill-opacity="0.85" stroke="#0B0B14" stroke-width="0.02"/>${st==="octa"?`<path d="M${.22+kt} ${-Fe/2} V${Fe/2}" stroke="#0B0B14" stroke-width="0.02" stroke-dasharray="0.05 0.04"/>`:""}`}(st==="umbrella"||st==="umbrella_st")&&($t=`<path d="M0.3 ${-Fe/2} Q-0.25 0 0.3 ${Fe/2}" fill="none" stroke="${je}" stroke-width="0.05" stroke-opacity="${st==="umbrella"?1:.6}"/><line x1="0" y1="0" x2="0.3" y2="0" stroke="${je}" stroke-width="0.015"/>`),st==="lantern"&&($t=`<circle r="${Fe/2}" fill="${je}" fill-opacity="0.35" stroke="${je}" stroke-width="0.02"/>`),st==="fresnel"&&($t='<rect x="0.24" y="-0.17" width="0.08" height="0.34" rx="0.02" fill="#86B6FF" stroke="#0B0B14" stroke-width="0.015"/>'),st==="projector"&&($t='<rect x="0.24" y="-0.13" width="0.42" height="0.26" rx="0.03" fill="#2a2a33" stroke="#F4F1E8" stroke-width="0.02"/><rect x="0.62" y="-0.11" width="0.05" height="0.22" fill="#86B6FF"/>'),st==="reflector"&&($t='<path d="M0.22 -0.12 L0.42 -0.22 L0.42 0.22 L0.22 0.12 Z" fill="#9aa0ad" stroke="#0B0B14" stroke-width="0.015"/>')}if(Gn){const Fe=an&&["softbox","octa","strip"].includes(an.kind)?.66:(an==null?void 0:an.kind)==="dome"?.79:.3,je=an&&an.diffusing?an.w/2:.15;Gn.kind==="grid"&&($t+=`<path d="M${Fe} ${-je} V${je}" stroke="#0B0B14" stroke-width="0.05"/><path d="M${Fe} ${-je} V${je}" stroke="#F4F1E8" stroke-width="0.012" stroke-dasharray="0.03 0.03"/>`),Gn.kind==="snoot"&&($t+='<rect x="0.24" y="-0.07" width="0.36" height="0.14" fill="#0B0B14" stroke="#F4F1E8" stroke-width="0.015"/>'),Gn.kind==="barndoors"&&($t+=`<path d="M${Fe} ${-je} L${Fe+.2} ${-je-.14} M${Fe} ${je} L${Fe+.2} ${je+.14}" stroke="#0B0B14" stroke-width="0.06" stroke-linecap="round"/><path d="M${Fe} ${-je} L${Fe+.2} ${-je-.14} M${Fe} ${je} L${Fe+.2} ${je+.14}" stroke="#F4F1E8" stroke-width="0.015" stroke-linecap="round"/>`)}const ve=`${x}${u.intensity!=null?` · ${Math.round(+u.intensity)}%`:""}`;return`${N(`${u.off?"":Vt}<circle r="0.42" fill="#000" fill-opacity="0"/>${$t}${Mt}`)}${bn(u.x,u.y-.5,.26,ve)}${o.view.k>55&&te.g?bn(u.x,u.y+.62,.17,`${te.g.name}${te.k?` · ${te.k}K`:""}`,{op:.75,w:500}):""}${xe?bn(u.x,u.y+.62,.17,"fora da lista",{fill:"#FF6B5E"}):""}`}if(u.kind==="camera"){const te=E(u.gear_id),xe=E(u.lens_id),ue=((ce=te==null?void 0:te.specs)==null?void 0:ce.sensor_w)||Rr[u.sensor]||24.89,fe=((Q=xe==null?void 0:xe.specs)==null?void 0:Q.squeeze)||1,Ee=Math.atan(ue*fe/(2*(+u.focal||35))),Ke=5;return`${N(`<path d="M0 0 L${Ke*Math.cos(-Ee)} ${Ke*Math.sin(-Ee)} M0 0 L${Ke*Math.cos(Ee)} ${Ke*Math.sin(Ee)}" stroke="#F4F1E8" stroke-width="0.025" stroke-dasharray="0.12 0.08" fill="none" pointer-events="none"/>
        <path d="M0 0 L${Ke*Math.cos(-Ee)} ${Ke*Math.sin(-Ee)} L${Ke*Math.cos(Ee)} ${Ke*Math.sin(Ee)} Z" fill="#F4F1E8" fill-opacity="0.05" pointer-events="none"/>
        <circle cx="-0.1" r="0.42" fill="#000" fill-opacity="0"/><rect x="-0.44" y="-0.19" width="0.44" height="0.38" rx="0.05" fill="#1E2AD4" stroke="${te?"#F4F1E8":"#FF6B5E"}" stroke-width="0.03"/><path d="M0 -0.1 L0.2 -0.19 L0.2 0.19 L0 0.1 Z" fill="#1E2AD4" stroke="#F4F1E8" stroke-width="0.03"/>`)}
        ${bn(u.x,u.y-.45,.27,`${x} · ${u.focal||"?"}mm${fe>1?" ana":""}`,{w:700})}${o.view.k>55&&te?bn(u.x,u.y+.55,.17,te.name,{op:.75,w:500}):""}`}if(u.kind==="mod"){const te=E(u.gear_id),xe=(te==null?void 0:te.specs)||{},ue=is(te),fe=(ue==null?void 0:ue.w)||+xe.size_m||1.2,Ee=u.fabric??xe.fabric??"",Ke=xe.mod==="flag"||/negativo|duvetyne/i.test(Ee),Rt=xe.mod==="bounce"||/ultrabounce/i.test(Ee),dt=xe.mod==="net"||/net$/i.test(Ee),Vt=Ke?"#0B0B14":Rt?/dourado/i.test(Ee)?"#E8C36A":/prata/i.test(Ee)?"#C9CED8":"#F4F1E8":dt?"#3a3a48":"#cfd3e0",Qt=Ke||Rt?1:dt?.8:.55,Mt=te?`${te.name}${Ee&&Ee!==xe.fabric?" · "+Ee:""}`:"fora da lista";return`${N(`<rect x="-0.05" y="${-fe/2}" width="0.1" height="${fe}" fill="${Vt}" fill-opacity="${Qt}" stroke="${te?"#F4F1E8":"#FF6B5E"}" stroke-width="0.02" ${!Ke&&!Rt?`stroke-dasharray="${dt?"0.03 0.03":"0.08 0.05"}"`:""}/>`)}${bn(u.x,u.y-fe/2-.12,.18,Mt,{op:.85,w:500,fill:te?"#F4F1E8":"#FF6B5E"})}`}if(u.kind==="stand"){const te=E(u.gear_id);return`${N(`<circle r="0.07" fill="#F4F1E8"/>${[0,120,240].map(xe=>`<line x1="0" y1="0" x2="${.32*Math.cos(_i(xe-90))}" y2="${.32*Math.sin(_i(xe-90))}" stroke="${te?"#F4F1E8":"#FF6B5E"}" stroke-width="0.035" stroke-linecap="round"/>`).join("")}`)}${bn(u.x,u.y+.5,.17,te?te.name:"fora da lista",{op:.8,w:500,fill:te?"#F4F1E8":"#FF6B5E"})}`}if(u.kind==="natural"){const te=Qa(+u.cct||5600),xe=Oi(Ll(u),0,100)/100;if(u.type==="sol")return`${N(`<circle r="0.32" fill="${te}"/><g stroke="${te}" stroke-width="0.04">${[0,1,2,3,4,5,6,7].map(fe=>`<line x1="${.42*Math.cos(fe*Math.PI/4)}" y1="${.42*Math.sin(fe*Math.PI/4)}" x2="${.58*Math.cos(fe*Math.PI/4)}" y2="${.58*Math.sin(fe*Math.PI/4)}"/>`).join("")}</g>${[-.6,0,.6].map(fe=>`<path d="M0.8 ${fe} H3.4 M3.15 ${fe-.16} L3.4 ${fe} L3.15 ${fe+.16}" stroke="${te}" stroke-opacity="${.35+.5*xe}" stroke-width="0.05" fill="none" pointer-events="none"/>`).join("")}`)}${bn(u.x,u.y-.75,.24,`${x} · Sol`)}`;const ue=u.type==="janela"?1.4:2.5;return`${N(`<rect x="0" y="${-ue/2}" width="${3.5}" height="${ue}" fill="${te}" fill-opacity="${.06+.16*xe}" pointer-events="none"/><rect x="-0.25" y="${-ue/2}" width="0.5" height="${ue}" fill="#000" fill-opacity="0"/><rect x="-0.08" y="${-ue/2}" width="0.16" height="${ue}" fill="${te}" fill-opacity="0.9"/>`)}${bn(u.x,u.y-ue/2-.15,.22,`${x} · ${Vs[u.type]||""}`)}`}if(u.kind==="person"){const te=ze==null?void 0:ze[u.id],xe=te?bn(u.x,u.y+.84,.21,te.E>0?`${Sn(te.E)} · ${Gs(te.N)}`:"sem luz",{fill:nt(te.rel),w:700,halo:!0}):"";return`${N('<circle r="0.26" fill="#E5579B" stroke="#0B0B14" stroke-width="0.03"/><path d="M0.18 -0.1 L0.34 0 L0.18 0.1" fill="#E5579B"/>')}${bn(u.x,u.y+.55,.24,`${u.name||"Pessoa"}${u.ph?` · ${b(u.ph)}`:""}`,{w:500,halo:!!te})}${xe}`}const I=+u.w||1,D=+u.h||.2;let q="";u.piece==="porta"&&(q=`<path d="M${-I/2} ${D/2} A${I} ${I} 0 0 0 ${I/2} ${D/2-I}" stroke="#F4F1E8" stroke-width="0.02" fill="none" stroke-dasharray="0.06 0.05"/>`),u.piece==="janela"&&(q=`<path d="M${-I/2} 0 H${I/2}" stroke="#86B6FF" stroke-width="0.04"/>`);const Y=u.piece==="parede"?"#8A8A99":["janela","vao"].includes(u.piece)?"#1C1C26":Il(u)||"#3A3A48";return`${N(`<rect x="${-I/2}" y="${-D/2}" width="${I}" height="${D}" fill="${Y}" stroke="#F4F1E8" stroke-opacity="0.5" stroke-width="0.02"/>${q}`)}
      ${["parede","janela","porta","vao"].includes(u.piece)||u.id!==o.sel&&(u.piece==="movel"&&!u.name||u.mq&&(Math.min(I,D)<.25||ki(u)[0]>1.1))?"":bn(u.x,u.y+.09,.22,u.name||((se=ji[u.piece])==null?void 0:se[0])||"",{op:.8,w:500})}`}function gt(){rn(),zn(),Ci(),Oe()}let Ss=0,fi=0,bs=0;const Ri=()=>{Ss||(Ss=requestAnimationFrame(()=>{Ss=0,rn()}))};let Es=0;function us(){Es||(Es=requestAnimationFrame(()=>{var R;Es=0;const u=o.view;Gt();const x=H.querySelector("[data-world]");if(!x)return rn();x.setAttribute("transform",`translate(${u.x} ${u.y}) scale(${u.k})`);const y=H.querySelector("pattern");y&&(y.setAttribute("width",u.k),y.setAttribute("height",u.k),y.setAttribute("x",u.x),y.setAttribute("y",u.y),(R=y.firstElementChild)==null||R.setAttribute("d",`M ${u.k} 0 L 0 0 0 ${u.k}`)),i.querySelector(".lm-scale i").style.width=u.k+"px",fi>55!=u.k>55&&(clearTimeout(bs),bs=setTimeout(rn,160))}))}function rn(){const{w:u,h:x}=Rn(),y=o.view;if(!y)return;const R=G(),P=ee(),N=o.anim?null:P.find(ue=>ue.id===o.sel),I=N?`<g transform="translate(${N.x} ${N.y}) rotate(${N.rot||0})"><line x1="0" y1="0" x2="1.1" y2="0" stroke="#6F7BFF" stroke-width="0.02"/><circle class="lm-rot" cx="1.1" cy="0" r="0.13" fill="#6F7BFF" stroke="#fff" stroke-width="0.02"/></g><circle cx="${N.x}" cy="${N.y}" r="0.5" fill="none" stroke="#6F7BFF" stroke-width="0.03" stroke-dasharray="0.08 0.06" pointer-events="none"/>`:"",D=["set","natural","stand","light","mod","person","camera"],q=[...P].sort((ue,fe)=>D.indexOf(ue.kind)-D.indexOf(fe.kind)),Y=[],ce=Ge(P);re=ce;const Q=Ne(P);if(ze=o.lux?Object.fromEntries(P.filter(ue=>ue.kind==="person").map(ue=>[ue.id,Le(ue,ce,Q)])):null,o.map3d){It==null||It.update(mr(P,ce,Q));const ue=i.querySelector("[data-m3cam]"),fe=`<option value="">📷 Ver pela câmara…</option>${P.filter(Ee=>Ee.kind==="camera").map(Ee=>`<option value="${Ee.id}">${ge(R[Ee.id]||"Câmara")}</option>`).join("")}`;ue&&ue.dataset.sig!==fe&&(ue.innerHTML=fe,ue.dataset.sig=fe),Po(R),Ve(),Dn(),wt(),_e();return}let se="";const te=o.lux&&ft();if(te){const ue=me(),fe=!!(o.drag&&o.drag.mode!=="pan")||o.playing,Ee=JSON.stringify([P.filter(Ke=>Ke.kind!=="person"),ue,te,fe,c.length,Q==null?void 0:Q.id]);Ee!==Ce&&(le=mb(ce,{...te,cells:fe?2500:9e3,cam:Q,camZ:Q?ie(Q):1.5,Ereq:es(+ue.t,ue)}),Ce=Ee),se=`<image href="${le.url}" x="${le.x}" y="${le.y}" width="${le.w}" height="${le.h}" preserveAspectRatio="none" pointer-events="none"/>`}const xe=T()+J(P)+se+aa()+q.map(ue=>Ro(ue,R[ue.id],ue.id===o.sel,Y)).join("");H.setAttribute("viewBox",`0 0 ${u} ${x}`),H.innerHTML=`<defs><pattern id="lmgrid-${t.id}" width="${y.k}" height="${y.k}" patternUnits="userSpaceOnUse" x="${y.x}" y="${y.y}"><path d="M ${y.k} 0 L 0 0 0 ${y.k}" fill="none" stroke="rgba(244,241,232,0.08)" stroke-width="1"/></pattern>${Y.join("")}</defs>
      <rect width="${u}" height="${x}" fill="#101017"/><rect width="${u}" height="${x}" fill="url(#lmgrid-${t.id})"/>
      <g data-world transform="translate(${y.x} ${y.y}) scale(${y.k})">${xe}${I}</g>`,fi=y.k,i.querySelector(".lm-scale i").style.width=y.k+"px",Po(R),Ve(),Dn(),wt(),_e(),Gt()}function aa(){return a.items.filter(u=>{var x;return((x=u.path)==null?void 0:x.length)&&(u.kind==="person"||u.kind==="camera")}).map(u=>{const x=u.kind==="person"?"#E5579B":"#8A95FF",y=[{x:u.x,y:u.y},...u.path],R=y.map((I,D)=>`${D?"L":"M"}${I.x} ${I.y}`).join(" "),P=y.slice(1).map((I,D)=>{const q=y[D],Y=Math.atan2(I.y-q.y,I.x-q.x),ce=(q.x+I.x)/2,Q=(q.y+I.y)/2;return`M${ce-.2*Math.cos(Y-.5)} ${Q-.2*Math.sin(Y-.5)} L${ce} ${Q} L${ce-.2*Math.cos(Y+.5)} ${Q-.2*Math.sin(Y+.5)}`}).join(" "),N=u.path.map((I,D)=>`<g class="lm-mark" data-mark="${u.id}:${D}"><circle cx="${I.x}" cy="${I.y}" r="0.2" fill="#101017" stroke="${x}" stroke-width="0.045"/></g>${bn(I.x,I.y+.065,.19,String(D+2),{fill:x,w:700})}`).join("");return`<path d="${R}" stroke="${x}" stroke-opacity="0.8" stroke-width="0.04" stroke-dasharray="0.14 0.1" fill="none" pointer-events="none"/><path d="${P}" stroke="${x}" stroke-width="0.05" fill="none" stroke-linecap="round" pointer-events="none"/>${N}`}).join("")}function Dn(){var se;Gt();const u=i.querySelector("[data-cv]"),x=a.items.find(te=>te.id===o.viewCam&&te.kind==="camera");if(!x){ds(),u.hidden=!0,u.innerHTML="",u.classList.remove("v3","big");return}const y=ee(),R=G(),P=zu(y.find(te=>te.id===x.id),y,{G:E,sensors:Rr,labels:R,W:Math.min(380,window.innerWidth-48),srcs:re?Object.fromEntries(re.src.map(te=>[te.id,te])):null});if(u.hidden=!1,o.v3)return z(u,x,P,y,R);const N=me(x),I=re||Ge(y),D=y.find(te=>te.id===x.id),q={x:D.x,y:D.y,z:ie(D)},Y=P.subjectId&&y.find(te=>te.id===P.subjectId),ce=Y&&Le(Y,I,D),Q=P.lightIds.map((te,xe)=>{const ue=fb(I,te,q,N);return ue&&Number.isFinite(ue.stops)?`${P.lights[xe]} ${ue.stops>6?"queima":Ui(ue.stops)}`:P.lights[xe]});u.innerHTML=`<div class="lm-cv-h"><b>${ge(R[x.id]||"Câmara")}</b><span>${ge(P.li.f)}mm · ${P.li.hfov.toFixed(0)}°</span>${P.framing?`<span class="lm-cv-f" title="Estimado a partir do mapa">${ge(P.framing)}</span>`:""}<button type="button" class="lm-cv-b" data-cv3d title="Ver em 3D, com caras e a luz do mapa">3D</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Wt.close}</button></div>${P.svg}
      <p class="lm-cv-n">${x.aim?`<span class="lm-cv-aim">Segue ${ge(((se=a.items.find(te=>te.id===x.aim))==null?void 0:se.name)||"uma pessoa")}</span> · `:""}${P.inFrame.length?`Em campo: ${ge(P.inFrame.join(", "))}`:"Ninguém em campo"}${P.lights.length?` · <b class="lm-cv-w">${ge(Q.join(", "))} — ${P.lights.length>1?"aparecem":"aparece"} no plano</b>`:""}${P.cams.length?` · <b class="lm-cv-w">${ge(P.cams.join(", "))} em campo</b>`:""}</p>
      ${ce?`<p class="lm-cv-x2"><span>${ge(Y.name||"Pessoa")}: <b>${ce.E>0?`${Gs(ce.N)}</b> (${Sn(ce.E)})`:"sem luz</b>"}</span><span><i style="background:${nt(ce.rel)}"></i>${Number.isFinite(ce.rel)?`${Ui(ce.rel)} face a T${N.t}`:""}</span>${ce.ratio?`<span>contraste ${Ze(ce.ratio)}:1</span>`:""}</p>`:""}`,u.querySelector("[data-cvx]").onclick=()=>{o.viewCam=null,Dn(),zn()},u.querySelector("[data-cv3d]").onclick=()=>{o.v3=!0,Dn()}}let It=null,Wi=null;function mr(u,x,y){const R=me(y?a.items.find(D=>D.id===y.id):null),P=y?w(y,u,x,null):{cam:null,people:u.filter(D=>D.kind==="person").map(D=>({id:D.id,x:D.x,y:D.y,rot:D.rot||0,h:D.ph||1.75,look:D.look||null,name:D.name})),sets:u.filter(D=>D.kind==="set").map(Au),mods:[],src:x.src,bounces:x.bounces,Ereq:es(+R.t,R),skin:Ts.skin,wbK:+R.wb||5600,indoor:vt()&&a.sun.ie==="int"};y?P.mods=w(y,u,x,null).mods:P.mods=u.filter(D=>D.kind==="mod"&&E(D.gear_id)).map(D=>{var se;const q=E(D.gear_id),Y=is(q),ce=D.fabric??((se=q.specs)==null?void 0:se.fabric)??"",Q=Ys(ce);return{id:D.id,x:D.x,y:D.y,rot:D.rot||0,w:Y.w,h:Y.h,kind:Y.kind==="bounce"||/ultrabounce/i.test(ce)?"bounce":Y.kind==="flag"?"flag":Y.kind==="net"?"net":"frame",cloth:ce,T:Q?Q.T:1,d:Q?Q.d:0}}),P.people.forEach(D=>{var q;D.name=((q=u.find(Y=>Y.id===D.id))==null?void 0:q.name)||""});const N=u.filter(D=>D.kind==="camera").map(D=>{const q=Dl(D,E,Rr);return{id:D.id,x:D.x,y:D.y,z:ie(D),rot:D.rot||0,tilt:+D.tilt||0,fov:2*Math.atan(q.tv)*180/Math.PI,aspect:q.aspect}}),I=u.filter(D=>["light","camera","person","set","mod"].includes(D.kind)).map(D=>({id:D.id,kind:D.kind,x:D.x,y:D.y,z:D.kind==="light"?D.height==null||D.height===""?2.2:+D.height:D.kind==="camera"?ie(D):0,rot:D.rot||0,tilt:+D.tilt||0,size:D.kind==="set"?Math.max(+D.w||1,+D.h||.2)/2:.6}));return{...P,cams:N,camId:(y==null?void 0:y.id)||null,items:I,sel:I.find(D=>D.id===o.sel)||null,labels:G(),work:o.work3d!==!1}}function oa(u){var I,D;o.map3d=u,(I=i.querySelector(".lm-full"))==null||I.classList.toggle("m3",u);const x=i.querySelector("[data-map3d]");x.classList.toggle("on",u),x.setAttribute("aria-pressed",String(u));const y=i.querySelector("[data-m3]");if(H.style.display=u?"none":"",y.hidden=!u,i.querySelector(".lm-scale").style.display=u?"none":"",!u){jt=((D=It==null?void 0:It.pose)==null?void 0:D.call(It))||jt,It==null||It.destroy(),It=null,y.innerHTML="",rn();return}y.innerHTML=`<p class="lm-v3-msg">A preparar o 3D…</p><div class="lm-3dhelp"><div class="row wrap-gap"><select class="lm-3dcam" data-m3cam aria-label="Ver pela câmara"></select><button type="button" class="btn primary sm" data-m3r disabled>Render</button><span class="lm-v3-s" data-m3s></span><label class="check"><input type="checkbox" data-work ${o.work3d!==!1?"checked":""}> Luz de trabalho</label></div><details><summary>Comandos</summary><span>Botão do meio ou esquerdo: rodar · Shift+meio ou direito: deslocar · Roda: aproximar · <kbd>7</kbd> cima <kbd>1</kbd> frente <kbd>3</kbd> lado <kbd>0</kbd> pela câmara (depois Render = a imagem da câmara)</span><span>Arrasta a peça ou o rótulo para mover · seta azul sobe/desce · anel roda · bola aponta · <kbd>G</kbd> mover <kbd>R</kbd> rodar <kbd>Z</kbd> subir/descer · clique confirma, <kbd>Esc</kbd> cancela</span></details></div>`,y.querySelector("[data-work]").onchange=q=>{o.work3d=q.target.checked,Ri()};const R=y.querySelector("[data-m3cam]");R.onchange=()=>{R.value&&(It==null||It.viewCam(R.value)),R.value=""},y.querySelector(".lm-3dhelp").addEventListener("pointerdown",q=>q.stopPropagation(),!0);const P=y.querySelector("[data-m3r]"),N=y.querySelector("[data-m3s]");P.onclick=()=>It==null?void 0:It.render(),Ws(()=>import("./view3d-BiFTiK8E.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(q=>q.create3d(y,{edit:!0,onStatus:Y=>{Y.mode==="prep"&&(P.disabled=!0,N.textContent="A preparar o render…"),Y.mode==="render"&&(P.disabled=!1,P.textContent="Parar",N.textContent=`Render · ${Y.samples} de ${Y.target} passagens`),Y.mode==="done"&&(P.textContent="Tempo real",N.textContent=`Render pronto · ${Y.samples} passagens em ${Math.round(Y.secs)} s`),Y.mode==="live"&&(P.disabled=!1,P.textContent="Render",N.textContent=Y.changed?"Tempo real (mexeste na vista ou no mapa)":""),Y.mode==="error"&&(P.disabled=!1,P.textContent="Render",N.textContent=Y.msg)},onPick:Y=>{o.sel=Y||null;const ce=Y&&a.items.find(Q=>Q.id===Y);(ce==null?void 0:ce.kind)==="camera"&&(o.viewCam=ce.id),zn(),Ri()},onMove:(Y,ce)=>{const Q=a.items.find(se=>se.id===Y);Q&&(Wi||(Wi=JSON.stringify(a.items),v.push("mover",Wi)),ce.x!=null&&(Q.x=ce.x,Q.y=ce.y),ce.height!=null&&(Q.height=Math.round(ce.height*100)/100),ce.rot!=null&&(Q.rot=ce.rot,Q.aim&&delete Q.aim),ce.tilt!=null&&(Q.kind==="light"||Q.kind==="camera")&&(Q.tilt=ce.tilt),Ri())},onEnd:(Y,ce)=>{(Wi||ce)&&(C(),zn()),Wi=null},onView:()=>Gt()})).then(q=>{var Y;if(!o.map3d){q==null||q.destroy();return}(Y=y.querySelector(".lm-v3-msg"))==null||Y.remove(),It=q,q&&(q.setTarget(matchMedia("(max-width: 700px)").matches?120:300),P.disabled=!1),rn(),q&&jt&&q.setPose(jt)}).catch(q=>{y.querySelector(".lm-v3-msg").textContent=`Não deu para abrir o 3D (${q.message||q}).`})}let Fn=null;const Ts={skin:"clara"};function ds(){o.v3=!1,Fn==null||Fn.destroy(),Fn=null}function w(u,x,y,R){const P=Dl(u,E,Rr),N=me(a.items.find(D=>D.id===u.id)||u);let I=N.wb==="auto"?0:+N.wb||5600;if(!I){const D=R&&x.find(ce=>ce.id===R)||x.find(ce=>ce.kind==="person"),q=D&&Le(D,y,u).key,Y=q&&y.src.find(ce=>ce.id===q.id);I=Y!=null&&Y.cct&&!Y.rgb?Y.cct:5600}return{cam:{x:u.x,y:u.y,z:ie(u),rot:u.rot||0,tilt:+u.tilt||0,fov:2*Math.atan(P.tv)*180/Math.PI,aspect:P.aspect},people:x.filter(D=>D.kind==="person").map(D=>({id:D.id,x:D.x,y:D.y,rot:D.rot||0,h:D.ph||1.75,look:D.look||null})),sets:x.filter(D=>D.kind==="set").map(Au),src:y.src,bounces:y.bounces,Ereq:es(+N.t,N),skin:Ts.skin,wbK:I,indoor:vt()&&a.sun.ie==="int",mods:x.filter(D=>D.kind==="mod"&&E(D.gear_id)).map(D=>{var te;const q=E(D.gear_id),Y=is(q),ce=D.fabric??((te=q.specs)==null?void 0:te.fabric)??"",Q=Ys(ce),se=Y.kind==="bounce"||/ultrabounce/i.test(ce)?"bounce":Y.kind==="flag"||/negativo|duvetyne/i.test(ce)?"flag":Y.kind==="net"?"net":"frame";return{id:D.id,x:D.x,y:D.y,rot:D.rot||0,w:Y.w,h:Y.h,kind:se,cloth:ce,T:Q?Q.T:1,d:Q?Q.d:0}})}}function z(u,x,y,R,P){const N=me(x),I=re||Ge(R),D=R.find(Q=>Q.id===x.id);if(u.classList.add("v3"),!u.querySelector("[data-v3]")){u.innerHTML=`<div class="lm-cv-h"><b data-v3t></b><span data-v3f></span><button type="button" class="lm-cv-b on" data-cv2d title="Voltar à vista simples">3D</button><button type="button" class="lm-cv-b" data-v3big title="Ampliar / reduzir">${Wt.fit}</button><button type="button" class="lm-cv-x" data-cvx aria-label="Fechar a vista da câmara" title="Fechar">${Wt.close}</button></div>
        <div class="lm-v3" data-v3><p class="lm-v3-msg">A preparar o 3D…</p></div>
        <div class="lm-v3-bar"><button type="button" class="btn primary sm" data-v3r disabled>Render</button><span class="lm-v3-s" data-v3s>Tempo real</span>
          <label>Pele<select data-v3skin>${Object.entries({clara:"Clara",media:"Média",escura:"Escura"}).map(([ue,fe])=>`<option value="${ue}" ${ue===Ts.skin?"selected":""}>${fe}</option>`).join("")}</select></label>
          <label>Diafragma<select data-v3c="t">${Cl.map(ue=>`<option value="${ue}">T${ue}</option>`).join("")}</select></label>
          <label>Balanço<select data-v3c="wb">${Pl.map(([ue,fe])=>`<option value="${ue}">${fe}</option>`).join("")}</select></label>
          <button type="button" class="lm-cv-b" data-v3png title="Guardar a imagem">PNG</button></div>
        <p class="lm-v3-n" data-v3n></p>
        <p class="lm-v3-c">Cabeça do manequim: “Infinite” de Lee Perry-Smith (Infinite-Realities), CC BY 3.0. Pessoas realistas: dados do MakeHuman (CC0) montados pela ara3d (MIT). Aproximado.</p>`,u.querySelector("[data-cvx]").onclick=()=>{ds(),o.viewCam=null,Dn(),zn()},u.querySelector("[data-cv2d]").onclick=()=>{ds(),u.innerHTML="",u.classList.remove("v3","big"),Dn()},u.querySelector("[data-v3big]").onclick=()=>{u.classList.toggle("big")},u.querySelector("[data-v3skin]").onchange=ue=>{Ts.skin=ue.target.value,Dn()},u.querySelectorAll("[data-v3c]").forEach(ue=>{ue.onchange=()=>{const fe=a.items.find(Ke=>Ke.id===o.viewCam);if(!fe)return;const Ee=ue.dataset.v3c;v.push("exposição"),X(fe,Ee,Ee==="wb"&&ue.value==="auto"?"auto":Number(ue.value)),gt(),C()}}),u.querySelector("[data-v3png]").onclick=()=>Fn==null?void 0:Fn.save(`${t.title} ${P[x.id]||""}`);const Q=u.querySelector("[data-v3r]"),se=u.querySelector("[data-v3s]");Q.onclick=()=>Fn==null?void 0:Fn.render();const te=ue=>{ue.mode==="prep"&&(Q.textContent="Render",Q.disabled=!0,se.textContent="A preparar o render…"),ue.mode==="render"&&(Q.textContent="Parar",Q.disabled=!1,se.textContent=`Render · ${ue.samples} de ${ue.target} passagens`),ue.mode==="done"&&(Q.textContent="Tempo real",se.textContent=`Render pronto · ${ue.samples} passagens em ${Math.round(ue.secs)} s`),ue.mode==="live"&&(Q.textContent="Render",Q.disabled=!1,se.textContent=ue.changed?"Tempo real (o mapa mudou)":"Tempo real"),ue.mode==="error"&&(Q.textContent="Render",Q.disabled=!1,se.textContent=ue.msg)},xe=u.querySelector("[data-v3]");Ws(()=>import("./view3d-BiFTiK8E.js"),__vite__mapDeps([8,1,2,3,4,5,6,7])).then(ue=>ue.create3d(xe,{onStatus:te})).then(ue=>{var fe;(fe=xe.querySelector(".lm-v3-msg"))==null||fe.remove(),Fn=ue,ue&&(ue.setTarget(matchMedia("(max-width: 700px)").matches?120:400),Q.disabled=!1,Dn())}).catch(ue=>{xe.innerHTML=`<p class="lm-v3-msg">Não deu para abrir o 3D (${ge(ue.message||ue)}).</p>`})}u.querySelector("[data-v3t]").textContent=P[x.id]||"Câmara",u.querySelectorAll("[data-v3c]").forEach(Q=>{document.activeElement!==Q&&(Q.value=String(N[Q.dataset.v3c]))});const q=u.querySelector('[data-v3c="wb"] option[value="auto"]');if(q){const Q=w(D,R,I,y.subjectId);q.textContent=`Da luz chave (${Q.wbK}K)`}u.querySelector("[data-v3f]").textContent=`${y.li.f}mm · ${y.li.hfov.toFixed(0)}°${y.framing?` · ${y.framing}`:""}`;const Y=y.subjectId&&R.find(Q=>Q.id===y.subjectId),ce=Y&&Le(Y,I,D);u.querySelector("[data-v3n]").innerHTML=`T${N.t} · ISO ${N.iso} · ${N.fps} fps ${N.shutter}°${+N.nd?` · ND ${(N.nd*.3).toFixed(1)}`:""}${ce?` — ${ge(Y.name||"Pessoa")}: <b>${ce.E>0?Gs(ce.N):"sem luz"}</b>${ce.E>0?` (${Sn(ce.E)}, ${Ui(ce.rel)})`:""}`:""}`,Fn&&Fn.update(w(D,R,I,y.subjectId))}function ee(){const u=Cr(a.items);return _(xa(a.items,(o.anim||0)*u.total,u))}const K='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',j='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';let Pe=0;const $e=u=>u.kind==="person"?u.name||"Pessoa":G()[u.id]||"Câmara",Te=u=>`${(Math.round(u*10)/10).toLocaleString("pt-PT",{minimumFractionDigits:1,maximumFractionDigits:1})} s`;let ke="";function Ve(){const u=i.querySelector("[data-animbar]");if(!u)return;const x=Cr(a.items),y=a.items.filter(I=>x.map.has(I.id));if(!y.length){u.innerHTML&&(u.innerHTML="",ke=""),o.anim!=null&&mt(!0);return}const R=x.total||1,P=y.map(I=>{const D=x.map.get(I.id);return`${I.id}:${D.start.toFixed(2)}:${D.dur.toFixed(2)}:${$e(I)}:${I.id===o.sel}`}).join("|");P!==ke&&(ke=P,u.innerHTML=`<button type="button" class="lm-ab lm-play primary" data-play title="Ver o movimento">${K}<span>Movimento</span></button>
        <div class="lm-tl-w"><div class="lm-tl-rows">${y.map(I=>{const D=x.map.get(I.id);return`<button type="button" class="lm-tl-r ${I.id===o.sel?"on":""}" data-tlsel="${I.id}" title="${ge($e(I))}: ${Te(D.start)} a ${Te(D.end)}"><span class="lm-tl-l">${ge($e(I))}</span><span class="lm-tl-tr"><i class="${I.kind}" style="left:${D.start/R*100}%;width:${Math.max(1.5,D.dur/R*100)}%"></i></span></button>`}).join("")}<span class="lm-tl-ph" data-ph></span></div>
        <input type="range" class="lm-t" data-t min="0" max="1000" value="0" aria-label="Momento do movimento"></div><span class="lm-tl-n" data-tn></span>`,u.querySelector("[data-play]").addEventListener("click",()=>o.playing?mt():ut()),u.querySelector("[data-t]").addEventListener("input",I=>{mt(),o.anim=+I.target.value/1e3,rn()}),u.querySelectorAll("[data-tlsel]").forEach(I=>I.addEventListener("click",()=>{o.playing&&mt(),o.sel=I.dataset.tlsel,gt()})));const N=o.anim||0;u.querySelector("[data-t]").value=Math.round(N*1e3),u.querySelector("[data-ph]").style.left=`calc(var(--tl-l) + (100% - var(--tl-l)) * ${N})`,u.querySelector("[data-tn]").textContent=`${Te(N*x.total)} / ${Te(x.total)}`,u.querySelector("[data-play]").innerHTML=`${o.playing?j:K}<span>${o.playing?"Pausa":"Movimento"}</span>`}function ut(){(o.anim==null||o.anim>=1)&&(o.anim=0);const u=Math.max(1.5,Cr(a.items).total)*1e3;let x=performance.now();o.playing=!0,o.markFor=null,V.classList.remove("marking");const y=R=>{o.anim=Math.min(1,o.anim+(R-x)/u),x=R,rn(),o.anim<1&&o.playing?Pe=requestAnimationFrame(y):(o.playing=!1,Ve())};Pe=requestAnimationFrame(y),Ve()}function mt(u=!1){cancelAnimationFrame(Pe),o.playing=!1,u&&(o.anim=null),Ve()}const We={light:"light",camera:"camera",mod:"modifier",stand:"stand"},yt=u=>{var x;return u.category!=="modifier"||Ch.includes((x=u.specs)==null?void 0:x.mod)},Nt=u=>String(u||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();let Tt=null,Lt="";function Kt(){const u=i.querySelector("[data-pop]");u.hidden=!0,Tt=null,i.querySelectorAll("[data-tool]").forEach(x=>x.classList.remove("on"))}function qe(u,x){const y=i.querySelector("[data-pop]");if(Tt===u)return Kt();Me("pop"),Tt=u,Lt="",i.querySelectorAll("[data-tool]").forEach(N=>N.classList.toggle("on",N===x));const R=x.getBoundingClientRect(),P=i.querySelector(".lm-full").getBoundingClientRect();y.style.top=`${Math.max(8,Math.min(R.top-P.top,P.height-460))}px`,y.hidden=!1,ln()}function ln(){const u=i.querySelector("[data-pop]"),x=Tt;if(!x)return;if(x==="person"||x==="natural"||x==="set"){const Q=x==="person"?[...s.map(se=>[se,se]),["","Outra pessoa"]]:x==="natural"?Object.entries(Vs):Object.entries(ji).map(([se,te])=>[se,te[0]]);u.innerHTML=`<h4>${{person:"Pessoa",natural:"Luz natural",set:"Peça de décor"}[x]}</h4><div class="lm-pl">${Q.map(([se,te])=>`<button type="button" class="lm-pi" data-basic="${ge(se)}"><span>${ge(te)}</span></button>`).join("")}</div>`,u.querySelectorAll("[data-basic]").forEach(se=>se.addEventListener("click",()=>{Kt(),x==="person"?pi("person",null,se.dataset.basic):pi(x,se.dataset.basic)}));return}const y=We[x],R=ne(),P=Nt(Lt).split(/\s+/).filter(Boolean),N=Q=>P.every(se=>Nt(`${Q.brand} ${Q.name} ${xi(Q)}`).includes(se)),I=c.filter(Q=>Q.category===y&&yt(Q)&&N(Q)),D=Q=>c.some(se=>se.category===Q.category&&Nt(se.name)===Nt(Q.name)&&Nt(se.brand)===Nt(Q.brand)),q=a.limit?[]:ma.map((Q,se)=>({c:Q,i:se})).filter(({c:Q})=>Q.category===y&&yt(Q)&&!D(Q)&&N(Q)),Y={light:"Luzes",camera:"Câmaras",mod:"Frames, bandeiras, rebatedores",stand:"Tripés e suportes"}[x];u.innerHTML=`<h4>${Y}</h4><input type="search" class="lm-pq" data-pq placeholder="Procurar…" value="${ge(Lt)}" aria-label="Procurar">
      <div class="lm-pl">${I.length?`<span class="lm-plh">Equipamento do projeto</span>${I.map(Q=>{const se=R.get(Q.id)||0;return`<button type="button" class="lm-pi ${se>=Q.qty?"full":""} ${se>Q.qty?"over":""}" draggable="true" data-kit-g="${Q.id}" title="${ge(xi(Q))}"><span class="lm-kit-n">${ge(Q.name)}<small>${ge([Q.brand,xi(Q)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${se}/${Q.qty}</span></button>`}).join("")}`:`<p class="muted small">${P.length?"Nada na lista com isto.":"Ainda não há nada desta categoria no equipamento."}</p>`}
      ${q.length?`<span class="lm-plh">Catálogo geral <small>(entra sozinho na lista)</small></span>${q.slice(0,40).map(({c:Q,i:se})=>`<button type="button" class="lm-pi cat" data-cat-i="${se}" title="${ge(xi(Q))}"><span class="lm-kit-n">${ge(Q.name)}<small>${ge([Q.brand,xi(Q)].filter(Boolean).join(" · "))}</small></span><span class="lm-kit-c">${Wt.plus}</span></button>`).join("")}`:""}
      ${a.limit?'<p class="muted small lm-limhint">Limitado à lista. Desliga “Só a lista de equipamento” em cima para ir buscar ao catálogo geral.</p>':""}</div>
      <button type="button" class="btn ghost sm" data-own>${Wt.plus} ${a.limit?"Juntar ao equipamento…":"Outro (escrever à mão)…"}</button>`;const ce=u.querySelector("[data-pq]");ce.addEventListener("input",()=>{Lt=ce.value;const Q=ce.selectionStart;ln();const se=u.querySelector("[data-pq]");se.focus(),se.setSelectionRange(Q,Q)}),u.querySelectorAll("[data-kit-g]").forEach(Q=>{Q.addEventListener("click",()=>{Kt(),Hn(E(Q.dataset.kitG))}),Q.addEventListener("dragstart",se=>{se.dataTransfer.setData("text/x-gear",Q.dataset.kitG),se.dataTransfer.effectAllowed="copy"})}),u.querySelectorAll("[data-cat-i]").forEach(Q=>Q.addEventListener("click",async()=>{const se=await At(ma[+Q.dataset.catI]);se&&(Kt(),Hn(se,null,!0))})),u.querySelector("[data-own]").addEventListener("click",()=>{Kt(),Lu(e,{cat:y,onDone:async Q=>{c=await Oo(e.id),gt(),Q&&!a.limit&&Hn(E(Q.id),null,!0)}})})}async function At(u){const{data:x,error:y}=await Tn.from("gear").insert({project_id:e.id,category:u.category,name:u.name,brand:u.brand||"",qty:1,specs:JSON.parse(JSON.stringify(u.specs||{})),position:Date.now()/1e3}).select().single();return y?(yn(y.message),null):(c.push(x),yn(`${en(x)} juntado ao equipamento do projeto.`),x)}function Ci(){Tt&&ln()}async function un(u,x=0,y=!1){const R=(ne().get(u.id)||0)+x;if(R<u.qty||y)return!0;if(!a.limit){const{error:P}=await Tn.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",u.id);return P?(yn(P.message),!1):(u.qty=R+1,yn(`Equipamento atualizado: ${en(u)} passa a ${u.qty}.`),!0)}return new Promise(P=>{const N=Uo(`<h2>Só há ${u.qty} na lista</h2><p>${ge(en(u))} já está ${R===1?"uma vez":R+" vezes"} neste mapa e o equipamento do projeto tem ${u.qty}. Para usar mais um, junta-o à lista (a quantidade passa para ${R+1}).</p>
        <div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-yes>Juntar mais um ao equipamento</button></div>`,{onClose:()=>P(!1)});N.el.querySelector("[data-yes]").addEventListener("click",async()=>{const{error:I}=await Tn.from("gear").update({qty:R+1,updated_at:new Date().toISOString()}).eq("id",u.id);if(I){yn(I.message);return}u.qty=R+1,yn(`${en(u)}: agora são ${u.qty} no equipamento.`),N.el.querySelector("[data-yes]").disabled=!0,P(!0),setTimeout(()=>N.close(),0)})})}const hs=()=>{const{w:u,h:x}=Rn(),y=o.view;return{x:Math.round((u/2-y.x)/y.k*10)/10,y:Math.round((x/2-y.y)/y.k*10)/10}};async function Hn(u,x,y=!1){var I,D,q,Y,ce,Q;if(!u||!await un(u,0,y))return;const R=x||hs(),P={id:ja(),x:R.x,y:R.y,rot:0,gear_id:u.id};let N;if(u.category==="light"){const se=u.specs||{};N={...P,kind:"light",intensity:70,cct:se.cct?se.color==="tungsten"?se.cct[0]:se.cct[1]>=5600&&se.cct[0]<=5600?5600:se.cct[1]:5600,gel:"",diff:"",mod_id:null,height:2.2,tilt:-15,dmx:"",notes:""}}else if(u.category==="camera"){const se=c.find(xe=>xe.category==="lens"),te=se&&(((I=fa(se))==null?void 0:I[2])||((D=fa(se))==null?void 0:D[0])||((Y=(q=se.specs)==null?void 0:q.zoom)==null?void 0:Y[0]))||35;N={...P,kind:"camera",rot:-90,code:"",lens_id:(se==null?void 0:se.id)||null,focal:te,height:1.5,tilt:0}}else if(u.category==="modifier")N={...P,kind:"mod",fabric:((ce=u.specs)==null?void 0:ce.fabric)??""};else if(u.category==="stand")N={...P,kind:"stand",height:(Q=u.specs)!=null&&Q.max_h?Math.min(2.2,u.specs.max_h):null};else return yn("Só luzes, câmaras, modificadores e tripés vão para o mapa.");v.push("juntar"),a.items.push(N),o.sel=N.id,gt(),C()}function pi(u,x,y){const R=hs(),P={id:ja(),kind:u,x:R.x,y:R.y,rot:0},N=u==="person"?{...P,name:y??s[0]??""}:u==="natural"?{...P,type:x,cct:x==="ceu"?7e3:x==="sol"?5600:6e3,intensity:100,notes:""}:{...P,piece:x,w:ji[x][1],h:ji[x][2]};v.push("juntar"),a.items.push(N),o.sel=N.id,gt(),C()}const tt=(u,x,y,R="text",P="")=>`<label class="mini">${x}<input data-k="${u}" type="${R}" value="${ge(y??"")}" ${P}></label>`,cn=(u,x)=>{const y=c.filter(N=>N.category==="stand"),R=y.filter(N=>{var I;return(((I=N.specs)==null?void 0:I.stand)||"light")===x}),P=y.filter(N=>!R.includes(N));return y.length?`<label class="mini">Tripé / suporte<select data-k="stand_id"><option value="">—</option>${[...R,...P].map(N=>`<option value="${N.id}" ${N.id===u.stand_id?"selected":""}>${ge(en(N))}</option>`).join("")}</select></label>`:""},En=(u,x,y)=>`${y!=null?`<option value="">${y}</option>`:""}${u.map(R=>`<option value="${R.id}" ${R.id===x?"selected":""}>${ge(en(R))}</option>`).join("")}`,Xt=u=>a.limit?[]:ma.map((x,y)=>({c:x,i:y})).filter(({c:x})=>{var y;return x.category==="modifier"&&u.includes((y=x.specs)==null?void 0:y.mod)&&!c.some(R=>R.category==="modifier"&&Nt(R.name)===Nt(x.name)&&Nt(R.brand)===Nt(x.brand))});function dn(u,x){var N,I;const y=((N=x==null?void 0:x.specs)==null?void 0:N.mod)||"frame";if(y==="flag")return"";const R=y==="bounce"?Up:y==="net"?Pu:Cu.filter(D=>!Pu.includes(D)),P=u.fabric??((I=x==null?void 0:x.specs)==null?void 0:I.fabric)??"";return`<label class="mini">${y==="bounce"?"Superfície":"Tela"}<select data-k="fabric">${R.map(D=>{const q=Ys(D);return`<option value="${ge(D)}" ${D===P?"selected":""}>${D?`${D}${q&&y!=="bounce"?` (−${String(q.stops).replace(".",",")})`:""}`:"—"}</option>`}).join("")}</select></label>`}function Yn(u,x,y,R,P){const N=Xt(P),I=E(u[x]),D=E(u.gear_id),q=(fe,Ee,Ke)=>`<option value="${Ee}" ${Ee===u[x]?"selected":""} ${Ke.ok||Ee===u[x]?"":"disabled"}>${ge(en(fe))} — ${ge(Ke.ok?Iu(fe):Ke.why)}${Ke.ok&&Ke.adapter?" (com adaptador)":""}</option>`,Y=[...R.map(fe=>({g:fe,v:fe.id})),...N.map(({c:fe,i:Ee})=>({g:fe,v:`cat:${Ee}`,cat:!0}))].map(fe=>({...fe,f:ae(u,x,fe.g)})),ce=Y.filter(fe=>fe.f.ok||fe.v===u[x]),Q=Y.filter(fe=>!fe.f.ok&&fe.v!==u[x]),se=ce.filter(fe=>!fe.cat),te=ce.filter(fe=>fe.cat),xe=I&&ae(u,x,I),ue=D?en(D):"esta luz";return`<label class="mini">${y}<select data-k="${x}"><option value="">${Y.length?"Nenhum":"Nenhum no equipamento"}</option>${se.map(fe=>q(fe.g,fe.v,fe.f)).join("")}${te.length?`<optgroup label="Catálogo geral (entra na lista)">${te.map(fe=>q(fe.g,fe.v,fe.f)).join("")}</optgroup>`:""}${Q.length?`<optgroup label="Não encaixa em ${ge(ue)}">${Q.map(fe=>q(fe.g,fe.v,fe.f)).join("")}</optgroup>`:""}</select></label>
      ${I&&xe&&!xe.ok?`<p class="lm-warn small" data-nofit="${x}">${ge(en(I))} não encaixa em ${ge(ue)}: ${ge(xe.why)}.</p>`:""}
      ${I?xe!=null&&xe.ok&&xe.why?`<p class="small muted lm-modfx">${ge(xe.why)}</p>`:"":!se.length&&a.limit?`<p class="small muted lm-modfx">${R.length?"Nada da lista encaixa nesta luz":"Só a lista de equipamento"}: <button type="button" class="link-btn small" data-addmod="${x}">juntar do catálogo…</button></p>`:""}`}function la(u,x){var P;const y=((P=x.m)==null?void 0:P.kind)==="fresnel"?{sp:x.m.sp,fl:x.m.fl,def:25}:!x.m&&x.F?{sp:x.F.sp,fl:x.F.fl,def:Ac(x.g,x.s).beam}:null;if(!y)return"";const R=Math.round(Nl(u,y,y.def));return`<label class="mini lm-range">Spot / flood <b data-out="spot">${R}°</b><input data-k="spot" type="range" min="${y.sp}" max="${y.fl}" step="1" value="${R}"></label><p class="small muted lm-spotx"><span>spot ${y.sp}°</span><span>flood ${y.fl}°</span></p>`}function op(u){var q,Y;const x=((q=u.look)==null?void 0:q.k)==="m"?"m":"f",y=Uo(`<h2>Cara a partir de uma foto</h2>
      <p class="muted small">Uma foto de frente, com a cara inteira, expressão neutra e boa luz. A foto não sai do teu computador: o MediaPipe (Google, gratuito) encontra os pontos da cara aqui no browser e no mapa só ficam as proporções. Fica parecido, não é um scan.</p>
      <label class="btn ghost lm-fp-pick">${Wt.image} Escolher foto<input type="file" accept="image/*" data-fpfile class="vh"></label>
      <div class="lm-fp-out" data-fpout></div>
      <div class="row end lm-fp-acts"><button type="button" class="btn ghost" data-close>Cancelar</button><button type="button" class="btn primary" data-fpok disabled>Usar esta cara</button></div>`,{wide:!0});let R=null,P=((Y=u.look)==null?void 0:Y.fs)??1;const N=y.el.querySelector("[data-fpout]"),I=y.el.querySelector("[data-fpok]"),D=()=>{const{canvas:ce,lm:Q}=R,se=Q.map($t=>$t[0]*ce.width),te=Q.map($t=>$t[1]*ce.height),xe=Math.min(...se),ue=Math.max(...se),fe=Math.min(...te),Ee=Math.max(...te),Ke=.25*Math.max(ue-xe,Ee-fe),Rt=Math.max(0,xe-Ke),dt=Math.max(0,fe-Ke),Vt=Math.min(ce.width-Rt,ue-xe+2*Ke),Qt=Math.min(ce.height-dt,Ee-fe+2*Ke),Mt=320/Math.max(Vt,Qt),Dt=document.createElement("canvas");Dt.width=Math.round(Vt*Mt),Dt.height=Math.round(Qt*Mt),Dt.className="lm-fp-img";const an=Dt.getContext("2d");an.drawImage(ce,Rt,dt,Vt,Qt,0,0,Dt.width,Dt.height),an.fillStyle="#7CF2C8",US.forEach($t=>{an.beginPath(),an.arc((se[$t]-Rt)*Mt,(te[$t]-dt)*Mt,2.2,0,Math.PI*2),an.fill()});const Gn=Jf(R.fp,x);N.innerHTML=`<div class="lm-fp-res"><div data-fpimg></div><div class="lm-fp-txt">
          <p><b>Cara encontrada.</b> ${Gn.length?`Nota-se: ${ge(Gn.join(", "))}.`:"Proporções perto da pessoa base."}</p>
          ${R.warn.map($t=>`<p class="lm-warn">${ge($t)}</p>`).join("")}
          <label class="mini lm-range">Força <b data-fpsv>${Math.round(P*100)}%</b><input type="range" min="0.3" max="1.6" step="0.1" value="${P}" data-fps></label>
          <p class="small muted">Menos de 100% fica mais perto da pessoa base; mais de 100% carrega nas diferenças.</p></div></div>`,N.querySelector("[data-fpimg]").appendChild(Dt),N.querySelector("[data-fps]").addEventListener("input",$t=>{P=+$t.target.value,N.querySelector("[data-fpsv]").textContent=`${Math.round(P*100)}%`}),I.disabled=!1};y.el.querySelector("[data-fpfile]").addEventListener("change",async ce=>{var se;const Q=(se=ce.target.files)==null?void 0:se[0];if(Q){I.disabled=!0,N.innerHTML='<p class="muted">A procurar a cara… (a primeira vez demora uns segundos)</p>';try{if(R=await FS(Q,x),R.error){N.innerHTML=`<p class="lm-warn">${ge(R.error)}</p>`,R=null;return}D()}catch(te){R=null,N.innerHTML=`<p class="lm-warn">${ge(te.message||"Não foi possível ler a foto.")}</p>`}}}),I.addEventListener("click",()=>{var ce;R&&(v.push("cara da foto"),u.look={...(ce=u.look)!=null&&ce.k?u.look:Rl(x),fp:R.fp,fs:Math.round(P*10)/10},y.close(),gt(),C(),yn("A montar a pessoa com a cara da foto…"))})}function lp(u){const x=u.look||{},y=(R,P)=>R.map(([N,I])=>`<option value="${ge(N)}" ${N===P?"selected":""}>${ge(I)}</option>`).join("");return`<details class="lm-more lm-look" ${x.k?"open":""}><summary>Aspeto no 3D${x.k?`: ${x.k==="f"?"mulher":"homem"}`:""}</summary>
      <label class="mini">Pessoa<select data-look="k">${y(OS,x.k||"")}</select></label>
      ${x.k?`<div class="lm-pair"><label class="mini">Idade<input data-look="age" type="number" min="5" max="90" step="1" value="${+x.age||30}"></label><label class="mini">Pele<select data-look="skin">${y(zS,x.skin||"clara")}</select></label></div>
      <div class="lm-pair"><label class="mini">Cabelo<select data-look="hair">${y(kS,x.hair||"")}</select></label><label class="mini">Cor<select data-look="hc">${y(BS,x.hc||"")}</select></label></div>
      <label class="mini">Roupa<select data-look="out">${y($S,x.out||"casual")}</select></label>
      <div class="lm-fpb">${Array.isArray(x.fp)?`<span>Cara de uma foto · ${Math.round((x.fs??1)*100)}%</span><button type="button" class="link-btn small" data-facephoto>Outra foto</button><button type="button" class="link-btn small" data-faceoff>Tirar</button>`:'<button type="button" class="btn ghost sm" data-facephoto>📷 Cara a partir de uma foto</button>'}</div>
      <p class="small muted">Montada no teu computador (a primeira vez demora uns segundos). Dados abertos do MakeHuman (CC0).</p>`:'<p class="small muted">O manequim é o mais leve. Mulher e homem são pessoas realistas, com cabelo e roupa.</p>'}
    </details>`}function zn(){var I,D,q,Y,ce,Q,se,te,xe,ue,fe,Ee,Ke,Rt,dt,Vt,Qt,Mt,Dt,an,Gn,$t;const u=a.items.find(ve=>ve.id===o.sel),x=i.querySelector("[data-props]");if(x.hidden=!u,((u==null?void 0:u.id)||null)!==oe&&(oe=(u==null?void 0:u.id)||null,u&&Me("props")),!u){x.innerHTML='<h3 class="h3">Como funciona</h3><ul class="lm-help"><li>Junta luzes, câmaras e frames a partir do <b>Equipamento</b> à esquerda.</li><li>Arrasta para mover; a bolinha azul roda (Shift = livre).</li><li>Setas movem 10 cm (Shift: 50 cm).</li><li><kbd>Delete</kbd> apaga · <kbd>Ctrl</kbd>+<kbd>D</kbd> duplica · <kbd>Ctrl</kbd>+<kbd>Z</kbd> desfaz.</li><li>Roda do rato aproxima; arrastar o fundo move o mapa.</li></ul>';return}let y="",R="";if(u.kind==="light"){const ve=O(u),Fe=ve.s,je=Fe.cct&&Fe.cct[0]===Fe.cct[1],st=c.filter(Yt=>{var Cn;return Yt.category==="modifier"&&Rh.includes((Cn=Yt.specs)==null?void 0:Cn.mod)}),kt=c.filter(Yt=>{var Cn;return Yt.category==="modifier"&&pa.includes((Cn=Yt.specs)==null?void 0:Cn.mod)});R=ve.g?"":'<p class="lm-warn">Esta luz não está no equipamento do projeto. Escolhe uma da lista:</p>',y=`<label class="mini lm-gearsel" title="Aparelho"><select data-k="gear_id" aria-label="Aparelho">${En(c.filter(Yt=>Yt.category==="light"),u.gear_id,ve.g?null:"— escolher —")}</select></label>${ve.g?`<p class="lm-gearspec">${ge(xi(ve.g))}</p>`:""}
        <label class="mini lm-range">Intensidade <b data-out="intensity">${Math.round(+u.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" step="1" value="${+u.intensity||0}"></label>
        ${Fe.color==="rgb"?`<div class="lm-pair"><label class="mini">Cor RGB<input data-k="rgb" type="color" value="${ge(u.rgb||"#ffffff")}"></label><button type="button" class="btn ghost sm" data-norgb ${u.rgb?"":"hidden"}>Usar temperatura</button></div>`:""}
        ${je?`<p class="small muted">Temperatura fixa: ${Fe.cct[0]}K</p>`:`<label class="mini lm-range">Temperatura <b data-out="cct">${ve.cct}K</b><input data-k="cct" type="range" min="${((I=Fe.cct)==null?void 0:I[0])||2e3}" max="${((D=Fe.cct)==null?void 0:D[1])||1e4}" step="50" value="${ve.cct}"></label>`}
        <div class="lm-pair"><label class="mini">Gelatina<select data-k="gel">${So.map(([Yt,Cn])=>`<option value="${ge(Yt)}" ${Yt===(u.gel||"")?"selected":""}>${Cn}</option>`).join("")}</select></label>
        <label class="mini">Difusão<select data-k="diff">${Cu.filter(Yt=>!/negativo|ultrabounce/i.test(Yt)).map(Yt=>{const Cn=Ys(Yt);return`<option value="${ge(Yt)}" ${Yt===(u.diff||"")?"selected":""}>${Yt?`${Yt} (−${String(Cn.stops).replace(".",",")})`:"Sem difusão"}</option>`}).join("")}</select></label></div>
        ${Yn(u,"mod_id","Modificador",st,Rh)}
        ${la(u,ve)}
        ${Yn(u,"acc_id","Acessório",kt,pa)}
        <div class="lm-pair">${tt("height","Altura (m)",u.height,"number",'step="0.1" min="0"')}${tt("tilt","Inclinação (°)",u.tilt,"number",'step="5" min="-90" max="90"')}</div>
        <p class="lm-read" data-read></p>
        <details class="lm-more" ${u.dmx||u.notes||u.battery||u.stand_id?"open":""}><summary>Tripé, DMX e notas</summary>
          ${cn(u,"light")}
          <div class="lm-pair">${tt("dmx","Canal DMX",u.dmx,"text",'placeholder="ex: U1 / 101"')}${Fe.battery?`<label class="check mini-check"><input type="checkbox" data-k="battery" ${u.battery?"checked":""}> A bateria</label>`:""}</div>
          ${tt("notes","Notas",u.notes)}
        </details>`}if(u.kind==="camera"){const ve=E(u.gear_id),Fe=E(u.lens_id),je=Fe?fa(Fe):null;R=ve?`<p class="lm-gear"><b>${ge(en(ve))}</b><small>${ge(xi(ve))}</small></p>`:'<p class="lm-warn">Esta câmara não está no equipamento. Escolhe uma da lista:</p>';const st=c.filter(kt=>kt.category==="lens");y=`${gp(u)}<label class="mini">Câmara<select data-k="gear_id">${En(c.filter(kt=>kt.category==="camera"),u.gear_id,ve?null:"— escolher —")}</select></label>
        ${u.shot_id&&f(u.shot_id)?"":tt("code","Plano / câmara",u.code,"text",'placeholder="ex: 5.1 ou A-cam"')}
        <label class="mini">Objetiva<select data-k="lens_id">${En(st,u.lens_id,st.length?"— escolher —":"Nenhuma no equipamento")}</select></label>
        ${je&&je.length?`<label class="mini">Focal<select data-k="focal">${je.map(kt=>`<option value="${kt}" ${+kt==+u.focal?"selected":""}>${kt} mm</option>`).join("")}</select></label>`:tt("focal",`Focal (mm)${(q=Fe==null?void 0:Fe.specs)!=null&&q.zoom?` · ${Fe.specs.zoom[0]}–${Fe.specs.zoom[1]}`:""}`,u.focal,"number",`min="${((ce=(Y=Fe==null?void 0:Fe.specs)==null?void 0:Y.zoom)==null?void 0:ce[0])||4}" max="${((se=(Q=Fe==null?void 0:Fe.specs)==null?void 0:Q.zoom)==null?void 0:se[1])||1200}"`)}
        ${cn(u,"camera")}
        <div class="lm-pair">${tt("height","Altura (m)",u.height,"number",'step="0.1" min="0"')}${tt("tilt","Inclinação (°)",u.tilt,"number",'step="5" min="-90" max="90"')}</div>
        ${cp(u)}
        ${a.items.some(kt=>kt.kind==="person")?`<label class="mini">Segue<select data-k="aim"><option value="">Ninguém (direção fixa)</option>${a.items.filter(kt=>kt.kind==="person").map(kt=>`<option value="${kt.id}" ${kt.id===u.aim?"selected":""}>${ge(kt.name||"Pessoa")}</option>`).join("")}</select></label>`:""}
        <p class="lm-read" data-read></p>${pu(u)}
        <button type="button" class="btn ghost sm" data-view>${o.viewCam===u.id?"Esconder a vista da câmara":"Ver a vista da câmara"}</button>`}if(u.kind==="stand"){const ve=E(u.gear_id);R=ve?`<p class="lm-gear"><b>${ge(en(ve))}</b><small>${ge(xi(ve))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',y=`<label class="mini">Tripé / suporte<select data-k="gear_id">${En(c.filter(Fe=>Fe.category==="stand"),u.gear_id,ve?null:"— escolher —")}</select></label>${tt("height","Altura (m)",u.height,"number",'step="0.1" min="0"')}${tt("notes","Notas (ex: com bandeira 24x36)",u.notes)}`}if(u.kind==="mod"){const ve=E(u.gear_id);R=ve?`<p class="lm-gear"><b>${ge(en(ve))}</b><small>${ge(xi(ve))}</small></p>`:'<p class="lm-warn">Não está no equipamento.</p>',y=`<label class="mini">Peça<select data-k="gear_id">${En(c.filter(Fe=>{var je;return Fe.category==="modifier"&&Ch.includes((je=Fe.specs)==null?void 0:je.mod)}),u.gear_id,ve?null:"— escolher —")}</select></label>
        ${cn(u,"light")}
        ${dn(u,ve)}<p class="lm-read" data-read></p>${tt("notes","Notas",u.notes)}`}u.kind==="natural"&&(y=`<label class="mini">Tipo<select data-k="type">${Object.entries(Vs).map(([ve,Fe])=>`<option value="${ve}" ${ve===u.type?"selected":""}>${Fe}</option>`).join("")}</select></label>${u.type==="sol"&&u.auto?`<p class="small muted">Segue o <button type="button" class="link-btn small" data-opensun>Sol (onde e quando)</button>: ${ge(((te=a.sun)==null?void 0:te.time)||"")}, ${u.elev}° de altura, ${Sn(+u.lux||0)}. Muda a hora lá.</p>`:u.type==="sol"?`<label class="mini lm-range">Altura do sol <b data-out="elev">${u.elev??35}°</b><input data-k="elev" type="range" min="2" max="90" step="1" value="${u.elev??35}"></label>`:""}
      <label class="mini lm-range">Temperatura <b data-out="cct">${+u.cct||5600}K</b><input data-k="cct" type="range" min="2000" max="12000" step="100" value="${+u.cct||5600}"></label>
      <label class="mini lm-range">Força <b data-out="intensity">${Math.round(+u.intensity||0)}%</b><input data-k="intensity" type="range" min="0" max="100" value="${+u.intensity||0}"></label>${tt("notes","Notas (hora, direção…)",u.notes)}`),u.kind==="person"&&(y=`<label class="mini">Nome<input data-k="name" list="lm-chars" value="${ge(u.name||"")}"><datalist id="lm-chars">${s.map(ve=>`<option value="${ge(ve)}">`).join("")}</datalist></label>${hp(u)}${lp(u)}<div class="lm-read lm-luz" data-read></div>${pu(u)}`),u.kind==="set"&&(y=`<label class="mini">Peça<select data-k="piece">${Object.entries(ji).map(([ve,Fe])=>`<option value="${ve}" ${ve===u.piece?"selected":""}>${Fe[0]}</option>`).join("")}</select></label><div class="lm-pair">${tt("w","Largura (m)",u.w,"number",'step="0.1" min="0.1"')}${tt("h","Profundidade (m)",u.h,"number",'step="0.05" min="0.05"')}</div><div class="lm-pair">${tt("ht","Altura (m)",Math.round((ki(u)[1]-ki(u)[0])*100)/100,"number",'step="0.05" min="0.01"')}${tt("base","Do chão (m)",ki(u)[0],"number",'step="0.05" min="0"')}</div><div class="lm-pair">${tt("name","Nome",u.name,"text",`placeholder="${ge(((xe=ji[u.piece])==null?void 0:xe[0])||"")}"`)}${u.piece==="janela"||u.piece==="vao"?"":tt("col","Cor",Il(u)||((ue=ha[u.mat])==null?void 0:ue.col)||"#808080","color")}</div>${u.piece==="janela"||u.piece==="vao"?"":`<label class="mini">Material<select data-k="mat"><option value="">Simples</option>${Object.entries(ha).map(([ve,Fe])=>`<option value="${ve}" ${ve===u.mat?"selected":""}>${Fe.l}</option>`).join("")}</select></label>`}${u.piece==="parede"?`<label class="mini">Chão da sala (3D)<select data-floor><option value="">Simples</option>${Lp.map(ve=>`<option value="${ve}" ${a.items.some(Fe=>Fe.chao===ve)?"selected":""}>${ha[ve].l}</option>`).join("")}</select></label>`:""}`);const P={light:"Luz",camera:"Câmara",person:"Pessoa",set:"Décor",mod:"Modificador",natural:"Luz natural",stand:"Tripé / suporte"}[u.kind];x.innerHTML=`<h3 class="h3">${P} <span class="muted">${ge(G()[u.id]||"")}</span></h3>${R}${y}${tt("rot","Rotação (°)",Math.round(u.rot||0),"number",'step="5"')}
      <div class="row"><button type="button" class="btn ghost" data-dup>Duplicar</button><button type="button" class="btn ghost danger-text" data-del>${Wt.trash} Apagar</button></div>`;const N=()=>{var Fe,je;const ve=x.querySelector("[data-read]");if(ve){if(u.kind==="light"){const st=O(u);ve.innerHTML=`<span><b>${st.s.color==="rgb"&&u.rgb?"RGB":`${st.k}K`}</b> efetivos${u.gel&&Ks(u.gel)[2]?` (com ${ge(u.gel)})`:""}</span><span>Feixe <b>${st.beam>=300?"360°":Math.round(st.beam)+"°"}</b></span><span>Consumo <b>${Math.round(st.draw)} W</b>${st.watts?` de ${st.watts}`:""}${u.battery?" · bateria":""}</span>${Ks(u.gel)[3]?`<span>−${Ks(u.gel)[3]} stop${Ks(u.gel)[3]>1?"s":""} (ND)</span>`:""}`}if(u.kind==="camera"){const st=E(u.gear_id),kt=E(u.lens_id),Yt=((Fe=st==null?void 0:st.specs)==null?void 0:Fe.sensor_w)||24.89,Cn=((je=kt==null?void 0:kt.specs)==null?void 0:je.squeeze)||1,hn=2*Math.atan(Yt*Cn/(2*(+u.focal||35)))*180/Math.PI,gr=Co(u);ve.innerHTML=`<span>Campo horizontal <b>${hn.toFixed(1)}°</b></span><span>Sensor <b>${Yt} mm</b>${Cn>1?` · anamórfica ${Cn}x`:""}</span>${gr.framing?`<span>Daqui: <b>${ge(gr.framing)}</b>${gr.subject?` de ${ge(gr.subject)}`:""}</span>`:""}${mp(u,gr)}`}u.kind==="light"&&ve.insertAdjacentHTML("beforeend",pp(u)),u.kind==="person"&&(ve.innerHTML=fp(u)),u.kind==="mod"&&(ve.innerHTML=dp(u))}};N(),x.querySelectorAll("[data-k]").forEach(ve=>{ve.addEventListener("focus",()=>v.push("alterar"),{once:!0}),(ve.type==="range"||ve.type==="color")&&ve.addEventListener("pointerdown",()=>v.push("alterar"),{once:!0});const Fe=ve.tagName==="SELECT"||ve.type==="checkbox"?"change":"input";ve.addEventListener(Fe,async()=>{var Yt,Cn;const je=ve.dataset.k;let st=ve.type==="checkbox"?ve.checked:ve.type==="number"||ve.type==="range"?Number(ve.value):ve.value;if(["gear_id","mod_id","acc_id","lens_id","stand_id"].includes(je)){if(st=st||null,typeof st=="string"&&st.startsWith("cat:")){const hn=await At(ma[+st.slice(4)]);if(!hn){ve.value=u[je]||"";return}v.push("alterar"),u[je]=hn.id,gt(),C();return}if(st&&st!==u[je]){const hn=E(st);if(!await un(hn)){ve.value=u[je]||"";return}}}if(je==="focal"&&(st=Number(ve.value)),u[je]=st,je==="mat"&&(st?u.col=ha[st].col:delete u.mat),je==="piece"&&(u.w=ji[u.piece][1],u.h=ji[u.piece][2],delete u.ht,delete u.base),je==="gear_id"&&u.kind==="light"){const hn=(Yt=E(st))==null?void 0:Yt.specs;hn!=null&&hn.cct&&(u.cct=Oi(+u.cct||hn.cct[1],hn.cct[0],hn.cct[1])),delete u.type,delete u.temp,delete u.model,delete u.beam}if(je==="lens_id"){const hn=fa(E(st));hn!=null&&hn.length&&!hn.includes(+u.focal)&&(u.focal=hn[Math.min(2,hn.length-1)])}const kt=x.querySelector(`[data-out="${je}"]`);kt&&(kt.textContent=je==="cct"?`${st}K`:je==="spot"||je==="elev"?`${st}°`:`${Math.round(st)}%`),je==="rgb"&&((Cn=x.querySelector("[data-norgb]"))==null||Cn.removeAttribute("hidden")),["gear_id","mod_id","acc_id","lens_id","stand_id","piece","type"].includes(je)||ve.tagName==="SELECT"?gt():(rn(),N()),C()})}),(fe=x.querySelector("[data-norgb]"))==null||fe.addEventListener("click",()=>{v.push("alterar"),delete u.rgb,gt(),C()}),(Ee=x.querySelector("[data-floor]"))==null||Ee.addEventListener("change",ve=>{v.push("chão"),a.items.forEach(Fe=>{delete Fe.chao,delete Fe.chaoCol}),ve.target.value&&(u.chao=ve.target.value),gt(),C()}),(Ke=x.querySelector("[data-opensun]"))==null||Ke.addEventListener("click",()=>be(!0)),(Rt=x.querySelector("[data-facephoto]"))==null||Rt.addEventListener("click",()=>op(u)),(dt=x.querySelector("[data-faceoff]"))==null||dt.addEventListener("click",()=>{v.push("cara"),u.look&&(delete u.look.fp,delete u.look.fs),gt(),C()}),x.querySelectorAll("[data-look]").forEach(ve=>ve.addEventListener("change",()=>{var je,st;const Fe=ve.dataset.look;v.push("aspeto"),Fe==="k"?ve.value?u.look={...Rl(ve.value),...((je=u.look)==null?void 0:je.k)===ve.value?u.look:{},...u.look&&u.look.k!==ve.value?{age:u.look.age,skin:u.look.skin,hc:u.look.hc}:{},...Array.isArray((st=u.look)==null?void 0:st.fp)?{fp:u.look.fp,fs:u.look.fs}:{},k:ve.value}:delete u.look:u.look={...u.look||Rl("f"),[Fe]:Fe==="age"?Math.max(5,Math.min(90,Math.round(+ve.value||30))):ve.value},gt(),C()})),x.querySelectorAll("[data-addmod]").forEach(ve=>ve.addEventListener("click",()=>Lu(e,{cat:"modifier",onDone:async Fe=>{var je,st;c=await Oo(e.id),Fe&&Ih.concat(pa).includes((je=Fe.specs)==null?void 0:je.mod)&&(v.push("alterar"),u[ve.dataset.addmod==="acc_id"&&pa.includes((st=Fe.specs)==null?void 0:st.mod)?"acc_id":"mod_id"]=Fe.id,C()),gt()}}))),x.querySelectorAll("[data-ce]").forEach(ve=>ve.addEventListener("change",()=>{const Fe=ve.dataset.ce,je=Fe==="wb"&&ve.value==="auto"?"auto":Number(ve.value);v.push("exposição"),X(u,Fe,je),gt(),C()})),(Vt=x.querySelector("[data-mkshot]"))==null||Vt.addEventListener("click",ve=>{ve.currentTarget.disabled=!0,vp(u)}),(Qt=x.querySelector("[data-linkshot]"))==null||Qt.addEventListener("change",ve=>{ve.target.value&&yp(u,ve.target.value,ve.target)}),(Mt=x.querySelector("[data-unlink]"))==null||Mt.addEventListener("click",()=>{v.push("desligar plano"),delete u.shot_id,delete u.auto,gt(),C()}),(Dt=x.querySelector("[data-marks]"))==null||Dt.addEventListener("click",()=>{o.markFor=o.markFor===u.id?null:u.id,o.markFor&&o.anim&&mt(!0),V.classList.toggle("marking",!!o.markFor),V.focus({preventScroll:!0}),zn(),rn()}),x.querySelectorAll("[data-rmmark]").forEach(ve=>ve.addEventListener("click",()=>{v.push("tirar marca"),u.path.splice(+ve.dataset.rmmark,1),u.path.length||delete u.path,gt(),C()})),(an=x.querySelector("[data-clearpath]"))==null||an.addEventListener("click",()=>{v.push("tirar movimento"),delete u.path,delete u.after,delete u.wait,delete u.speed,a.items.forEach(ve=>{var Fe;((Fe=ve.after)==null?void 0:Fe.id)===u.id&&delete ve.after}),o.markFor=null,V.classList.remove("marking"),gt(),C()}),(Gn=x.querySelector("[data-view]"))==null||Gn.addEventListener("click",()=>{o.viewCam=o.viewCam===u.id?null:u.id,zn(),Dn()}),($t=x.querySelector("[data-after]"))==null||$t.addEventListener("change",ve=>{v.push("alterar");const[Fe,je]=ve.target.value.split(":");je?u.after={id:je,how:Fe}:delete u.after,gt(),C()}),x.querySelector("[data-dup]").addEventListener("click",uu),x.querySelector("[data-del]").addEventListener("click",du)}async function uu(){const u=a.items.find(y=>y.id===o.sel);if(!u)return;if(u.kind!=="camera")for(const y of["gear_id","mod_id","lens_id","stand_id"]){const R=u[y]&&E(u[y]);if(R&&!await un(R))return}v.push("duplicar");const x={...JSON.parse(JSON.stringify(u)),id:ja(),x:u.x+.6,y:u.y+.6};x.kind==="camera"&&(x.code="",delete x.shot_id,delete x.auto),a.items.push(x),o.sel=x.id,x.kind==="camera"&&(o.viewCam=x.id),gt(),C()}function du(){const u=a.items.find(y=>y.id===o.sel),x=(u==null?void 0:u.shot_id)&&f(u.shot_id);v.push("apagar"),a.items=a.items.filter(y=>y.id!==o.sel),a.items.forEach(y=>{var R;y.aim===o.sel&&delete y.aim,((R=y.after)==null?void 0:R.id)===o.sel&&delete y.after}),o.viewCam===o.sel&&(o.viewCam=null),o.markFor===o.sel&&(o.markFor=null),o.sel=null,gt(),C(),x&&yn(`O plano ${x.code||""} continua na shotlist.`)}const hu=u=>{var x,y;return`${u.focal||"?"}mm${(+((y=(x=E(u.lens_id))==null?void 0:x.specs)==null?void 0:y.squeeze)||1)>1?" anamórfica":""}`},Co=u=>{const x=_(xa(a.items,0));return zu(x.find(y=>y.id===u.id)||u,x,{G:E,sensors:Rr,labels:G(),W:320})},fu=()=>{var u;return a.scene_id||a.shot_id&&((u=f(a.shot_id))==null?void 0:u.scene_id)||null};function cp(u){const x=me(u),y=u.expo||{},R=(P,N,I)=>`<label class="mini">${I}<select data-ce="${P}">${N.map(([D,q])=>`<option value="${D}" ${String(D)===String(x[P])?"selected":""}>${q}</option>`).join("")}</select></label>`;return`<div class="lm-camexpo"><span class="lm-camexpo-h">Exposição${Object.keys(y).length?"":" <small>(a do mapa)</small>"}</span>
      <div class="lm-pair">${R("t",Cl.map(P=>[P,`T${P}`]),"Diafragma")}${R("iso",[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].map(P=>[P,`ISO ${P}`]).concat(up(x.iso)),"ISO")}</div>
      <div class="lm-pair">${R("nd",it.map(([P,N])=>[P,P?`ND ${N}`:"Sem ND"]),"ND")}${R("wb",Pl,"Balanço de brancos")}</div></div>`}const up=u=>[100,200,400,640,800,1250,1600,2500,3200,4e3,6400,12800].includes(+u)?[]:[[u,`ISO ${u}`]];function dp(u){var q;const x=E(u.gear_id);if(!x)return"";const y=ee(),R=re||Ge(y),P=Ne(y),N=R.bounces.find(Y=>Y.id===u.id),I=y.filter(Y=>Y.kind==="person").map(Y=>({q:Y,part:Le(Y,R,P).parts.find(ce=>ce.id===u.id)})).filter(Y=>Y.part&&Y.part.E>=1).sort((Y,ce)=>ce.part.E-Y.part.E),D=Iu({...x,specs:{...x.specs,fabric:u.fabric??((q=x.specs)==null?void 0:q.fabric)}});return`<span>${ge(D)}</span>${N?`<span>Recebe <b>${Sn(Math.max(...N.E))}</b></span>`:""}${I.length?`<span>Na cara: ${I.map(Y=>`${ge(Y.q.name||"Pessoa")} <b>${Sn(Y.part.E)}</b>`).join(" · ")}</span>`:""}`}function hp(u){const x=M(u.name);return`${tt("h","Altura (m)",+u.h>0?u.h:"","number",`step="0.01" min="0.5" max="2.5" placeholder="${x?String(x).replace(".",","):"1,75"}"`)}
      <p class="small muted lm-hgt">${+u.h>0?`Só neste mapa.${x?` Na ficha: ${b(x)}.`:""}`:x?`Da ficha de figurino de ${ge(u.name)}: <b>${b(x)}</b>.`:"Sem altura na ficha da personagem (Figurino › Medidas): conta 1,75 m."}</p>`}function fp(u){const x=ee(),y=x.find(Y=>Y.id===u.id),R=Ne(x),P=re||Ge(x),N=Le(y,P,R),I=me(),D=G();if(!(N.E>0))return`<span class="lm-luz-h">Luz na cara</span><span>Não chega luz nenhuma a ${ge(u.name||"esta pessoa")}.</span>`;const q=N.parts[0].E;return`<span class="lm-luz-h">Luz na cara <small>a ${Ie(y).toLocaleString("pt-PT")} m${R?`, virada para ${ge(D[R.id]||"a câmara")}`:""}</small></span>
      <span class="lm-luz-v"><b>${Sn(N.E)}</b><b>${Gs(N.N)}</b><em style="--c:${nt(N.rel)}">${Ui(N.rel)} face a T${I.t}</em></span>
      <span>${N.ratio?`Contraste <b>${Ze(N.ratio)}:1</b> (${Ui(Math.log2(N.ratio)).replace("+","")} stop${Math.log2(N.ratio)>1.17?"s":""}) · chave <b>${ge(Ft(N.key.id,D))}</b>`:`Só ${ge(Ft(N.key.id,D))} — sem enchimento`}</span>
      <ul class="lm-luz-p">${N.parts.slice(0,6).map(Y=>`<li><span>${ge(Ft(Y.id,D))}</span><i><i style="width:${Math.max(3,Y.E/q*100)}%"></i></i><b>${Sn(Y.E)}</b></li>`).join("")}</ul>`}function pp(u){const x=ee(),y=re||Ge(x),R=y.src.find(I=>I.id===u.id);if(!R)return"";const P=Ne(x),N=x.filter(I=>I.kind==="person").map(I=>({q:I,part:Le(I,y,P).parts.find(D=>D.id===u.id)})).filter(I=>I.part&&I.part.E>=1).sort((I,D)=>D.part.E-I.part.E);return`<span>No eixo <b>${Sn(R.I)}</b> a 1 m · ${Sn(R.I/9)} a 3 m <small>(${R.from==="ficha"?"ficha técnica":"estimado pelo consumo"})</small></span><span>${N.length?`Na cara: ${N.map(I=>`${ge(I.q.name||"Pessoa")} <b>${Sn(I.part.E)}</b>`).join(" · ")}`:"Não chega à cara de ninguém"}</span>`}function mp(u,x){var ce;const y=_(xa(a.items,0)),R=y.find(Q=>Q.id===u.id),P=x.subjectId&&y.find(Q=>Q.id===x.subjectId);if(!R||!P)return"";const N=Le(P,Ge(y),R),I=me(u),D=E(u.lens_id),q=parseFloat(String(((ce=D==null?void 0:D.specs)==null?void 0:ce.tstop)||"").replace(",",".").replace(/^[^\d]*/,"")),Y=N.E>0&&q>0&&N.N<q*.95;return`<span>Exposição de ${ge(P.name||"Pessoa")}: <b>${N.E>0?Gs(N.N):"sem luz"}</b>${N.E>0?` (${Sn(N.E)} · ISO ${I.iso})`:""}</span>${Y?`<span class="danger-text">A objetiva só abre a T${q}: falta ${Ui(2*Math.log2(q/N.N)).replace("+","")} stop de luz</span>`:""}`}function gp(u){var N;const x=u.shot_id&&f(u.shot_id);if(x)return`<div class="lm-plan"><div class="row between"><a class="chip" href="${r}/plano/${x.id}">${Wt.camera} Plano ${ge(x.code||"")}</a><button type="button" class="link-btn small" data-unlink title="A câmara deixa de estar ligada a este plano (o plano continua na shotlist)">Desligar</button></div>
      <p class="small muted">A lente${(N=u.path)!=null&&N.length?", o travelling":""} e o enquadramento estimado passam para o plano. O que escreveres à mão no plano não muda.</p></div>`;const y=new Set(a.items.filter(I=>I.kind==="camera"&&I.shot_id).map(I=>I.shot_id)),R=fu(),P=l.filter(I=>!y.has(I.id)&&(!R||I.scene_id===R));return`<div class="lm-plan"><button type="button" class="btn primary sm" data-mkshot>${Wt.plus} Criar plano na shotlist</button>
      ${P.length?`<label class="mini">Ou ligar a um plano que já existe<select data-linkshot><option value="">— escolher —</option>${P.map(I=>`<option value="${I.id}">${ge(I.code||"Plano")}${I.description?" · "+ge(String(I.description).slice(0,40)):""}</option>`).join("")}</select></label>`:""}</div>`}function pu(u){var R;const x=((R=u.path)==null?void 0:R.length)||0,y=o.markFor===u.id;return`<div class="lm-mov"><span class="lm-mov-h">Movimento${x?` <span class="muted">· ${Cc(u).toLocaleString("pt-PT",{maximumFractionDigits:1})} m${u.kind==="camera"?" de travelling":""}</span>`:""}</span>
      ${x?_p(u):""}
      ${x?`<ol class="lm-marks">${u.path.map((P,N)=>`<li>Marca ${N+2}<button type="button" class="icon-btn sm" data-rmmark="${N}" aria-label="Tirar a marca ${N+2}">${Wt.close}</button></li>`).join("")}</ol>`:""}
      <div class="row wrap-gap"><button type="button" class="btn ${y?"primary":"ghost"} sm" data-marks aria-pressed="${y}">${y?"Acabar de marcar":x?"Juntar marcas":"Marcar movimento"}</button>${x?'<button type="button" class="btn ghost sm" data-clearpath>Tirar o movimento</button>':""}</div>
      ${y?`<p class="small lm-markhint">Clica no mapa onde ${u.kind==="camera"?"a câmara":ge(u.name||"a pessoa")} vai a seguir. Esc acaba.</p>`:x?'<p class="small muted">Arrasta as marcas para as mudar. "Movimento", em baixo, mostra tudo a andar ao mesmo tempo.</p>':""}</div>`}function _p(u){var N;const x=Cr(a.items),y=x.map.get(u.id)||{start:0,dur:0},R=a.items.filter(I=>{var D;return I.id!==u.id&&((D=I.path)==null?void 0:D.length)}),P=(N=u.after)!=null&&N.id&&R.some(I=>I.id===u.after.id)?`${u.after.how}:${u.after.id}`:"";return`<div class="lm-pair"><label class="mini">Começa<select data-after><option value="">No início</option>${R.map(I=>`<option value="end:${I.id}" ${P===`end:${I.id}`?"selected":""}>Depois de ${ge($e(I))}</option><option value="start:${I.id}" ${P===`start:${I.id}`?"selected":""}>Com ${ge($e(I))}</option>`).join("")}</select></label>${tt("wait","Espera (s)",u.wait||0,"number",'step="0.5" min="0"')}</div>
      <label class="mini">Velocidade<select data-k="speed">${Object.entries(Yp).map(([I,D])=>`<option value="${I}" ${(u.speed||"normal")===I?"selected":""}>${D}</option>`).join("")}</select></label>
      <p class="small muted">Anda de ${Te(y.start)} a ${Te(y.start+y.dur)}.</p>`}function xp(){return new Promise(u=>{let x=!1;const y=P=>{x||(x=!0,u(P))},R=Uo(`<h2>De que cena é este plano?</h2><form class="stack"><div class="field"><label for="lmsc">Cena</label><select id="lmsc">${d.map(P=>`<option value="${P.id}">${ge([P.number,P.heading].filter(Boolean).join(" · ")||"Cena")}</option>`).join("")}<option value="">Sem cena</option></select></div>
        <p class="muted small">O mapa fica ligado a esta cena: as outras câmaras também criam planos nela.</p><div class="row end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary">Criar plano</button></div></form>`,{onClose:()=>y(void 0)});R.el.querySelector("form").addEventListener("submit",P=>{P.preventDefault(),y(R.el.querySelector("#lmsc").value||null),R.close()})})}async function vp(u){var xe,ue,fe;let x=fu();if(!x&&d.length){const Ee=await xp();if(Ee===void 0)return zn();x=Ee,Ee&&(a.scene_id=Ee)}const y=d.find(Ee=>Ee.id===x),R=new Set(l.map(Ee=>String(Ee.code||"").trim())),P=l.filter(Ee=>(Ee.scene_id||null)===(x||null));let N=P.length+1,I;do I=y!=null&&y.number?`${y.number}.${N}`:String(N),N++;while(R.has(I));const D=Co(u),q=hu(u),Y=(xe=u.path)!=null&&xe.length?"Travelling":u.aim&&((fe=(ue=a.items.find(Ee=>Ee.id===u.aim))==null?void 0:ue.path)!=null&&fe.length)?"Panorâmica":"",ce=[...new Set(D.inFrame.map(Ee=>{var Ke;return(Ke=h.find(Rt=>Rt.name===Ee))==null?void 0:Ke.id}).filter(Boolean))],Q=Math.max(0,...P.map(Ee=>+Ee.position||0))+1,{data:se,error:te}=await Tn.from("shots").insert({project_id:e.id,scene_id:x,code:I,position:Q,lens:q,framing:D.framing||"",movement:Y,lightmap_id:t.id,cast_ids:ce}).select().single();if(te)return yn(te.message),zn();l.push(se),v.push("ligar plano"),u.shot_id=se.id,u.code=I,u.auto={lens:q,framing:D.framing||"",movement:Y},gt(),clearTimeout(L),L=setTimeout(()=>S.write(),300),yn(`Plano ${I} criado na shotlist${D.framing?` (${D.framing.toLowerCase()}, ${q})`:""}.`)}async function yp(u,x,y){const R=f(x);if(R){if(R.lightmap_id&&R.lightmap_id!==t.id&&!await Fo(`O plano ${R.code||""} já tem outro mapa de luz. Passa a abrir este?`,"Ligar")){y&&(y.value="");return}if(v.push("ligar plano"),u.shot_id=x,u.code=R.code||u.code,u.auto={},R.lightmap_id!==t.id){const{error:P}=await Tn.from("shots").update({lightmap_id:t.id}).eq("id",x);P?yn(P.message):R.lightmap_id=t.id}gt(),C()}}let Lo;function Mp(){clearTimeout(Lo),a.items.some(u=>u.kind==="camera"&&u.shot_id)&&(Lo=setTimeout(Sp,1500))}async function Sp(){var x,y,R;let u=!1;for(const P of a.items.filter(N=>N.kind==="camera"&&N.shot_id)){const N=f(P.shot_id);if(!N)continue;const I=P.aim&&((y=(x=a.items.find(ce=>ce.id===P.aim))==null?void 0:x.path)==null?void 0:y.length),D={lens:hu(P),framing:Co(P).framing||"",movement:(R=P.path)!=null&&R.length?"Travelling":I?"Panorâmica":""},q={...P.auto||{}},Y={};for(const ce of["lens","framing","movement"]){const Q=D[ce],se=N[ce]||"";if(Q===se){(q[ce]||"")!==Q&&(q[ce]=Q,u=!0);continue}(!se||se===q[ce])&&(Y[ce]=Q,q[ce]=Q,u=!0)}if(P.auto=q,Object.keys(Y).length){const{error:ce}=await Tn.from("shots").update({...Y,updated_at:new Date().toISOString()}).eq("id",N.id);if(ce){yn(ce.message);continue}Object.assign(N,Y)}}u&&S.write()}function mu(u){const x=a.items.filter(N=>N.kind==="light"),y=a.items.filter(N=>N.kind==="camera"),R=a.items.filter(N=>N.kind==="natural"),P=a.items.filter(N=>N.kind==="mod");return[...y.map(N=>{const I=E(N.gear_id),D=E(N.lens_id);return{lab:u[N.id],color:"#1E2AD4",what:I?en(I):"Câmara (fora da lista)",how:[D?en(D):"",N.focal?`${N.focal}mm`:"",N.height?`altura ${N.height} m`:"",N.tilt?`tilt ${N.tilt}°`:"",E(N.stand_id)?en(E(N.stand_id)):""].filter(Boolean).join(" · "),notes:""}}),...x.map(N=>{const I=O(N);return{lab:u[N.id],color:I.color,what:I.g?en(I.g):`${N.type||"Luz"} (fora da lista)`,how:[`${Math.round(+N.intensity||0)}%`,I.s.color==="rgb"&&N.rgb?"RGB "+N.rgb:`${I.k}K`,N.gel,N.diff,I.mod?en(I.mod):"",I.beam>=300?"360°":Math.round(I.beam)+"°",N.height?`h ${N.height} m`:"",N.tilt?`tilt ${N.tilt}°`:"",N.dmx?`DMX ${N.dmx}`:"",N.battery?"bateria":"",E(N.stand_id)?en(E(N.stand_id)):""].filter(Boolean).join(" · "),notes:N.notes||""}}),...R.map(N=>({lab:u[N.id],color:Qa(+N.cct||5600),what:Vs[N.type]||"Luz natural",how:`${N.cct||5600}K · ${Math.round(+N.intensity||0)}%`,notes:N.notes||""})),...P.map(N=>{var D;const I=E(N.gear_id);return{lab:"",color:"#cfd3e0",what:I?en(I):"Frame (fora da lista)",how:N.fabric||((D=I==null?void 0:I.specs)==null?void 0:D.fabric)||"",notes:N.notes||""}})]}function gu(){const u=a.items.filter(D=>D.kind==="light").map(O),x=a.items.filter(D=>D.kind==="light"),y=u.filter((D,q)=>!x[q].battery),R=y.reduce((D,q)=>D+q.draw,0),P=y.reduce((D,q)=>D+q.watts,0),N=u.length-y.length,I=c.filter(D=>{var q;return D.category==="power"&&((q=D.specs)==null?void 0:q.capacity_w)}).reduce((D,q)=>D+q.specs.capacity_w*(q.qty||1),0);return{now:R,max:P,amps:P/230,circuits:Math.max(1,Math.ceil(P/3680)),bat:N,cap:I}}function bp(){const u=_(xa(a.items,0)),x=u.filter(D=>D.kind==="person"),y=Ge(u);if(!x.length||!y.src.length)return null;const R=Ne(u),P=me(),N=G(),I=+P.shutter/360/(+P.fps||25);return{line:`ISO ${P.iso} · ${P.fps} fps · ${P.shutter}° (1/${Math.round(1/I)} s)${+P.nd?` · ND ${(P.nd*.3).toFixed(1)}`:""} · a trabalhar a T${P.t}, a cara precisa de ${Sn(es(+P.t,P))}${R?` · fotómetro virado para ${N[R.id]||"a câmara"}`:""}. Valores aproximados.`,rows:x.map(D=>{const q=Le(D,y,R);return{name:D.name||"Pessoa",lux:q.E>0?Sn(q.E):"sem luz",t:q.E>0?Gs(q.N):"—",rel:Number.isFinite(q.rel)?`${Ui(q.rel)} face a T${P.t}`:"",more:[q.ratio?`contraste ${Ze(q.ratio)}:1`:"",q.key?`chave ${Ft(q.key.id,N)}`:""].filter(Boolean).join(" · ")}})}}function _u(){return[...ne().entries()].map(([x,y])=>({g:E(x),n:y})).filter(x=>x.g).sort((x,y)=>x.g.category.localeCompare(y.g.category)||en(x.g).localeCompare(en(y.g)))}function Po(u){const x=a.items.filter(I=>(I.kind==="light"||I.kind==="camera"||I.kind==="mod"||I.kind==="stand")&&!E(I.gear_id)).length;if(i.querySelector("[data-hint]").innerHTML=x?`<span>${x} peça${x>1?"s":""} fora do equipamento — seleciona e escolhe da lista</span>`:"",i.querySelector("[data-drawer]").hidden)return;const y=mu(u);i.querySelector("[data-legend]").innerHTML=`<h3 class="h3">Legenda</h3>${y.length?`<ul>${y.map(I=>`<li><i style="background:${I.color}"></i>${I.lab?`<strong>${ge(I.lab)}</strong>`:""}<span><b>${ge(I.what)}</b> ${ge(I.how)}${I.notes?` <span class="muted">— ${ge(I.notes)}</span>`:""}</span></li>`).join("")}</ul>`:'<p class="muted small">Junta luzes e câmaras do equipamento.</p>'}`;const R=gu(),P=R.cap?Math.min(100,R.max/R.cap*100):0;i.querySelector("[data-power]").innerHTML=`<h3 class="h3">Consumo</h3>
      <div class="lm-kw"><b>${(R.max/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>tudo a 100%</span></div>
      <div class="lm-kw"><b>${(R.now/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW</b><span>com as intensidades do mapa</span></div>
      <p class="small">${R.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A a 230 V · ${R.circuits} circuito${R.circuits>1?"s":""} de 16 A${R.bat?` · ${R.bat} luz${R.bat>1?"es":""} a bateria (fora da conta)`:""}</p>
      ${R.cap?`<div class="lm-cap ${R.max>R.cap?"over":R.max>R.cap*.8?"near":""}"><i style="width:${P}%"></i></div><p class="small ${R.max>R.cap?"danger-text":"muted"}">${R.max>R.cap?`Passa ${((R.max-R.cap)/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})} kW do que os geradores/baterias da lista dão (${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW).`:`Geradores/baterias da lista: ${(R.cap/1e3).toLocaleString("pt-PT",{maximumFractionDigits:1})} kW.`}</p>`:'<p class="small muted">Sem gerador nem bateria no equipamento.</p>'}`;const N=_u();i.querySelector("[data-mat]").innerHTML=`<h3 class="h3">Material deste mapa</h3>${N.length?`<ul>${N.map(({g:I,n:D})=>`<li class="${D>I.qty?"over":""}"><span>${D}×</span> ${ge(en(I))}${D>I.qty?` <small class="danger-text">só há ${I.qty}</small>`:""}</li>`).join("")}</ul>`:'<p class="muted small">Nada ainda.</p>'}`}const ca=u=>{const{r:x}=Rn();return{x:(u.clientX-x.left-o.view.x)/o.view.k,y:(u.clientY-x.top-o.view.y)/o.view.k}};H.addEventListener("pointerdown",u=>{if(V.focus({preventScroll:!0}),u.target.classList.contains("lm-rot")){v.push("rodar"),o.drag={mode:"rot"},u.preventDefault();return}const x=u.target.closest("[data-mark]");if(x&&!o.markFor){const[R,P]=x.dataset.mark.split(":");o.anim&&mt(!0),o.sel=R,o.drag={mode:"mark",id:R,i:+P,snap:JSON.stringify(a.items)},gt(),u.preventDefault();return}if(o.markFor){const R=a.items.find(P=>P.id===o.markFor);if(R){const P=ca(u);v.push("marcar"),(R.path||(R.path=[])).push({x:Math.round(P.x*20)/20,y:Math.round(P.y*20)/20}),gt(),C()}u.preventDefault();return}o.anim&&mt(!0);const y=u.target.closest("[data-id]");if(y){const R=a.items.find(I=>I.id===y.dataset.id),P=o.sel!==R.id;o.sel=R.id,R.kind==="camera"&&(o.viewCam=R.id);const N=ca(u);o.drag={mode:"move",dx:R.x-N.x,dy:R.y-N.y,snap:JSON.stringify(a.items)},P?gt():rn()}else{const R=o.sel;o.sel=null,o.drag={mode:"pan",sx:u.clientX,sy:u.clientY,vx:o.view.x,vy:o.view.y},R&&gt()}u.preventDefault()});const xu=u=>{var P,N;const x=o.drag;if(!x)return;if(x.mode==="pan"){o.view.x=x.vx+u.clientX-x.sx,o.view.y=x.vy+u.clientY-x.sy,us();return}const y=a.items.find(I=>I.id===o.sel);if(!y)return;const R=ca(u);if(x.mode==="mark"){const I=a.items.find(D=>D.id===x.id);if(!((P=I==null?void 0:I.path)!=null&&P[x.i]))return;!x.moved&&x.snap&&v.push("mover marca",x.snap),I.path[x.i]={x:Math.round(R.x*20)/20,y:Math.round(R.y*20)/20},x.moved=!0,Ri();return}if(x.mode==="move")!x.moved&&x.snap&&v.push("mover",x.snap),y.x=Math.round((R.x+x.dx)*20)/20,y.y=Math.round((R.y+x.dy)*20)/20;else{let I=Math.atan2(R.y-y.y,R.x-y.x)*180/Math.PI;if(u.shiftKey||(I=Math.round(I/5)*5),y.rot=I,y.aim){const D=(N=a.items.find(q=>q.id===y.aim))==null?void 0:N.name;delete y.aim,yn(`A câmara deixou de seguir ${D||"a pessoa"} (rodaste-a à mão).`),zn()}}x.moved=!0,Ri()},vu=()=>{const u=o.drag;o.drag=null,u!=null&&u.moved&&(C(),zn(),o.lux&&u.mode!=="pan"&&rn())};window.addEventListener("pointermove",xu),window.addEventListener("pointerup",vu),H.addEventListener("wheel",u=>{u.preventDefault();const{r:x}=Rn(),y=u.clientX-x.left,R=u.clientY-x.top,P=Math.max(12,Math.min(300,o.view.k*Math.exp(-u.deltaY*.002)));o.view.x=y-(y-o.view.x)*(P/o.view.k),o.view.y=R-(R-o.view.y)*(P/o.view.k),o.view.k=P,us()},{passive:!1}),V.addEventListener("dragover",u=>{[...u.dataTransfer.types].includes("text/x-gear")&&(u.preventDefault(),V.classList.add("drop"))}),V.addEventListener("dragleave",()=>V.classList.remove("drop")),V.addEventListener("drop",u=>{const x=u.dataTransfer.getData("text/x-gear");if(V.classList.remove("drop"),!x)return;u.preventDefault();const y=ca(u);Hn(E(x),{x:Math.round(y.x*10)/10,y:Math.round(y.y*10)/10})});let ua;V.addEventListener("keydown",u=>{if(u.key==="Escape"&&o.markFor){o.markFor=null,V.classList.remove("marking"),zn(),rn();return}if(!o.sel)return;const x=a.items.find(y=>y.id===o.sel);if((u.key==="Delete"||u.key==="Backspace")&&(u.preventDefault(),du()),(u.ctrlKey||u.metaKey)&&u.key.toLowerCase()==="d"&&(u.preventDefault(),uu()),u.key==="Escape"&&(o.sel=null,gt()),x&&u.key.startsWith("Arrow")&&!u.ctrlKey&&!u.metaKey&&!u.altKey){u.preventDefault(),ua||v.push("mover");const y=u.shiftKey?.5:.1;u.key==="ArrowLeft"&&(x.x-=y),u.key==="ArrowRight"&&(x.x+=y),u.key==="ArrowUp"&&(x.y-=y),u.key==="ArrowDown"&&(x.y+=y),x.x=Math.round(x.x*100)/100,x.y=Math.round(x.y*100)/100,rn(),C(),clearTimeout(ua),ua=setTimeout(()=>{ua=null},700)}}),wp(i,v),i.querySelectorAll("[data-tool]").forEach(u=>u.addEventListener("click",()=>qe(u.dataset.tool,u))),i.querySelector("[data-limit]").addEventListener("change",u=>{a.limit=u.target.checked,i.querySelector("[data-limitlabel]").textContent=a.limit?"Só a lista de equipamento":"Lista + catálogo geral",C(),Tt&&ln()}),i.querySelector("[data-drawer-t]").addEventListener("click",u=>{const x=i.querySelector("[data-drawer]");x.hidden&&Me("drawer"),x.hidden=!x.hidden,u.currentTarget.classList.toggle("on",!x.hidden),x.hidden||Po(G())}),(Tu=i.querySelector("[data-opt]"))==null||Tu.addEventListener("click",()=>n.onOptions());const yu=u=>{Tt&&!u.target.closest("[data-pop], [data-tool], #modal")&&Kt()};document.addEventListener("pointerdown",yu,!0),i.querySelector("[data-undo]").addEventListener("click",()=>v.undo()),i.querySelector("[data-fit]").addEventListener("click",cs),i.querySelector("[data-lux]").addEventListener("click",()=>on(!o.lux)),i.querySelector("[data-map3d]").addEventListener("click",()=>oa(!o.map3d)),i.querySelector("[data-sunb]").addEventListener("click",()=>be(!o.sunOpen)),i.querySelector("[data-layers-t]").addEventListener("click",()=>{o.layers||Me("layers"),o.layers=!o.layers;try{localStorage.setItem("portal-lm-layers",o.layers?"1":"")}catch{}Oe()}),i.querySelector("[data-versb]").addEventListener("click",()=>{const u=i.querySelector("[data-versp]");u.hidden&&Me("vers"),u.hidden=!u.hidden,ct()}),i.querySelector("[data-sundial]").addEventListener("click",()=>be(!0)),i.querySelector("[data-undertog]").addEventListener("click",()=>{o.hideUnder=!o.hideUnder,vn="",rn()}),i.querySelector("[data-reset]").addEventListener("click",async()=>{var y;if(a.items.length&&!await Fo("Recomeçar este mapa de luz? Fica só a câmara e os atores do plano (e a sala do décor, se houver). Dá para voltar atrás com Ctrl+Z.","Recomeçar"))return;let u="",x=[];if(a.shot_id){const{data:R}=await Tn.from("shots").select("code, scene_id, cast_ids, set_ids").eq("id",a.shot_id).maybeSingle();u=(R==null?void 0:R.code)||"A";let P=(y=R==null?void 0:R.cast_ids)!=null&&y.length?R.cast_ids:[];if(!P.length&&(R!=null&&R.scene_id)){const{data:N}=await Tn.from("scenes").select("character_ids").eq("id",R.scene_id).maybeSingle();P=(N==null?void 0:N.character_ids)||[]}if(P.length){const{data:N}=await Tn.from("characters").select("id, name").in("id",P);x=P.map(I=>{var D;return(D=N==null?void 0:N.find(q=>q.id===I))==null?void 0:D.name}).filter(Boolean)}}else{const R=a.items.find(P=>P.kind==="camera");u=(R==null?void 0:R.code)||"A",x=a.items.filter(P=>P.kind==="person").map(P=>P.name).filter(Boolean)}v.push("recomeçar"),a.items=wu(Lh({cameraCode:u,people:x}),a.items.filter(R=>R.mq)).items,o.sel=null,gt(),C(),cs(),yn("Mapa recomeçado.")}),i.querySelector("[data-png]").addEventListener("click",()=>_b(H,t.title)),i.querySelector("[data-pdf]").addEventListener("click",async()=>{var y;const u=await ap(H,2),x=G();xb({title:((y=a.versions)==null?void 0:y.length)>1?`${t.title} — ${A()}`:t.title,project:e,img:u,legend:mu(x),material:_u(),power:gu(),expo:bp(),notes:[vt()?`Sol — ${a.sun.label||""}, ${a.sun.date}
${we().split("</p>").map(R=>R.replace(/<[^>]+>/g,"").trim()).filter(Boolean).join(`
`)}`:"",a.notes||""].filter(Boolean).join(`
`)})}),(async()=>{const u=i.querySelector("[data-links]");if(!u)return;const[{data:x},{data:y}]=await Promise.all([a.shot_id?Tn.from("shots").select("id, code, description, scene_id").eq("id",a.shot_id).maybeSingle():{data:null},a.location_id?Tn.from("locations").select("id, name").eq("id",a.location_id).maybeSingle():{data:null}]);if(u.innerHTML=[x?`<a class="chip" href="${r}/plano/${x.id}" title="${ge([`Plano ${x.code||""}`.trim(),x.description||""].filter(Boolean).join(" — "))}">${Wt.camera} Plano ${ge(x.code||"")}</a>`:"",y?`<a class="chip" href="${r}/decors/${y.id}" title="${ge(y.name)}">${Wt.home} <span>${ge(y.name)}</span></a>`:""].join(""),x&&!a.items.some(R=>R.mq||R.piece==="parede")){const R=await Ap(e.id,await Rp(x.scene_id));if(!R.length||!u.isConnected)return;const P=document.createElement("button");P.type="button",P.className="chip",P.dataset.bringroom="",P.innerHTML=`${Wt.home} Trazer a sala do décor`,u.append(P),P.onclick=()=>{v.push("trazer a sala"),a.items=wu({items:a.items},R).items,P.remove(),gt(),C(),cs()}}})();const Ep=async()=>{const[u,x,y]=await Promise.all([Tn.from("shots").select("id, code, scene_id, description, lens, framing, movement, position, lightmap_id").eq("project_id",e.id).order("position"),Tn.from("scenes").select("id, number, heading, position").eq("project_id",e.id).order("position"),Tn.from("characters").select("id, name, info").eq("project_id",e.id)]);if(l=u.data||[],d=x.data||[],h=y.data||[],a.shot_id&&!a.items.some(N=>N.kind==="camera"&&N.shot_id===a.shot_id)&&f(a.shot_id)){const N=a.items.filter(q=>q.kind==="camera"&&!q.shot_id),I=f(a.shot_id),D=N.find(q=>q.code&&q.code===I.code)||(N.length===1?N[0]:null);D&&(D.shot_id=a.shot_id)}let R=null;try{R=sessionStorage.getItem("lm-focus"),sessionStorage.removeItem("lm-focus")}catch{}const P=R&&a.items.find(N=>N.kind==="camera"&&N.shot_id===R);P&&(o.sel=P.id,o.viewCam=P.id)},Mu=async()=>{[c]=await Promise.all([Oo(e.id),Ep()]),o.view&&gt()},Su=()=>{document.visibilityState==="visible"&&Mu()};document.addEventListener("visibilitychange",Su),Mu().then(()=>requestAnimationFrame(Bn));const bu=new ResizeObserver(()=>o.view&&rn());bu.observe(V);let Io=0;const No=()=>{cancelAnimationFrame(Io),Io=requestAnimationFrame(()=>{const u=i.querySelector(".lm-full");if(!u||!u.isConnected)return;const x=i.querySelector("[data-left]"),y=i.querySelector("[data-cv]"),R=i.querySelector("[data-props]"),P=(xe,ue,fe)=>{xe&&xe.style[ue]!==fe&&(xe.style[ue]=fe)};if(window.innerWidth<=700){[x,y].forEach(xe=>{P(xe,"top",""),P(xe,"bottom","")}),P(R,"maxHeight",""),x==null||x.classList.remove("lm-under","lm-flow"),[...(x==null?void 0:x.children)||[]].forEach(xe=>{P(xe,"left",""),P(xe,"top",""),P(xe,"maxHeight","")});return}const N=u.getBoundingClientRect(),I=8,D=o.map3d?i.querySelector(".lm-3dhelp"):null;D&&!D.__fit&&(D.__fit=1,Do.observe(D));let q=72;D&&D.offsetParent&&(q=Math.max(q,Math.round(D.getBoundingClientRect().bottom-N.top+I)));const Y=q,ce=y&&!y.hidden,Q=ce&&y.classList.contains("big");x==null||x.classList.toggle("lm-under",!!Q);const se=[i.querySelector(".lm-tools"),i.querySelector("[data-animbar]")].filter(xe=>xe&&xe.offsetParent&&xe.offsetHeight),te=(xe,ue,fe)=>se.reduce((Ee,Ke)=>{const Rt=Ke.getBoundingClientRect();return Rt.left<ue+I&&Rt.right>xe-I?Math.max(Ee,Math.round(N.bottom-Rt.top+I)):Ee},fe);if(ce&&!Q)P(y,"top",`${q}px`),P(y,"width",""),P(y,"right",""),q+=y.offsetHeight+I;else if(Q){P(y,"top",`${q}px`),P(y,"right","auto");const xe=R&&!R.hidden?R.getBoundingClientRect():null,ue=Math.round((xe?xe.left-N.left-I:N.width-12)-12),fe=y.querySelector(".lm-v3 canvas")||y.querySelector(".lm-v3"),Ee=y.offsetWidth,Ke=fe?fe.offsetHeight:0,Rt=fe?fe.offsetWidth:1,dt=y.offsetHeight-Ke,Vt=N.height-q-te(N.left+12,N.left+12+ue,20),Qt=Ke>20?Math.min(ue,Math.round((Vt-dt)*(Rt/Ke)+(Ee-Rt))):ue;P(y,"width",`${Math.max(320,Qt)}px`)}else P(y,"top",""),P(y,"width",""),P(y,"right","");if(x){x.classList.add("lm-flow"),P(x,"top",""),P(x,"bottom",""),P(x,"left","");const xe=[...x.children].filter(dt=>!dt.hidden&&getComputedStyle(dt).display!=="none");xe.forEach(dt=>P(dt,"maxHeight",""));const ue=R&&!R.hidden?R.getBoundingClientRect():null,fe=(ue?ue.left-N.left:N.width)-I,Ee=(dt,Vt)=>N.height-te(N.left+dt,N.left+dt+Vt,40),Ke=[{x:12,y0:q,h:0,w:0,items:[]}],Rt=(dt,Vt)=>Ee(dt.x,Math.max(dt.w,Vt))-dt.y0-dt.h-(dt.items.length?I:0);xe.forEach(dt=>{const Vt=dt.offsetWidth,Qt=dt.offsetHeight;let Mt=Ke.find(Dt=>Rt(Dt,Vt)>=Qt);if(!Mt){const Dt=Ke[Ke.length-1],an=Dt.items.length?Dt.x+Dt.w+I:Dt.x,Gn=Math.max(an,ce&&!Q?12+y.offsetWidth+I:0);Gn+Vt<=fe&&(Dt.items.length||Dt.y0>Y)?(Mt={x:Gn,y0:Y,h:0,w:0,items:[]},Ke.push(Mt)):Mt=Ke.reduce(($t,ve)=>Rt(ve,Vt)>Rt($t,Vt)?ve:$t,Ke[0])}Mt.h+=(Mt.items.length?I:0)+Qt,Mt.w=Math.max(Mt.w,Vt),Mt.items.push({c:dt,h:Qt})}),Ke.forEach(dt=>{let Vt=dt.h-(Ee(dt.x,dt.w)-dt.y0);Vt>0&&[...dt.items].sort((Mt,Dt)=>Dt.h-Mt.h).forEach(Mt=>{const Dt=Math.min(Math.max(0,Mt.h-140),Vt);Dt>0&&(Mt.h-=Dt,Vt-=Dt)});let Qt=dt.y0;dt.items.forEach(Mt=>{P(Mt.c,"left",`${dt.x}px`),P(Mt.c,"top",`${Qt}px`),Mt.h<Mt.c.offsetHeight-1&&P(Mt.c,"maxHeight",`${Mt.h}px`),Qt+=Mt.h+I})})}if(R&&!R.hidden){const xe=R.getBoundingClientRect();P(R,"maxHeight",`${Math.max(160,Math.round(N.height-(xe.top-N.top)-te(xe.left,xe.right,20)))}px`)}})},Do=new ResizeObserver(No);[i.querySelector("[data-cv]"),i.querySelector(".lm-tools"),i.querySelector("[data-animbar]"),i.querySelector("[data-props]"),i.querySelector(".lm-full")].forEach(u=>u&&Do.observe(u));const da=new MutationObserver(No);{const u={attributes:!0,attributeFilter:["hidden","class"]};[i.querySelector(".lm-full"),i.querySelector("[data-cv]"),i.querySelector("[data-props]"),i.querySelector("[data-m3]")].forEach(y=>y&&da.observe(y,u));const x=i.querySelector("[data-left]");x&&da.observe(x,{...u,subtree:!0}),[i.querySelector("[data-sunp]"),i.querySelector("[data-layers]"),i.querySelector("[data-luxp]")].forEach(y=>y&&da.observe(y,{childList:!0}))}return No(),{destroy(){Do.disconnect(),da.disconnect(),cancelAnimationFrame(Io),document.removeEventListener("keydown",Ct),document.body.classList.remove("lm-clean"),ds(),It==null||It.destroy(),cancelAnimationFrame(Pe),clearTimeout(Lo),bu.disconnect(),window.removeEventListener("pointermove",xu),window.removeEventListener("pointerup",vu),document.removeEventListener("visibilitychange",Su),document.removeEventListener("pointerdown",yu,!0)}}}async function ap(i,e=2){const t=i.getBoundingClientRect(),n=i.cloneNode(!0);n.setAttribute("width",t.width),n.setAttribute("height",t.height);const s=new XMLSerializer().serializeToString(n),r=new Image;r.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s),await r.decode();const a=document.createElement("canvas");a.width=t.width*e,a.height=t.height*e;const o=a.getContext("2d");return o.scale(e,e),o.drawImage(r,0,0),a.toDataURL("image/png")}async function _b(i,e){const t=await ap(i,2),n=document.createElement("a");n.href=t,n.download=`${(e||"mapa-de-luz").replace(/[^\w\-]+/g,"-")}.png`,n.click()}function xb({title:i,project:e,img:t,legend:n,material:s,power:r,expo:a}){const o=h=>(h/1e3).toLocaleString("pt-PT",{maximumFractionDigits:2})+" kW",c=`<!doctype html><html lang="pt"><head><meta charset="utf-8"><title>${ge(i)}</title><style>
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
      <h2>Material</h2><table>${s.map(({g:h,n:f})=>`<tr><td class="l">${f}×</td><td>${ge(en(h))}${f>h.qty?` <span class="over">(só há ${h.qty})</span>`:""}<br><span class="muted">${ge(xi(h))}</span></td></tr>`).join("")}</table>
      <h2>Consumo</h2><div class="pw"><span><b>${o(r.max)}</b>tudo a 100%</span><span><b>${o(r.now)}</b>com as intensidades</span><span><b>${r.amps.toLocaleString("pt-PT",{maximumFractionDigits:1})} A</b>a 230 V</span><span><b>${r.circuits}</b>circuitos de 16 A</span>${r.cap?`<span class="${r.max>r.cap?"over":""}"><b>${o(r.cap)}</b>geradores/baterias</span>`:""}</div>
    </div></div></body></html>`,l=document.createElement("iframe");l.style.cssText="position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden",document.body.append(l);const d=l.contentWindow.document;d.open(),d.write(c),d.close(),setTimeout(()=>{l.contentWindow.focus(),l.contentWindow.print(),setTimeout(()=>l.remove(),6e4)},400)}const Vb=Object.freeze(Object.defineProperty({__proto__:null,GELS:So,MOD_KINDS:Bp,effK:rp,lightmapTool:gb,newLightmapData:Lh},Symbol.toStringTag,{value:"Module"}));export{Js as $,$h as A,ia as B,rt as C,qc as D,Mi as E,Qn as F,xs as G,Ti as H,C0 as I,cf as J,Ib as K,An as L,eu as M,pn as N,Jt as O,Bg as P,Vi as Q,sr as R,wn as S,Tb as T,Gh as U,$ as V,Hb as W,Yc as X,Fb as Y,$g as Z,wf as _,Pb as a,Og as a0,Zc as a1,Go as a2,Db as a3,zb as a4,mf as a5,Hu as a6,xn as a7,Af as a8,Jc as a9,Bt as aA,nu as aB,Pt as aC,Ms as aD,Zs as aE,ai as aF,Hc as aG,Gc as aH,Rb as aI,$i as aJ,Ur as aK,wb as aL,Ob as aM,If as aN,po as aO,Vb as aP,Ef as aa,pf as ab,Gb as ac,Tf as ad,q0 as ae,Qr as af,ei as ag,Ab as ah,ui as ai,_t as aj,Bb as ak,jn as al,Lc as am,as as an,Ei as ao,Ic as ap,Xn as aq,Vr as ar,Wh as as,qh as at,kc as au,Oc as av,Uc as aw,vs as ax,Fc as ay,ht as az,Cb as b,$n as c,li as d,Nb as e,si as f,Si as g,Lb as h,Be as i,$b as j,Eb as k,kb as l,He as m,na as n,ts as o,e0 as p,eo as q,qn as r,To as s,Fg as t,KM as u,di as v,Kn as w,Ub as x,GS as y,Mo as z};
