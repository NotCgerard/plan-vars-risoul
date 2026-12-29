// ---- où suis-je : la position GPS est rapprochée des tracés réels, puis reportée au même endroit sur le plan
function moi(){moi.f?.()}
{const REEL=__REEL__;
const PX=(()=>{const[la,lo,kx,ky]=REEL.o,o=[];
 const mk=(t,a,f,x)=>{const P=[];for(let i=0;i<a.length;i+=t)P.push([a[i],a[i+1],t===3?a[i+2]:0]);const c=[0];for(let i=1;i<P.length;i++)c.push(c[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,c,L:c.at(-1),...f,...x}};
 REEL.p.forEach(([p,a])=>o.push(mk(3,a,{p})));REEL.l.forEach(([l,a])=>o.push(mk(2,a,{l})));REEL.x.forEach(([n,a])=>o.push(mk(2,a,{x:n||'Tronçon sans nom'})));
 return{o,xy:(a,b)=>[(b-lo)*kx,(a-la)*ky]}})();
// point le plus proche d'un tracé : distance, longueur parcourue, direction de descente
function pres(o,x,y){let b=null;const P=o.P;for(let i=1;i<P.length;i++){const u=P[i-1],v=P[i],dx=v[0]-u[0],dy=v[1]-u[1],L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,((x-u[0])*dx+(y-u[1])*dy)/L)):0,d=Math.hypot(u[0]+t*dx-x,u[1]+t*dy-y);if(!b||d<b.d)b={d,m:o.c[i-1]+t*(o.c[i]-o.c[i-1]),a:Math.atan2(dx,dy)*180/Math.PI}}return b}
const surplan=(o,m)=>{m=Math.max(0,Math.min(o.L,m));for(let i=1;i<o.P.length;i++)if(m<=o.c[i]+1e-6){const f=(m-o.c[i-1])/((o.c[i]-o.c[i-1])||1);return o.P[i-1][2]+(o.P[i][2]-o.P[i-1][2])*f}return o.P.at(-1)[2]};
const ptplan=(a,t)=>cut(a,Math.max(0,t-.2),t)[0];
// c : {latitude,longitude,accuracy,heading,speed}
function situe(c){const[x,y]=PX.xy(c.latitude,c.longitude),ac=c.accuracy,T=[];
 for(const o of PX.o){const r=pres(o,x,y);r.o=o;T.push(r)}T.sort((a,b)=>a.d-b.d);const dm=T[0].d;
 if(dm>1500)return{loin:dm};if(ac>120)return{flou:ac};
 const plan=T.find(r=>r.o.p!=null);
 if(dm>45+ac)return{hors:plan,dm};
 const C=[],vu=new Set(),mg=Math.max(35,ac*1.7),roule=c.speed>1.5&&c.heading!=null&&!isNaN(c.heading),ec=r=>Math.abs(((r.a-c.heading)%360+540)%360-180);
 // stations : pied ou sommet d'une remontée à moins de 45 m
 const st={};for(const o of PX.o)if(o.l!=null)[0,1].forEach(h=>{const q=h?o.P.at(-1):o.P[0],d=Math.hypot(q[0]-x,q[1]-y);if(d<35+Math.min(ac,40)){const l=G.l[o.l],n=l.r[h];(st[n]??={d,h,n,ls:[],z:ptplan(l.pts,h?1e9:.2)});st[n].d=Math.min(st[n].d,d);st[n].ls.push([d,l.n])}});
 const S1=Object.values(st).sort((a,b)=>a.d-b.d).slice(0,2);if(!roule)S1.forEach(q=>{const ns=q.ls.sort((a,b)=>a[0]-b[0]).map(a=>a[1]);C.push({d:q.d,t:`${q.h?'En haut':'Au pied'} de ${ns.slice(0,2).join(' et ')}`,pt:{n:[q.n]},z:q.z})});
 for(const r of T){if(r.d>45+ac||r.d>dm+mg)break;const o=r.o;
  if(o.p!=null){const p=G.p[o.p],k=ky(p);if(vu.has(k))continue;
   if(roule&&ec(r)>110)continue;
   if(p.r&&C.some(q=>q.pt?.n&&((q.pt.n[0]===p.r.at(-1)[0]&&o.L-r.m<90)||(q.pt.n[0]===p.r[0][0]&&r.m<90))))continue;
   vu.add(k);const t=surplan(o,r.m);
   // départ du calcul pris un peu plus bas : jamais un embranchement peut-être déjà dépassé
   C.push({d:r.d,t:nmP(p),s:`Piste ${p.c}, ${p.s}`,co:C0(p),k,z:ptplan(p.pts,t),pt:p.r?{p:o.p,t:surplan(o,r.m+Math.min(60,10+ac))}:null})}
  else if(o.l!=null){const l=G.l[o.l];if(r.d<15+ac/2&&r.m>60&&o.L-r.m>60){const mo=roule&&ec(r)<30;if(roule&&!mo)continue;C.push({d:r.d+(mo?-50:20),t:`Sur la remontée ${l.n}`,s:'Départ calculé depuis le haut',pt:{n:[l.r[1]]},z:ptplan(l.pts,mid(l.pts)[2]*r.m/o.L)})}}
  else if(!vu.has(o.x)&&(r.d===dm||r.d<dm+10&&!C.some(q=>nz(q.t)===nz(o.x)))){vu.add(o.x);C.push({d:r.d,t:o.x,s:'Tracé réel absent du plan officiel : pas d’itinéraire depuis ici',hp:1})}}
 const F=C.filter(q=>!q.hp||!C.some(z=>!z.hp&&nz(z.t)===nz(q.t))).sort((a,b)=>a.d-b.d);return{C:F.slice(0,4)}}
const C0=p=>C[p.c];
let PO=null,pw=null,pto=0;
const hm=t=>{const d=new Date(t);return`${d.getHours()}h${String(d.getMinutes()).padStart(2,'0')}`};
const finp=()=>{if(pw!=null)navigator.geolocation.clearWatch(pw);pw=null;clearTimeout(pto);$('ou').classList.remove('ch1');$('om').disabled=false};
const effp=()=>{PO=null;$('d').classList.remove('po');$('d').hidden=true;go()};
function carte(h){const d=$('d');sel=-1;$('hi').setAttribute('d','');d.innerHTML=h+'<button id="dx" aria-label="Fermer">×</button>';d.classList.add('po');d.hidden=false;$('dx').onclick=()=>{finp();effp()};$('pr1')&&($('pr1').onclick=cherche);d.scrollTop=0}
const RE1='<button class="g2" id="pr1">Actualiser</button>',ds2=m=>m<1000?`${Math.round(m/10)*10} m`:`${(m/1000).toFixed(1).replace('.',',')} km`;
function affiche(p){finp();const c=p.coords,r=situe(c),q=`<p class="pq">Précision ${Math.round(c.accuracy)} m, relevée à ${hm(p.timestamp)}.</p>`;PO=null;
 if(r.loin)return carte(`<h3>Hors du domaine</h3><p>Vous êtes à environ ${ds2(r.loin)} de la piste la plus proche.</p>${q}<div class="go">${RE1}</div>`);
 if(r.flou)return carte(`<h3>Position trop incertaine</h3><p>Le GPS n’est précis qu’à ${Math.round(r.flou)} m près : impossible de dire sur quelle piste vous êtes. Restez à découvert et réessayez.</p>${q}<div class="go">${RE1}</div>`);
 if(r.hors)return carte(`<h3>En dehors des pistes du plan</h3><p>La plus proche est ${nmP(G.p[r.hors.o.p])}, à ${ds2(r.hors.d)} à vol d’oiseau. Ce n’est pas un chemin sûr pour autant.</p>${q}<div class="go">${RE1}</div>`);
 PO={C:r.C,t:p.timestamp,ch:r.C.length===1?0:-1};dessine(q);const z=r.C.filter(a=>a.z).map(a=>a.z);if(z.length){const xs=z.map(a=>a[0]),ys=z.map(a=>a[1]);const W0=s.clientWidth,H0=s.clientHeight,ph=$('d').offsetWidth<W0*.6?0:$('d').offsetHeight+10,x0=Math.min(...xs)-90,x1=Math.max(...xs)+90,y0=Math.min(...ys)-45,y1=Math.max(...ys)+45,k=Math.min((W0-62)/(x1-x0),(H0-ph)/(y1-y0),3);V={x:(x0+x1)/2+31/k,y:(y0+y1)/2+ph/2/k,k};go()}
 $('m').scrollIntoView({block:'start'})}
function dessine(q){PO.q=q??PO.q;const n=PO.C.length,un=n===1;
 carte(`<h3>${un?PO.C[0].t:'Où êtes-vous exactement ?'}</h3>${un?(PO.C[0].s?`<p>${PO.C[0].s}</p>`:''):'<p>Vérifiez sur les balises, puis touchez votre piste pour partir d’ici.</p>'}${PO.q}<div class="go">${PO.C.map((a,i)=>{const f=a.k&&fer.has(a.k);
  return un?(a.pt?`<button class="g1" data-m="${i}">Partir d’ici</button>${f?'<p>Cette piste est marquée fermée.</p>':''}`:''):`<button class="g3" data-m="${i}"${a.pt?'':' disabled'}><i style="background:${a.co||(a.hp?'#777':'#3b454e')}">${'ABCD'[i]}</i><span>${a.t}<small>${f?'Marquée fermée':a.hp?'Absent du plan':a.pt?(a.co?a.s:'Remontée'):'Sans itinéraire'}</small></span></button>`}).join('')}${RE1}</div>`);go()}
$('d').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||!PO)return;const i=+b.dataset.m,a=PO.C[i],en=rt>=0;if(!a.pt)return;R.a={l:`Ma position à ${hm(PO.t)}, ${a.t}`,...a.pt,pos:1};PO.ch=i;$('d').hidden=true;$('d').classList.remove('po');
 if(en){rt=-1;sig=''}form();calc(true);if(R.b){if(en&&S.length)demarre(0)}else if(racine.classList.contains('plein'))dis('Départ choisi. Touchez maintenant l’arrivée.');else{$('it').scrollIntoView({block:'start'});dis('Départ choisi. Indiquez maintenant l’arrivée.')}go()});
function cherche(){finp();if(!navigator.geolocation)return carte('<h3>Position indisponible</h3><p>Ce navigateur ne donne pas la position.</p>');
 let mx=null,t0=0;PO=null;go();$('ou').classList.add('ch1');$('om').disabled=true;carte('<h3>Recherche de votre position…</h3><p id="pe1">Autorisez la localisation si le téléphone le demande. Restez à découvert.</p>');$('m').scrollIntoView({block:'start'});
 const rate=(h,t)=>{finp();carte(`<h3>${h}</h3><p>${t}</p><div class="go">${RE1}</div>`)};
 pto=setTimeout(()=>mx?affiche(mx):rate('Position introuvable','Aucun signal reçu. Restez à découvert, puis réessayez.'),30000);
 pw=navigator.geolocation.watchPosition(p=>{if(Date.now()-p.timestamp>30000)return;const k=p.coords.accuracy;if(!mx||p.timestamp-mx.timestamp>4000||k<=mx.coords.accuracy)mx=p;if(!t0){t0=1;clearTimeout(pto);pto=setTimeout(()=>affiche(mx),9000)}if(mx.coords.accuracy<=15)return affiche(mx);const e=$('pe1');if(e)e.textContent=`Précision actuelle : ${Math.round(mx.coords.accuracy)} m. Elle s’améliore encore.`},
  e=>{if(mx&&e.code!==1)return;rate(e.code===1?'Localisation refusée':'Position introuvable',e.code===1?'Autorisez la localisation pour cette application dans les réglages du téléphone, puis réessayez.':'Aucun signal reçu. Restez à découvert, puis réessayez.')},{enableHighAccuracy:true,maximumAge:0,timeout:28000})}
$('ou').onclick=$('om').onclick=cherche;
// un point vieux de 5 minutes disparaît : il ne dit plus où vous êtes
setInterval(()=>{if(PO&&Date.now()-PO.t>3e5){if($('d').classList.contains('po'))carte('<h3>Position dépassée</h3><p>Elle date de plus de 5 minutes.</p><div class="go">'+RE1+'</div>');PO=null;go()}},15000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&pw!=null){finp();effp()}});
moi.f=()=>{$('moi').innerHTML=!PO||Date.now()-PO.t>3e5?'':PO.C.map((a,i)=>!a.z||PO.ch>=0&&PO.ch!==i?'':`<g transform="translate(${X(a.z[0]).toFixed(1)} ${Y(a.z[1]).toFixed(1)})"><circle r="19" fill="#0a62d0" opacity=".25"/><circle r="11" fill="#0a62d0" stroke="#fff" stroke-width="3"/>${PO.ch<0?`<text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" style="stroke:none">${'ABCD'[i]}</text>`:''}</g>`).join('')}}
