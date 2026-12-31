// ---- itinéraire : réseau orienté, raccords saisis à la main
const RG={verte:0,bleue:1,rouge:2,noire:3},CO=['verte','bleue','rouge','noire'],nmP=p=>p.n||p.q||'Liaison',ky=o=>o.s+'|'+(o.t?'↑'+o.n:nmP(o));
const F0=['Vars|↑Fontbonne','Vars|Mourrée','Vars|Caribou','Vars|Grand Vallon','Vars|Éterlou','Vars|La Faisandière','Vars|Serre Meyrand','Vars|Cabrettes','Vars|Chastardon','Vars|Lièvre','Vars|Casse','Vars|Grand Ubac','Vars|Les Écureuils','Vars|Mur du Vallon','Risoul|Côte Belle','Risoul|Gentiane','Risoul|Faucons','Risoul|Pinatiaux','Risoul|Sources','Risoul|Vautours','Risoul|Plate de la Nonne','Risoul|↑R12 Mélézet','Risoul|↑R16 Bergerie'];
const NO={'Risoul|Plate de la Nonne':'haut réservé aux clubs','Risoul|↑R12 Mélézet':'arrêté au pylône 5'};
const B={ref:'horaire du 28 décembre',com:NO,quand:' le 28 décembre',et:null,li:{}};let base=new Set(F0),man={};
const jour=()=>new Date().toLocaleDateString('sv');
const R={a:null,b:null,mx:2,tk:false,w:null};let fer;
const refer=()=>{fer=new Set(base);for(const k in man)man[k]?fer.add(k):fer.delete(k)};
const bascule=c=>{const x=!fer.has(c);if(x===base.has(c))delete man[c];else man[c]=x;refer()};
try{const m=JSON.parse(localStorage.getItem('vr-ferm'));if(m?.j===jour()&&m.v===3){man=m.man||{};Object.assign(R,{a:m.a,b:m.b,mx:m.mx??2,tk:!!m.tk})}}catch{}
refer();
const gard=()=>{try{localStorage.setItem('vr-ferm',JSON.stringify({j:jour(),v:3,man,a:R.a,b:R.b,mx:R.mx,tk:R.tk}))}catch{}};
// remarque du bulletin ; état d'origine ouvert ou prévu mais classé fermé = une partie seulement est fermée
const cite=c=>B.com[c]?`« ${B.com[c][0].toUpperCase()+B.com[c].slice(1)} »`:'',partie=c=>{const e=B.et?.[c];return!!e&&e[0]==='F'&&(e[4]==='O'||e[4]==='P')};
const rem=c=>!c?'':fer.has(c)?`<p><b>Marquée fermée</b>${partie(c)?` : ouverte en partie seulement. Bulletin : ${cite(c)}. Évitée par les itinéraires.`:B.com[c]?` (${B.com[c]}${B.quand})`:''}</p>`:B.com[c]?`<p><b>${partie(c)?'Attention, partie fermée':'Remarque du bulletin'} :</b> ${cite(c)}</p>`:'';
const avis=(k,u)=>{if(!B.et||u)return'';const e=B.et[k],t=!e?'Absent du bulletin : seul le balisage fait foi':e[0]==='O'?'Ouvert au bulletin':e[0]==='P'?'Ouverture prévue, pas encore confirmée':fer.has(k)?(partie(k)?'Partie annoncée fermée au bulletin':'Annoncé fermé au bulletin'):partie(k)?'Partie fermée au bulletin, rouvert par vous':'Fermé au bulletin, rouvert par vous';return`</p><p><b>${t}${e?.[1]?` (${e[1]})`:''}.</b>`};
const cum=a=>{const c=[0];for(let i=1;i<a.length;i++)c.push(c[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));return c};
const cut=(a,s,e)=>{const c=cum(a),at=v=>{for(let i=1;i<a.length;i++)if(v<=c[i]){const f=(v-c[i-1])/((c[i]-c[i-1])||1);return[a[i-1][0]+(a[i][0]-a[i-1][0])*f,a[i-1][1]+(a[i][1]-a[i-1][1])*f]}return a[a.length-1]};return[at(s),...a.filter((_,i)=>c[i]>s+.05&&c[i]<e-.05),at(e)].map(p=>[+p[0].toFixed(1),+p[1].toFixed(1)])};
const pos=(a,q)=>{const c=cum(a);let b=[1e9,0];for(let i=1;i<a.length;i++){const u=a[i-1],v=a[i],L=(v[0]-u[0])**2+(v[1]-u[1])**2;if(!L)continue;const t=Math.max(0,Math.min(1,((q[0]-u[0])*(v[0]-u[0])+(q[1]-u[1])*(v[1]-u[1]))/L)),d=Math.hypot(u[0]+t*(v[0]-u[0])-q[0],u[1]+t*(v[1]-u[1])-q[1]);if(d<b[0])b=[d,c[i-1]+t*Math.sqrt(L)]}return b[1]};
const AD={};const ed=(u,e)=>(AD[u]??=[]).push(e);
G.p.forEach((p,i)=>{if(p.r)for(let j=1;j<p.r.length;j++)ed(p.r[j-1][0],{v:p.r[j][0],p:i,s:p.r[j-1][1],e:p.r[j][1],k:ky(p)})});
G.l.forEach((l,i)=>ed(l.r[0],{v:l.r[1],l:i,k:ky(l)}));
// passages où il faut pousser, mesurés sur le relief réel : [début, fin, longueur, montée, A arrivée ou D départ seulement]
const dur=(i,s,e)=>(G.p[i].d||[]).filter(d=>Math.min(e,d[1])-Math.max(s,d[0])>(d[1]-d[0])*.5);
const pouss=(z,av,ap)=>{if(!z.t)return'';const M=z.t.flatMap(([i,s,e],k)=>dur(i,s,e).filter(d=>d[4]==='A'?k===z.t.length-1&&e<=d[1]+1&&(!ap||ap.l!=null):d[4]!=='D'||k===0&&(!av||av.l!=null)));if(!M.length)return'';
 const h=M.reduce((a,d)=>a+d[3],0),l=M.reduce((a,d)=>a+d[2],0);return h>=5?`<b>Remontée à faire en poussant</b> : environ ${h} m de montée sur ${l} m.`:`Passage plat${h>1?' ou en légère montée':''} sur ${l} m environ : gardez de la vitesse.`};
// un point : {l:nom, n:nœuds} ou {l, p:tracé, t:position} (touché sur une piste) ou {l, tops:[nœuds]}
function route(A0,B0,mx,tk,fx){
 const ok=e=>!fx.has(e.k)&&(e.l==null?RG[G.p[e.p].c]<=mx:!(tk&&G.l[e.l].t==='téléski'));
 const cost=(e,pk)=>e.l!=null?500+mid(G.l[e.l].pts)[2]*.2:(e.e-e.s)*(1+.1*RG[G.p[e.p].c])+(e.k===pk?0:25)+dur(e.p,e.s,e.e).reduce((a,d)=>a+(d[3]>=5?d[3]*20:0),0);
 const D=new Map(),Q=[];const push=(c,n,k,pr,e)=>{const id=n+'\n'+k;if(D.has(id)&&D.get(id).c<=c)return;const o={c,n,k,pr,e,id};D.set(id,o);Q.push(o)};
 const sub=(o,s,e)=>({p:o.p,s,e,k:ky(G.p[o.p])});
 const ta=A0.p!=null&&G.p[A0.p],tb=B0.p!=null&&G.p[B0.p];
 let end=null;const fin=(c,pr,e)=>{if(!end||c<end.c)end={c,pr,e}};
 if(ta){const nx=ta.r?.find(r=>r[1]>=A0.t-.5);if(!nx)return null;const e=sub(A0,A0.t,Math.max(A0.t,nx[1]));if(B0.p===A0.p&&B0.t>=A0.t){const z=sub(A0,A0.t,B0.t);if(ok(z))return[z]}if(!ok(e))return null;push(cost(e,''),nx[0],e.k,null,e.e-e.s>.5?e:null)}
 else A0.n.forEach(n=>push(0,n,'',null,null));
 let gn,ge=null;if(tb){const pv=[...(tb.r||[])].reverse().find(r=>r[1]<=B0.t+.5);if(!pv)return null;ge=sub(B0,pv[1],Math.max(pv[1],B0.t));if(!ok(ge))return null;gn=[pv[0]]}else gn=B0.n||B0.tops;
 while(Q.length){Q.sort((a,b)=>b.c-a.c);const o=Q.pop();if(o.x)continue;o.x=1;if(D.get(o.id)!==o)continue;if(end&&o.c>=end.c)break;
  if(gn.includes(o.n))fin(o.c+(ge?cost(ge,o.k):0),o,ge&&ge.e-ge.s>.5?ge:null);
  for(const e of AD[o.n]||[])if(ok(e))push(o.c+cost(e,o.k),e.v,e.k,o,e)}
 if(!end)return null;const w=end.e?[end.e]:[];for(let o=end.pr;o;o=o.pr)if(o.e)w.unshift(o.e);return w}
// regroupe les tronçons d'une même piste
const pas=w=>{const S=[];for(const e of w){const z=S[S.length-1];if(e.l!=null){S.push({l:e.l,k:e.k,g:[G.l[e.l].pts]});continue}const p=G.p[e.p];if(z&&z.l==null&&z.k===e.k&&z.c===p.c){const y=z.t[z.t.length-1];if(y[0]===e.p&&Math.abs(y[2]-e.s)<1)y[2]=e.e;else z.t.push([e.p,e.s,e.e])}else S.push({k:e.k,c:p.c,n:nmP(p),u:!p.n&&p.q!=='Route à Carlos',t:[[e.p,e.s,e.e]]})}
 S.forEach(z=>{if(z.t)z.g=z.t.map(t=>cut(G.p[t[0]].pts,t[1],t[2]))});return S};
const nmS=z=>z.l!=null?G.l[z.l].n:z.n;
const lieux=[];
for(const n in G.tw)lieux.push({l:n,z:'Village',n:[G.tw[n][0]]});
RE.forEach(r=>{if(G.poi[r[2]])lieux.push({l:r[2],z:r[3],n:[G.poi[r[2]]]})});
G.l.forEach(l=>{lieux.push({l:l.n+', départ',z:`${l.t} · ${l.s} · en bas`,n:[l.r[0]]});lieux.push({l:l.n+', arrivée',z:`${l.t} · ${l.s} · en haut`,n:[l.r[1]]})});
PI.forEach(r=>{if(G.poi[r[2]])lieux.push({l:r[2],z:'Pique-nique · '+r[3],n:[G.poi[r[2]]]})});
{const m={};G.p.forEach(p=>{if(p.n&&p.r)(m[ky(p)]??={l:p.n+', haut de la piste',z:`Piste ${p.c} · ${p.s}`,tops:[],pi:1}).tops.push(p.r[0][0])});
 G.p.forEach(p=>{const q=p.n&&m[ky(p)];if(q&&q.tops.length>1)G.p.forEach(x=>{if(x.r&&ky(x)===ky(p))x.r.slice(1).forEach(r=>{const i=q.tops.indexOf(r[0]);if(i>=0&&q.tops.length>1)q.tops.splice(i,1)})})});lieux.push(...Object.values(m))}
function point(o,tp){if(o.li!=null){const l=G.l[o.li],a=o.pts[0],b=o.pts[o.pts.length-1],h=tp&&Math.hypot(tp[0]-b[0],tp[1]-b[1])<Math.hypot(tp[0]-a[0],tp[1]-a[1]);return{l:l.n+(h?', arrivée':', départ'),n:[l.r[h?1:0]]}}
 if(o.pi!=null){const p=G.p[o.pi];return p.r?{l:tp?`Point touché sur ${nmP(p)}`:`Milieu de ${nmP(p)}`,p:o.pi,t:pos(p.pts,tp||mid(p.pts))}:null}
 const n=G.poi[o.n];return n?{l:o.n,n:[n]}:null}
let ac=null;
function acts(o,tp){ac=point(o,tp);const c=o.li!=null?ky(G.l[o.li]):o.pi!=null?ky(G.p[o.pi]):null,x=c&&fer.has(c);
 return rem(c)+(ac?`<div class="go">${ac.p!=null||ac.l===o.n?'':`<p style="width:100%;margin:0">${ac.l}</p>`}<button class="g1" data-r="a">Partir d’ici</button><button class="g1" data-r="b">Aller ici</button>${c?`<button data-f="${c}">${x?'Rouvrir':'Marquer fermée'}</button>`:''}</div>`:`<p>${o.pi!=null?'Sens de circulation incertain : non utilisé pour les itinéraires.':'Hors des pistes damées : pas d’itinéraire à ski.'}</p>`)}
const hh=t=>t.replace(/^0/,'').replace(':','h');
function form(){$('ia').value=R.a?.l||'';$('ib').value=R.b?.l||'';$('mx').value=R.mx;$('tk').checked=R.tk;$('fs').textContent=`Fermetures prises en compte (${fer.size})`;$('fl').innerHTML=[...fer].map(c=>{const[s0,n0]=c.split('|'),n=n0.replace('↑','');return`<button data-f="${c}" aria-label="Rouvrir ${n}">${n}, ${n0[0]==='↑'?'remontée, ':''}${s0}${B.com[c]?` (${B.com[c]})`:''}${man[c]?' (signalée par vous)':''} ×</button>`}).join('')||'<p>Aucune.</p>'}
let S=[];
const lia=Z=>{const x=new Set(Z.map(z=>z.k.split('|')[0]));return x.size>1&&Object.values(B.li).some(v=>v&&v!=='O'&&v!=='P')?'<p><b>Liaison Vars – Risoul annoncée fermée au bulletin. Ne tentez pas ce trajet.</b></p>':''};
const tard=L=>{const d=new Date(),m=d.getHours()*60+d.getMinutes();if(m<480||m>1080)return'';const x=L.map(z=>G.l[z.l]).filter(l=>{const[a,b]=l.f.split(':');return a*60+ +b-m<45});return x.length?`<p><b>Attention à l’heure :</b> ${x.map(l=>`${l.n} ferme à ${hh(l.f)}`).join(', ')}. Vous risquez de rester bloqué.</p>`:''};
function calc(vue,fixe){gard();const h=$('ro');S=[];R.w=null;h.innerHTML='';if(R.a&&R.b){const w=fixe||route(R.a,R.b,R.mx,R.tk,fer);R.w=w;if(w&&!w.length)h.innerHTML='<p class="re">Vous y êtes déjà : c’est le même endroit sur les pistes.</p>';
 else if(w){S=pas(w);const L=S.filter(z=>z.l!=null),mxc=Math.max(-1,...S.filter(z=>z.c).map(z=>RG[z.c])),der=L.map(z=>G.l[z.l]).sort((a,b)=>a.f<b.f?-1:1)[0];
  h.innerHTML=`<p class="re">${L.length?`${L.length} remontée${L.length>1?'s':''}`:'Aucune remontée'}${mxc>=0?`, piste la plus difficile : ${CO[mxc]}`:''}</p><div class="al"><b>Avant de partir</b><p>Vérifiez que chaque étape est ouverte. Une étape fermée ? Touchez « C’est fermé » : l’itinéraire est recalculé.${der?` Remontée du trajet qui ferme la première : ${der.n}, ${hh(der.f)} (${B.ref}).`:''}</p>${tard(L)}${lia(S)}</div><ol class="st">${S.map((z,i)=>{const n=S[i+1],l=z.l!=null&&G.l[z.l],a=l&&A[l.n];
   const q=l?`${l.t[0].toUpperCase()+l.t.slice(1)}. Descendez en haut, à ${ca(a)}${mt(a[1])}. Ferme à ${hh(l.f)}.`:`${z.u?`Tronçon ${z.c==='verte'?'vert':z.c==='bleue'?'bleu':z.c==='rouge'?'rouge':'noir'}, sans nom sur le plan`:`Piste ${z.c}`}, jusqu’${!n?'à l’arrivée':n.l!=null?`au départ de la remontée ${nmS(n)}`:n.u?`à l’étape ${i+2}`:`à l’embranchement avec ${nmS(n)}`}.`;
   const f=z.k==='Risoul|Route à Carlos'||(z.t&&z.t.some(t=>t[0]===95))?' Passages plats signalés : gardez de la vitesse.':'';
   return`<li><b class="k" style="--c:${l?C.lift:C[z.c]}">${i+1}</b><div><h3><button data-e="${i}">${nmS(z)}</button></h3><p>${q}${f}${avis(z.k,z.u)}</p>${(x=>x?`<p>${x}</p>`:'')(f?'':pouss(z,S[i-1],n))}</div><button class="x" data-f="${z.k}">C’est fermé</button></li>`}).join('')}</ol><p style="margin-top:12px">Le balisage sur place prime toujours sur cet itinéraire. <button class="z" id="rx" style="margin-top:8px">Effacer l’itinéraire</button></p>`;$('rx').onclick=()=>{efface();$('m').scrollIntoView({block:'start'})}}
 else{const o=[],T=(m,t,f)=>route(R.a,R.b,m,t,f);for(let m=R.mx+1;m<4;m++)if(T(m,R.tk,fer)){o.push(`en acceptant les pistes ${CO[m]}s`);break}if(R.tk&&T(R.mx,false,fer))o.push('en acceptant les téléskis');if(fer.size&&T(R.mx,R.tk,new Set()))o.push('si toutes les fermetures indiquées étaient levées');
  h.innerHTML=`<div class="al"><b>Aucun itinéraire fiable avec ces réglages</b><p>${o.length?`Il en existe un ${o.join(', ou ')}.`:'Demandez à un pisteur ou au personnel des remontées.'}</p></div>`}}
 const ds=S.flatMap(z=>z.g.map(a=>[sm(a),z.l!=null?C.lift:C[z.c],z.l!=null]));$('cl').hidden=!S.length;for(const i of['gl','mk'])$(i).classList.toggle('dim',!!S.length);
 $('rt').innerHTML=ds.map(d=>`<path d="${d[0]}" stroke="#fff" stroke-width="13"/>`).join('')+ds.map(d=>`<path d="${d[0]}" stroke="${d[1]}" stroke-width="${d[2]?5:7}"${d[2]?' stroke-dasharray="10 6" stroke-linecap="butt"':''}/>`).join('');
 if(vue&&S.length){cadre(S);$('hi').setAttribute('d','');$('d').hidden=true;sel=-1}go()}
const efface=()=>{R.a=R.b=null;form();calc();show(-1)};$('cl').onclick=efface;
const cadre=Z=>{const a=Z.flatMap(z=>z.g.flat()),x=a.map(p=>p[0]),y=a.map(p=>p[1]),m=Math.max(45,(Math.max(...x)-Math.min(...x))*.11);fit([Math.min(...x)-m,Math.min(...y)+98-m,Math.max(...x)+m,Math.max(...y)+98+m])};
function badges(){const bx=[];$('nb').innerHTML=S.map((z,i)=>{let L=z.g.map(a=>mid(a)[2]).reduce((a,b)=>a+b,0),t=L*.5,o='';for(const a of z.g){const l=mid(a)[2];if(t<=l){const p=cut(a,Math.max(0,t-1),t),q=cut(a,t,Math.min(l,t+1)),A1=p[0],B1=q[q.length-1],an=Math.atan2(B1[1]-A1[1],B1[0]-A1[0])*57.3;let x=X(A1[0]),y=Y(A1[1]),n=0;while(bx.some(b=>Math.hypot(b[0]-x,b[1]-y)<25)&&n++<5)y-=25;bx.push([x,y]);o=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M14 -7 24 0 14 7z" transform="rotate(${an.toFixed(0)})" style="fill:#14202b;stroke:#fff;stroke-width:1.500"/><circle r="12.500" fill="#14202b" stroke="#fff" stroke-width="2"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" style="stroke:none">${i+1}</text></g>`;break}t-=l}return o}).join('')+(S.length?[[S[0].g[0][0],'Départ'],[S[S.length-1].g.at(-1).at(-1),'Arrivée']].map(([p,t])=>`<g transform="translate(${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)})"><circle r="7" fill="#fff" stroke="#14202b" stroke-width="4"/><text y="27" text-anchor="middle" font-size="16" font-weight="700" fill="#14202b">${t}</text></g>`).join(''):'')}
for(const[id,re,k]of[['ia','ra','a'],['ib','rb','b']]){const f=$(id),l=$(re);let c=[];
 const lst=()=>{const v=nz(f.value.trim()),ok=lieux.filter(o=>k==='b'||!o.pi);c=(v?ok.filter(o=>nz(o.l).includes(v)||nz(o.z).includes(v)).sort((a,b)=>nz(b.l).includes(v)-nz(a.l).includes(v)):ok).slice(0,v?30:18);l.innerHTML=c.map((o,i)=>`<button data-i="${i}">${o.l}<small>${o.z}</small></button>`).join('')||'<p style="padding:10px 12px;margin:0">Aucun lieu trouvé.</p>';l.hidden=false};
 f.onfocus=()=>{f.select();lst()};f.oninput=lst;l.onclick=e=>{const b=e.target.closest('button');if(!b)return;R[k]=c[b.dataset.i];l.hidden=true;form();calc(true)};
 f.onchange=()=>setTimeout(()=>{if(!f.value.trim()){R[k]=null;calc()}else if(l.hidden)f.value=R[k]?.l||''},300)}
document.addEventListener('pointerdown',e=>{for(const[i,r]of[['ia','ra'],['ib','rb']])if(!e.target.closest('#'+i+',#'+r)&&!$(r).hidden){$(r).hidden=true;$(i).value=R[i==='ia'?'a':'b']?.l||''}});
$('sw').onclick=()=>{[R.a,R.b]=[R.b,R.a];if(R.a?.tops){R.a={...R.a,n:R.a.tops}}form();calc(true)};
$('mx').onchange=e=>{R.mx=+e.target.value;calc()};$('tk').onchange=e=>{R.tk=e.target.checked;calc()};
document.addEventListener('click',e=>{const b=e.target.closest('[data-r],[data-f],[data-e]');if(!b)return;if(b.dataset.r){R[b.dataset.r]=ac;form();calc(true);if(R.a&&R.b)$('m').scrollIntoView({block:'start'});else{show(-1);$('it').scrollIntoView({block:'start'})}}
 else if(b.dataset.f){const c=b.dataset.f;bascule(c);gard();form();calc();if(sel>=0)show(sel)}
 else{const z=S[b.dataset.e];cadre([z]);$('m').scrollIntoView({block:'start'})}});
