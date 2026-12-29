// ---- confort mobile : panneau du trajet, fermetures visibles, secours, annulation
const clo=o=>o.li!=null?ky(G.l[o.li]):o.pi!=null?ky(G.p[o.pi]):null;
// placement des noms : rien ne se chevauche, chaque nom essaie plusieurs endroits le long de sa piste
const NB=[],FR=[.5,.36,.64,.24,.76,.14,.86],PT=new Map(),der0=new Map(),LG={};
const ptsde=o=>{let p=PT.get(o);if(!p){const L=mid(o.pts)[2];p=FR.map(f=>cut(o.pts,Math.max(0,L*f-.5),L*f)[0]);p.L=L;p.C=[.24,.76,.3,.7,.18,.82,.38,.62,.5,.12,.88,.44,.56,.06,.94].map(f=>cut(o.pts,Math.max(0,L*f-.5),L*f)[0]);PT.set(o,p)}return p};
const larg=(t,w)=>LG[w+t]??=(cv.font=`${w} 20px "Barlow Semi Condensed",sans-serif`,cv.measureText(t).width/20);
document.fonts?.ready.then(()=>{for(const k in LG)delete LG[k];go()});
function noms(z,bx){const W=s.clientWidth,H=s.clientHeight,rte=S.length>0;let h='';
 const libre=b=>!bx.some(a=>b[0]<a[2]&&b[2]>a[0]&&b[1]<a[3]&&b[3]>a[1]);
 for(const id of['zz','cl','pn','d']){const e=$(id);if(e.offsetParent&&e.offsetWidth)bx.push([e.offsetLeft-4,e.offsetTop-4,e.offsetLeft+e.offsetWidth+4,e.offsetTop+e.offsetHeight+4])}
 // c : centres possibles ; oblige : toujours affiché
 const pose=(cle,c,t,fs,col,w,op=1,oblige)=>{const tw=larg(t,w)*fs/2+3,th=fs*.56+2,box=([x,y])=>[x-tw,y-th,x+tw,y+th];let k=der0.get(cle);
  const bon=p=>{if(!p)return false;const b=box(p);return b[0]>1&&b[2]<W-1&&b[1]>1&&b[3]<H-1&&libre(b)};
  if(k==null||!bon(c[k]))k=c.findIndex(bon);if(k<0){der0.delete(cle);if(!oblige)return;const[x,y]=c[0];if(x<-tw||x>W+tw||y<0||y>H)return;k=0}else der0.set(cle,k);
  const p=c[k];bx.push(box(p));h+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+fs*.34).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}"${op<1?` opacity="${op}"`:''}>${t}</text>`};
 const autour=(x,y,t,fs,w,r)=>{const l=larg(t,w)*fs/2+r+3,v=r+fs*.56+3;return[[x,y+v],[x,y-v],[x+l,y],[x-l,y],[x+l*.6,y+v],[x-l*.6,y+v],[x+l*.6,y-v],[x-l*.6,y-v]]};
 const fil=o=>{const p=ptsde(o),c=[];for(const d of[0,-17,17])for(const q of p)c.push([X(q[0]),Y(q[1])+d]);return c};
 const nom=(o,op)=>pose(o,fil(o),o.n,15,o.k==='lift'?'#3b454e':C[o.k],o.k==='lift'?700:600,op);
 bx.push(...NB);
 if(rte)[[S[0].g[0][0],'Départ'],[S[S.length-1].g.at(-1).at(-1),'Arrivée']].forEach(([p,t])=>{const x=X(p[0]),y=Y(p[1]);bx.push([x-10,y-10,x+10,y+10]);pose(t,autour(x,y,t,17,700,11),t,17,'#14202b',700,1,true)});
 PL.forEach(p=>{if(p[3]){const fs=V.k<.4?14:19,x=X(p[0]),y=Y(p[1]-98);pose(p,[[0,0],[0,-20],[0,20],[0,-40],[0,40],[40,0],[-40,0],[60,22],[60,-22],[0,60],[60,44],[0,80]].map(d=>[x+d[0],y+d[1]]),p[2],fs,'#14202b',700,1,!rte)}});
 croix(bx,libre);
 const pas0=new Set(S.map(q=>q.l!=null?'l'+q.l:'p'+q.t[0][0])),duT=o=>pas0.has(o.li!=null?'l'+o.li:'p'+o.pi),op=rte?.45:1;
 if(rte&&V.k>.5)LM.forEach(({o})=>{if(duT(o))nom(o,1)});
 const lieu=(o,f)=>{const x=X(o.pts[0][0]),y=Y(o.pts[0][1]);if(x>0&&y>0&&x<W&&y<H)pose(o,autour(x,y,o.n,15,700,14*z),o.n,15,o.k==='resto'?'#7a4b00':'#5a1fae',700,f)};
 if(V.k>.8)pt.forEach(o=>{if(o.k==='resto'&&!off.has(o.k))lieu(o,op)});
 if(V.k>.7)LM.forEach(({o})=>{if(!off.has(o.k)&&!(rte&&duT(o))&&(o.k==='lift'||ptsde(o).L*V.k>50))nom(o,op)});
 if(V.k>.55&&!off.has('alt')&&!off.has('lift'))for(const e of V.k>.8?[1,0]:[1])LA.forEach(o=>{if(!o.alt)return;const q=e?o.pts[o.pts.length-1]:o.pts[0],t=ca(o.alt)+mt(o.alt[e]),a=autour(X(q[0]),Y(q[1]),t,14,700,5);pose(o.n+e,e?[a[1],a[0],...a.slice(2)]:a,t,14,C.alt,700,op)});
 if(V.k>.55)PL.forEach(p=>{if(!p[3]){const x=X(p[0]),y=Y(p[1]-98);pose(p,[0,-16,16].map(d=>[x,y+d]),p[2],14,'#4d5a66',600,op)}});
 if(V.k>1.5)pt.forEach(o=>{if(o.k!=='resto'&&!off.has(o.k))lieu(o,op)});
 lb.innerHTML=h}
function croix(bx,libre){let h='';const W=s.clientWidth,H=s.clientHeight,r=V.k<.4?6:9;for(const o of N){const c=clo(o);if(!c||o.h||off.has(o.k)||!fer.has(c))continue;
  const ok=[];for(const p of ptsde(o).C){const x=X(p[0]),y=Y(p[1]);if(x<r||y<r||x>W-r||y>H-r)continue;ok.push([x,y])}
  if(!ok.length)continue;const b=([x,y])=>[x-r-2,y-r-2,x+r+2,y+r+2],q=ok.find(t=>libre(b(t)))||(S.length||V.k<.45?null:ok[0]);if(!q)continue;bx.push(b(q));const a=(r*.42).toFixed(1);
  h+=`<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})"><circle r="${r}" fill="#fff" stroke="#b3121a" stroke-width="2"/><path d="M-${a}-${a}L${a} ${a}M${a}-${a}L-${a} ${a}" style="stroke:#b3121a;stroke-width:2.500"/></g>`}
 $('fx').innerHTML=h}
let ouv=false;
function panneau(){const p=$('pn'),plein=$('ro').innerHTML!=='';p.hidden=!plein;$('ri').innerHTML='';if(!plein)return;
 const L=S.filter(z=>z.l!=null),mx=Math.max(-1,...S.filter(z=>z.c).map(z=>RG[z.c])),der=L.map(z=>G.l[z.l]).sort((a,b)=>a.f<b.f?-1:1)[0],ok=S.length>0;
 const t=ok?`${L.length?`${L.length} remontée${L.length>1?'s':''}`:'Aucune remontée'}${mx>=0?`, ${CO[mx]} au maximum`:''}`:R.w?'Vous y êtes déjà':'Aucun itinéraire fiable';
 p.classList.toggle('ouv',ouv||!ok);$('pt').hidden=!ok;$('cl').hidden=false;$('cl').textContent=ok?'× Quitter l’itinéraire':'× Fermer';$('pt').setAttribute('aria-expanded',ouv||!ok);
 $('ps').innerHTML=`<b>${t}</b>${ok?`<small>${der?`${der.n} ferme à ${hh(der.f)}`:'Trajet uniquement à la descente'}</small>`:''}`;$('pe').textContent=ok?(ouv?'Réduire':'Étapes'):'';
 $('pw').innerHTML=ok?tard(L)+lia(S):'';
 $('pk').innerHTML=S.map((z,i)=>`<button data-e="${i}"><i style="background:${z.l!=null?C.lift:C[z.c]}">${i+1}</i>${nmS(z)}</button>`).join('');
 $('ri').innerHTML=`<b>${t}.</b> <button class="z" id="rv">Voir sur le plan</button>`;$('rv').onclick=()=>$('m').scrollIntoView({block:'start'})}
$('pt').onclick=()=>{ouv=!ouv;panneau();if(!ouv&&S.length)cadre(S);go()};
let tt;function toast(c){const n=c.split('|')[1].replace('↑',''),x=$('to');$('tm').textContent=`${fer.has(c)?'Fermé':'Rouvert'} : ${n}`;x.hidden=false;clearTimeout(tt);tt=setTimeout(()=>x.hidden=true,8000);
 $('ta').onclick=()=>{bascule(c);gard();form();calc();if(sel>=0)show(sel);x.hidden=true}}
$('sos').onclick=()=>$('sd').showModal();$('sx').onclick=()=>$('sd').close();$('sd').onclick=e=>{if(e.target===$('sd'))$('sd').close()};
