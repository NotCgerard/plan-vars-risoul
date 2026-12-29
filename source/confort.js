// ---- confort mobile : panneau du trajet, fermetures visibles, secours, annulation
const clo=o=>o.li!=null?ky(G.l[o.li]):o.pi!=null?ky(G.p[o.pi]):null;
function croix(){let h='';const W=s.clientWidth,H=s.clientHeight,r=V.k<.4?6:9;for(const o of N){const c=clo(o);if(!c||o.h||off.has(o.k)||!fer.has(c))continue;
  const L=mid(o.pts)[2],n=L*V.k>520?3:1;for(let i=1;i<=n;i++){const t=n===1?L*.27:L*(i*.3-.12),p=cut(o.pts,Math.max(0,t-.5),t)[0],x=X(p[0]),y=Y(p[1]);if(x<-10||y<-10||x>W+10||y>H+10)continue;
   const a=(r*.42).toFixed(1);h+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle r="${r}" fill="#fff" stroke="#b3121a" stroke-width="2"/><path d="M-${a}-${a}L${a} ${a}M${a}-${a}L-${a} ${a}" style="stroke:#b3121a;stroke-width:2.500"/></g>`}}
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
$('pt').onclick=()=>{ouv=!ouv;panneau();if(!ouv&&S.length)cadre(S)};
let tt;function toast(c){const n=c.split('|')[1].replace('↑',''),x=$('to');$('tm').textContent=`${fer.has(c)?'Fermé':'Rouvert'} : ${n}`;x.hidden=false;clearTimeout(tt);tt=setTimeout(()=>x.hidden=true,8000);
 $('ta').onclick=()=>{bascule(c);gard();form();calc();if(sel>=0)show(sel);x.hidden=true}}
$('sos').onclick=()=>$('sd').showModal();$('sx').onclick=()=>$('sd').close();$('sd').onclick=e=>{if(e.target===$('sd'))$('sd').close()};
