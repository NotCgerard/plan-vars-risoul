// ---- confort mobile : panneau du trajet, fermetures visibles, secours, annulation
const clo=o=>o.li!=null?ky(G.l[o.li]):o.pi!=null?ky(G.p[o.pi]):null;
// placement des noms : rien ne se chevauche, chaque nom essaie plusieurs endroits le long de sa piste
const NB=[],FR=[.5,.36,.64,.24,.76,.14,.86],PT=new Map(),der0=new Map(),LG={};
const ptsde=o=>{let p=PT.get(o);if(!p){const L=mid(o.pts)[2];p=FR.map(f=>cut(o.pts,Math.max(0,L*f-.5),L*f)[0]);p.L=L;p.C=[.24,.76,.3,.7,.18,.82,.38,.62,.5,.12,.88,.44,.56,.06,.94].map(f=>cut(o.pts,Math.max(0,L*f-.5),L*f)[0]);PT.set(o,p)}return p};
const larg=(t,w)=>LG[w+t]??=(cv.font=`${w} 20px "Barlow Semi Condensed",sans-serif`,cv.measureText(t).width/20);
document.fonts?.ready.then(()=>{for(const k in LG)delete LG[k];go()});
function noms(z,bx){const W=s.clientWidth,H=s.clientHeight,rte=S.length>0;let h='';
 const libre=b=>!bx.some(a=>b[0]<a[2]&&b[2]>a[0]&&b[1]<a[3]&&b[3]>a[1]);
 for(const id of['zz','cl','mto','pn','d']){const e=$(id);if(e.offsetParent&&e.offsetWidth)bx.push([e.offsetLeft-4,e.offsetTop-4,e.offsetLeft+e.offsetWidth+4,e.offsetTop+e.offsetHeight+4])}
 // c : centres possibles ; oblige : toujours affiché
 const pose=(cle,c,t,fs,col,w,op=1,oblige)=>{fs=+(fs*PRF.ts).toFixed(1);const tw=larg(t,w)*fs/2+3,th=fs*.56+2,box=([x,y])=>[x-tw,y-th,x+tw,y+th];let k=der0.get(cle);
  const bon=p=>{if(!p)return false;const b=box(p);return b[0]>1&&b[2]<W-1&&b[1]>1&&b[3]<H-1&&libre(b)};
  if(k==null||!bon(c[k]))k=c.findIndex(bon);if(k<0){der0.delete(cle);if(!oblige)return;const[x,y]=c[0];if(x<-tw||x>W+tw||y<0||y>H)return;k=0}else der0.set(cle,k);
  const p=c[k];bx.push(box(p));h+=`<text x="${p[0].toFixed(1)}" y="${(p[1]+fs*.34).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="${w}" fill="${col}"${op<1?` opacity="${op}"`:''}>${t}</text>`};
 const autour=(x,y,t,fs,w,r)=>{fs*=PRF.ts;const l=larg(t,w)*fs/2+r+3,v=r+fs*.56+3;return[[x,y+v],[x,y-v],[x+l,y],[x-l,y],[x+l*.6,y+v],[x-l*.6,y+v],[x+l*.6,y-v],[x-l*.6,y-v]]};
 const fil=o=>{const p=ptsde(o),c=[];for(const d of[0,-17*PRF.ts,17*PRF.ts])for(const q of p)c.push([X(q[0]),Y(q[1])+d]);return c};
 const nom=(o,op)=>pose(o,fil(o),o.n,15,o.k==='lift'?'#3b454e':C[o.k],o.k==='lift'?700:600,op);
 bx.push(...NB);
 if(rte)[[S[0].g[0][0],'Départ'],[S[S.length-1].g.at(-1).at(-1),'Arrivée']].forEach(([p,t])=>{const x=X(p[0]),y=Y(p[1]);bx.push([x-10,y-10,x+10,y+10]);pose(t,autour(x,y,t,17,700,11),t,17,'#14202b',700,1,true)});
 PL.forEach(p=>{if(p[3]){const fs=V.k<.4?14:19,x=X(p[0]),y=Y(p[1]-98);const lp=larg(p[2],700)*fs*PRF.ts/2+6,cx=x>0&&x<W?Math.min(Math.max(x,lp),W-lp)-x:0;pose(V.k<LOIN?'V'+p[2]:p,(V.k<LOIN?[[cx,28],[cx,36],[cx,44],[cx,22]]:[]).concat([[0,0],[0,-20],[0,20],[0,-40],[0,40],[40,0],[-40,0],[60,22],[60,-22],[0,60],[60,44],[0,80]]).map(d=>[x+d[0],y+d[1]]).concat(x>0&&x<W?[0,-20,20,40].map(d=>{const l=larg(p[2],700)*fs*PRF.ts/2+6;return[Math.min(Math.max(x,l),W-l),y+d]}):[]),p[2],fs,'#14202b',700,1,!rte)}});
 croix(bx,libre);
 const pas0=new Set(S.map(q=>q.l!=null?'l'+q.l:'p'+q.t[0][0])),duT=o=>pas0.has(o.li!=null?'l'+o.li:'p'+o.pi),op=rte?.45:1;
 if(rte&&V.k>.5)LM.forEach(({o})=>{if(duT(o))nom(o,1)});
 const lieu=(o,f)=>{const x=X(o.pts[0][0]),y=Y(o.pts[0][1]);if(x>0&&y>0&&x<W&&y<H)pose(o,autour(x,y,o.n,15,700,14*z),o.n,15,o.k==='resto'?'#7a4b00':o.k==='cam'?'#00566b':'#5a1fae',700,f)};
 if(V.k>.8)pt.forEach(o=>{if(o.k==='resto'&&!off.has(o.k))lieu(o,op)});
 if(V.k>.7)LM.forEach(({o})=>{if(!off.has(o.k)&&!(rte&&duT(o))&&(o.k==='lift'||ptsde(o).L*V.k>50))nom(o,op)});
 if(V.k>.55&&!off.has('alt')&&!off.has('lift'))for(const e of V.k>.8?[1,0]:[1])LA.forEach(o=>{if(!o.alt)return;const q=e?o.pts[o.pts.length-1]:o.pts[0],t=ca(o.alt)+mt(o.alt[e]),a=autour(X(q[0]),Y(q[1]),t,14,700,5);pose(o.n+e,e?[a[1],a[0],...a.slice(2)]:a,t,14,C.alt,700,op)});
 if(V.k>.55)PL.forEach(p=>{if(!p[3]){const x=X(p[0]),y=Y(p[1]-98);pose(p,[0,-16,16].map(d=>[x,y+d]),p[2],14,'#4d5a66',600,op)}});
 if(V.k>1.5)pt.forEach(o=>{if(o.k!=='resto'&&!off.has(o.k))lieu(o,op)});
 if(PRF.lt)h+=lettres(libre,bx,rte);
 lb.innerHTML=h}
// lettres de couleur : une pastille par piste, là où il reste de la place
const LET={verte:'V',bleue:'B',rouge:'R',noire:'N'};let attente=false;
function lettres(libre,bx,rte){let h='';const W=s.clientWidth,H=s.clientHeight,r=(V.k<.45?6.5:8.5)*PRF.ts,b=([x,y])=>[x-r-1,y-r-1,x+r+1,y+r+1];
 for(const o of N){if(o.pi==null||o.h||off.has(o.k)||ptsde(o).L*V.k<26)continue;const p=ptsde(o).C.map(q=>[X(q[0]),Y(q[1])]).find(q=>q[0]>r&&q[1]>r&&q[0]<W-r&&q[1]<H-r&&libre(b(q)));if(!p)continue;bx.push(b(p));
  h+=`<g opacity="${rte&&!S.some(z=>z.t?.some(t=>t[0]===o.pi))?.4:1}"><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}" fill="${C[o.k]}" stroke="#fff" stroke-width="1.500"/><text x="${p[0].toFixed(1)}" y="${(p[1]+r*.45).toFixed(1)}" text-anchor="middle" font-size="${(r*1.35).toFixed(1)}" font-weight="700" fill="#fff" style="stroke:none">${LET[o.k]}</text></g>`}return h}
function croix(bx,libre){let h='';const W=s.clientWidth,H=s.clientHeight,r=V.k<LOIN?5:V.k<.45?6.5:9;for(const o of N){const c=clo(o);if(!c||o.h||off.has(o.k)||!fer.has(c))continue;
  const ok=[];for(const p of ptsde(o).C){const x=X(p[0]),y=Y(p[1]);if(x<r||y<r||x>W-r||y>H-r)continue;ok.push([x,y])}
  if(!ok.length)continue;const b=([x,y])=>[x-r-2,y-r-2,x+r+2,y+r+2],q=ok.find(t=>libre(b(t)))||(S.length||V.k<.45?null:ok[0]);if(!q)continue;bx.push(b(q));const a=(r*.42).toFixed(1);
  h+=`<g transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})"><circle r="${r}" fill="#fff" stroke="#b3121a" stroke-width="2"/><path d="M-${a}-${a}L${a} ${a}M${a}-${a}L-${a} ${a}" style="stroke:#b3121a;stroke-width:2.500"/></g>`}
 $('fx').innerHTML=h}
// plein écran : la barre « Secours » reste visible
const racine=document.documentElement;let auto1=false;
function plein(x){racine.classList.toggle('plein',x);$('pl').setAttribute('aria-pressed',x);$('pl').setAttribute('aria-label',x?'Quitter le plein écran':'Plein écran');
 $('pl').innerHTML=`<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.500"><path d="${x?'M8 2v6H2M12 2v6h6M8 18v-6H2M12 18v-6h6':'M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5'}"/></svg>`;
 if(!x)auto1=false;if(rt>=0)cadre([S[rt]]);else if(S.length)cadre(S);go()}
$('pl').onclick=()=>plein(!racine.classList.contains('plein'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('sd').open&&racine.classList.contains('plein'))plein(false)});
// mode en route : une étape à la fois, avancée à la main
let rt=-1,sig='';const RK0='vr-route',signe=()=>S.map(z=>z.k).join('>');
const memo=()=>{try{rt<0?localStorage.removeItem(RK0):localStorage.setItem(RK0,JSON.stringify({j:jour(),i:rt,s:sig,w:R.w}))}catch{}};
function demarre(i){rt=i;if($('ta').hidden)$('to').hidden=true;sig=signe();ouv=false;if(!racine.classList.contains('plein')){auto1=true;racine.classList.add('plein')}const a=auto1;plein(true);auto1=a;$('d').hidden=true;sel=-1;$('hi').setAttribute('d','');panneau();cadre([S[rt]]);memo()}
function arrete(){const a=auto1;rt=-1;memo();if(attente){attente=false;R.mx=PRF.mx;R.tk=PRF.tk;form();calc()}panneau();if(a)plein(false);else if(S.length)cadre(S);go()}
const aller=i=>{if(i<0)return;if(i>=S.length)return arrete();rt=i;memo();panneau();cadre([S[rt]])};
function etape(){const z=S[rt],e=$('er');$('pn').classList.toggle('rte',rt>=0);racine.classList.toggle('enr',rt>=0);
 const P=$('rt').children,idx=S.flatMap((q,i)=>q.g.map(()=>i)),n=idx.length;for(let i=0;i<P.length;i++)P[i].setAttribute('opacity',rt<0||idx[i%n]===rt?1:.35);
 if(rt<0){e.innerHTML='';prop=null;carte();return}
 const li=document.querySelectorAll('#ro .st li')[rt],txt=[...li.querySelectorAll('p')].map(p=>p.innerHTML).filter(Boolean),nx=S[rt+1],reste=S.slice(rt).filter(q=>q.l!=null);
 $('pw').innerHTML=(prop?'':rappel())+tard(reste)+lia(S.slice(rt));$('cl').textContent='× Arrêter';
 e.innerHTML=`<div class="eh"><i style="background:${z.l!=null?C.lift:C[z.c]}">${rt+1}</i><div><small>Étape ${rt+1} sur ${S.length}</small><b>${nmS(z)}</b></div></div>${txt.map(t=>`<p>${t}</p>`).join('')}<p class="en">${nx?`Ensuite : <b>${nmS(nx)}</b>`:'Dernière étape avant l’arrivée.'}</p><div class="eb"><button id="ep"${rt?'':' disabled'}>Précédent</button><button id="es">${nx?'Étape suivante':'Terminer'}</button></div><button id="ef">C’est fermé</button>`;
 $('ep').onclick=()=>aller(rt-1);$('es').onclick=()=>aller(rt+1);$('ef').onclick=fermeici}
// fermeture constatée en route : nouveau trajet depuis le début de l'étape en cours, pas depuis le départ initial
function fermeici(){const z=S[rt],av={a:R.a,i:rt},c=z.k;let n=null;if(z.l!=null)n=G.l[z.l].r[0];else{const[p,d]=z.t[0];n=G.p[p].r.find(r=>Math.abs(r[1]-d)<1)?.[0]}
 if(n&&rt>0)R.a={l:`Début de ${nmS(z)}`,n:[n]};
 rt=-1;bascule(c);form();calc();if(S.length)demarre(0);else{memo();go()}
 toast(c,()=>{bascule(c);R.a=av.a;rt=-1;form();calc();if(S.length)demarre(Math.min(av.i,S.length-1))})}
$('cl').onclick=()=>rt>=0?arrete():efface();
setInterval(()=>{if(rt>=0)etape()},6e4);
function reprend(){try{const m=JSON.parse(localStorage.getItem(RK0));if(m?.j!==jour()||!R.a||!R.b)return;const ok=e=>{const o=e.l!=null?G.l[e.l]:G.p[e.p];return o&&ky(o)===e.k&&(e.l!=null||e.s>=0&&e.e<=cum(o.pts).at(-1)+1)};if(m.s!==signe()&&Array.isArray(m.w)&&m.w.length&&m.w.every(ok))calc(false,m.w);if(S.length&&m.s===signe()&&S[m.i]){demarre(m.i);controle()}else if(R.w===m.w)calc()}catch{}}
let ouv=false;
function panneau(){pastille();if(rt>=0&&signe()!==sig){rt=-1;memo();if(auto1)racine.classList.remove('plein')}const p=$('pn'),plein=$('ro').innerHTML!=='';p.hidden=!plein;$('ri').innerHTML='';if(!plein){etape();return}
 const L=S.filter(z=>z.l!=null),mx=Math.max(-1,...S.filter(z=>z.c).map(z=>RG[z.c])),der=L.map(z=>G.l[z.l]).sort((a,b)=>a.f<b.f?-1:1)[0],ok=S.length>0;
 const t=ok?`${L.length?`${L.length} remontée${L.length>1?'s':''}`:'Aucune remontée'}${mx>=0?`, ${CO[mx]} au maximum`:''}`:R.w?'Vous y êtes déjà':'Aucun itinéraire fiable';
 p.classList.toggle('ouv',ouv||!ok);$('pt').hidden=!ok;$('cl').hidden=false;$('cl').textContent=ok?'× Quitter l’itinéraire':'× Fermer';$('pt').setAttribute('aria-expanded',ouv||!ok);
 $('ps').innerHTML=`<b>${t}</b>${ok?`<small>${der?`${der.n} ferme à ${hh(der.f)}`:S.some((z,i)=>pouss(z,S[i-1],S[i+1]).startsWith('<b>'))?'À la descente, avec une montée à faire en poussant':'Trajet uniquement à la descente'}</small>`:''}`;$('pe').textContent=ok?(ouv?'Réduire':'Étapes'):'';
 $('pw').innerHTML=ok?tard(L)+lia(S):'';
 $('pk').innerHTML=S.map((z,i)=>`<button data-e="${i}"><i style="background:${z.l!=null?C.lift:C[z.c]}">${i+1}</i>${nmS(z)}${PRF.lt&&z.l==null?` (${LET[z.c]})`:''}</button>`).join('');
 $('ri').innerHTML=`<b>${t}.</b> <button class="z" id="rv">Voir sur le plan</button>`;$('rv').onclick=()=>$('m').scrollIntoView({block:'start'});$('go').hidden=!ok;etape()}
let puce0=null;
function pastille(){puce0?.();const e=$('tb').querySelector('em');e.hidden=!S.length;e.textContent=S.length||'';e.setAttribute('aria-label',S.length?`${S.length} étapes`:'')}
$('pt').onclick=()=>{ouv=!ouv;panneau();if(!ouv&&S.length)cadre(S);go()};
let tt;function toast(c,ret){const n=c.split('|')[1].replace('↑',''),x=$('to');$('tm').textContent=`${fer.has(c)?'Fermé':'Rouvert'} : ${n}`;x.hidden=false;clearTimeout(tt);tt=setTimeout(()=>x.hidden=true,8000);
 $('ta').hidden=false;$('ta').onclick=()=>{x.hidden=true;if(ret)return ret();bascule(c);gard();form();calc();if(sel>=0)show(sel)}}
function dis(t,ms=6000){const x=$('to');$('tm').textContent=t;$('ta').hidden=true;x.hidden=false;clearTimeout(tt);tt=setTimeout(()=>x.hidden=true,ms)}
$('go').onclick=()=>demarre(0);
$('sos').onclick=()=>$('sd').showModal();$('sx').onclick=()=>$('sd').close();
// position GPS à lire aux secours : demandée à la main, jamais envoyée ni enregistrée
{let id=null,mieux=null,tg=0;const zg=$('gz'),fin=()=>{if(id!=null)navigator.geolocation.clearWatch(id);id=null;clearTimeout(tg)};
 const dit=(t,b)=>{zg.innerHTML=`<p>${t}</p>`;$('gb').textContent=b||'Réessayer';$('gb').disabled=false};
 const montre=()=>{const c=mieux.coords,la=Math.abs(c.latitude).toFixed(5),lo=Math.abs(c.longitude).toFixed(5),d=new Date(mieux.timestamp),pr=Math.round(c.accuracy),tx=`${la} ${c.latitude<0?'S':'N'}, ${lo} ${c.longitude<0?'O':'E'}`;
  zg.innerHTML=`<div class="gc"><span>Latitude <b>${la} ${c.latitude<0?'Sud':'Nord'}</b></span><span>Longitude <b>${lo} ${c.longitude<0?'Ouest':'Est'}</b></span></div><p>${pr>100?`<b>Position très imprécise : à ${pr} m près.</b> Restez à découvert, elle peut s’améliorer.`:`Précision : ${pr} m environ.`}${c.altitude!=null&&(c.altitudeAccuracy??99)<=50?` Altitude : ${Math.round(c.altitude)} m environ.`:''} Relevée à ${d.getHours()}h${String(d.getMinutes()).padStart(2,'0')}.</p><button id="gp">Copier la position</button>`;
  $('gp').onclick=async e=>{try{await navigator.clipboard.writeText(`Ma position GPS : ${tx} (à ${pr} m près, à ${d.getHours()}h${String(d.getMinutes()).padStart(2,'0')})`);e.target.textContent='Position copiée'}catch{e.target.textContent='Copie impossible, lisez les chiffres'}}};
 $('gb').onclick=()=>{fin();mieux=null;if(!navigator.geolocation)return dit('Ce navigateur ne donne pas la position.');$('gb').disabled=true;$('gb').textContent='Recherche en cours…';zg.innerHTML='<p>Autorisez la localisation si le téléphone le demande. Restez à découvert.</p>';
  tg=setTimeout(()=>{if(!mieux){fin();dit('Pas de position reçue. Vérifiez que la localisation est autorisée dans les réglages du téléphone. N’attendez pas la position pour appeler.')}},30000);
  id=navigator.geolocation.watchPosition(p=>{const vieux=mieux&&p.timestamp-mieux.timestamp>20000;if(!mieux||vieux||p.coords.accuracy<=mieux.coords.accuracy){mieux=p;montre()}$('gb').disabled=false;$('gb').textContent='Relancer la recherche'},
   e=>{if(mieux&&e.code!==1)return;fin();dit(e.code===1?'Localisation refusée. Autorisez-la dans les réglages du téléphone. N’attendez pas la position pour appeler.':'Position introuvable pour le moment. Déplacez-vous à découvert. N’attendez pas la position pour appeler.')},{enableHighAccuracy:true,maximumAge:0,timeout:28000})};
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&id!=null){fin();$('gb').disabled=false;$('gb').textContent='Relancer la recherche';if(!mieux)zg.innerHTML=''}});
 $('sd').addEventListener('close',()=>{fin();zg.innerHTML='';$('gb').disabled=false;$('gb').textContent='Afficher ma position GPS'})}
$('sd').onclick=e=>{if(e.target===$('sd'))$('sd').close()};
// fiche d'un lieu : courte par défaut, complète avec « Détails » ; les alertes restent toujours visibles
let fouv=false,fsel=-1,ftp=null,touv=-1e4;
// l'appui qui ouvre la fiche ne doit pas toucher un bouton apparu sous le doigt
document.addEventListener('click',e=>{if(performance.now()-touv<400&&e.target.closest('#d')){e.stopImmediatePropagation();e.preventDefault()}},true);
function fiche(o,i,tp){if(tp&&(i!==fsel||$('d').hidden))touv=performance.now();
 if(o.k==='cam'){fsel=i;ac=null;return`<h3>${o.n}</h3><p>${o.sub}</p><p>${navigator.onLine===false?'<b>Pas de réseau :</b> la webcam ne s’ouvrira pas. ':''}Regardez l’heure de l’image. S’ouvre sur ${site(o.url)}.</p><div class="go fb">${lcam(o,'lc')}</div>`}
 if(i!==fsel||$('d').hidden){fouv=false;ftp=null}fsel=i;ftp=tp||ftp;const a=acts(o,ftp),c=o.li!=null?ky(G.l[o.li]):o.pi!=null?ky(G.p[o.pi]):null,x=c&&fer.has(c),l=o.li!=null&&G.l[o.li],plus=!!(o.tx||o.tel),pz=o.pi!=null&&G.p[o.pi].z,az=l?o.tx.split('<br>')[0]:pz?(pz[0]-pz[1]>=20?`De ≈ ${mt(pz[0])} à ≈ ${mt(pz[1])}, dénivelé ${pz[0]-pz[1]} m.`:`Vers ${mt(pz[0])}, presque à plat.`):'',tz=l?o.tx.slice(az.length).replace(/^<br>/,''):o.tx,
 al=(o.tx||'').match(/Attention[^.]*\./),tx=al?tz.replace(al[0],'').replace(/<br>$/,'').trim():tz,ht=ac&&/, arrivée$/.test(ac.l),
 fm=rem(c),no=ac?'':a.slice(fm.length),
 pt=ac&&ac.p==null&&ac.l!==o.n?`<p>Point choisi pour l’itinéraire : ${ac.l}.</p>`:'';
 return`<h3>${o.n}</h3>${plus&&!fouv?`<p class="fc"${l?' style="white-space:normal"':''}>${l?`<b>${o.sub}</b><br>${ht?'En haut':'En bas'} de la remontée, ferme à ${hh(l.f)}`:o.sub}</p>`:`<p>${o.sub}</p>`}${az?`<p class="fz">${az}</p>`:''}${o.pi!=null?lidam(c):''}${fm}${al?`<p><b>${al[0]}</b></p>`:''}${plus?`<div id="fd"${fouv?'':' hidden'}>${tx?`<p>${tx}</p>`:''}${o.tel?`<p>${T(o.tel)}</p>`:''}${pt}${c?`<div class="go"><button data-f="${c}">${x?'Rouvrir':'Marquer fermée'}</button></div>`:''}</div>`:''}${no}<div class="go fb">${ac?'<button class="g1" data-r="a">Partir d’ici</button><button class="g1" data-r="b">Aller ici</button>':''}${plus?`<button id="fp" aria-expanded="${fouv}" aria-controls="fd">${fouv?'Réduire':'Détails'}</button>`:c?`<button data-f="${c}">${x?'Rouvrir':'C’est fermé'}</button>`:''}</div>`}
// le point touché ne reste jamais caché derrière la fiche
function degage(o){const d=$('d'),H=s.clientHeight,m=ftp||(o.pts.length>1?mid(o.pts):o.pts[0]);if(d.offsetWidth<s.clientWidth*.6)return;const y=(m[1]-V.y)*V.k+H/2,lim=Math.max(50,H-d.offsetHeight-34);if(y>lim&&y<H+5){V.y+=(y-lim)/V.k;go()}}
$('d').addEventListener('click',e=>{if(!e.target.closest('#fp')||sel<0)return;fouv=!fouv;show(sel,false,ftp);$('fp')?.focus({preventScroll:true});$('d').scrollTop=0});

// Filtres et Secteurs : un seul volet ouvert, un appui à côté le referme sans rien toucher d'autre
function volet(b){for(const[x,p]of[['bf','pf'],['bs','pz']]){const o=x===b&&$(p).hidden;$(p).hidden=!o;$(x).setAttribute('aria-expanded',o)}$('bk').hidden=$('pf').hidden&&$('pz').hidden}
$('bf').onclick=()=>volet('bf');$('bs').onclick=()=>volet('bs');$('bk').onclick=()=>volet();
// onglets : le plan reste en place dessous, les deux autres écrans le recouvrent
function onglet(k){volet();const p=$('tb').querySelector('[aria-selected=true]').dataset.o;for(const b of $('tb').children)b.setAttribute('aria-selected',b.dataset.o===k);
 $('vi').hidden=k!=='itin';$('vf').hidden=k!=='infos';$('cp').inert=k!=='plan';anime();if(p===k&&k!=='plan')$(k==='itin'?'vi':'vf').scrollTo({top:0,behavior:'smooth'});go()}
$('tb').onclick=e=>{const b=e.target.closest('button');if(b)onglet(b.dataset.o)};
$('ft').onclick=()=>{F.forEach(f=>off.delete(f[0]));chips();go()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('bk').hidden){const b=$('pf').hidden?'bs':'bf';volet();$(b).focus()}});

// paramètres
{let v='';try{v=localStorage.getItem('vr-theme')||''}catch{}
 const note=(x,ok=true)=>$('tn').textContent=(x==='light'?'Toujours clair, plus lisible en plein soleil.':x==='dark'?'Toujours sombre. La neige s’adoucit, les pistes gardent leurs couleurs.':'Suit le réglage de votre téléphone.')+(ok?'':' Ce choix ne pourra pas être gardé sur cet appareil.');
 if(v!=='light'&&v!=='dark')v='';document.querySelector(`#th [value="${v}"]`).checked=true;note(v);
 $('th').onchange=e=>{const x=e.target.value;theme(x);ciel();let ok=true;try{x?localStorage.setItem('vr-theme',x):localStorage.removeItem('vr-theme')}catch{ok=false}note(x,ok)};
 $('rg').onclick=()=>$('pr').showModal();$('px').onclick=()=>$('pr').close();$('pr').onclick=e=>{if(e.target===$('pr'))$('pr').close()}}

{const garde=()=>{try{localStorage.setItem('vr-regl',JSON.stringify(PRF))}catch{}},coche=(n,v)=>document.querySelector(`#pr [name=${n}][value="${v}"]`).checked=true;
 $('pe0').innerHTML=SE.map(a=>`<option value="${a[0]}">${a[0]}${a[0]==='Tout'?' (par défaut)':''}</option>`).join('');if(!SE.some(a=>a[0]===PRF.se))PRF.se='Tout';
 const taille=()=>$('pq').textContent=PRF.ts===1?'Taille conseillée. S’applique aux noms du plan et aux textes.':'Noms plus lisibles, mais moins nombreux sur le plan. Touchez « Normale » pour revenir à la taille conseillée.';
 const itin=()=>{if(rt>=0){attente=true;$('pi').textContent='Enregistré. Pris en compte à la fin de l’itinéraire en cours.'}else{R.mx=PRF.mx;R.tk=PRF.tk;form();calc()}garde()};
 coche('pm',PRF.mx);coche('ps0',PRF.ts);$('pt0').checked=PRF.tk;$('pl0').checked=PRF.lt;$('pa0').checked=PRF.an;$('pe0').value=PRF.se;taille();
 $('pm').onchange=e=>{PRF.mx=+e.target.value;itin()};$('pt0').onchange=e=>{PRF.tk=e.target.checked;itin()};
 $('ps0').onchange=e=>{PRF.ts=+e.target.value;tailles();taille();garde();panneau();go()};
 $('pa0').onchange=e=>{PRF.an=e.target.checked;garde();anime()};
 $('pl0').onchange=e=>{PRF.lt=e.target.checked;garde();panneau();go()};$('pe0').onchange=e=>{PRF.se=e.target.value;garde()}}
