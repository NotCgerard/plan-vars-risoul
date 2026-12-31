// ---- bulletins : etat.json est déposé par le robot, la dernière copie reste sur le téléphone
{
const EK='vr-etat';let E=null,enc=false,msg='';
const quand=m=>{const d=new Date(m),j=d.toLocaleDateString('sv')===jour(),h=`${d.getHours()}h${String(d.getMinutes()).padStart(2,'0')}`;return{j,t:j?`aujourd’hui à ${h}`:`${d.toLocaleDateString('fr',{day:'numeric',month:'long'})} à ${h}`}};
const vieux=()=>!E||['Vars','Risoul'].some(s=>!E.st[s]||!quand(E.st[s].maj).j);
function applique(e){E=e;base=new Set(F0.filter(k=>!e.st[k.split('|')[0]]));B.com={};for(const k of base)if(NO[k])B.com[k]=NO[k];
 for(const k in e.e){const[x,c]=e.e[k];if(x==='F')base.add(k);if(c)B.com[k]=c}
 B.vieux=vieux;B.st=e.st;B.et=e.e;B.li=e.li||{};B.quand='';B.ref='horaire du bulletin';
 for(const l of G.l){const v=e.e[ky(l)],ok=t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t);if(v&&ok(v[2])&&ok(v[3])){l.o=v[2];l.f=v[3]}const o=txl(l);if(o)o.tx=o.tx.replace(/<br>[^<]*à [^<]*\([^<]*\)/,`<br>${hm(l.o)} à ${hm(l.f)} (bulletin des stations)`)}
 tabl();$('hr').textContent='Horaires du dernier bulletin reçu.';refer()}
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function bandeau(){const b=$('bu'),v=vieux();$('et').classList.toggle('al',v);
 let h='<p><b>Fermetures</b></p>';if(!E)h+='<p>Aucun bulletin reçu. Liste du 28 décembre au soir : <b>vérifiez les ouvertures vous-même.</b></p>';
 else{for(const s of['Vars','Risoul']){const x=E.st[s];h+=x?`<p>${s} : bulletin lu ${quand(x.maj).j?'':'le '}${esc(quand(x.maj).t)}${x.ok?'':' (dernière lecture échouée)'}</p>`:`<p>${s} : liste du 28 décembre au soir</p>`}
  if(v)h+='<p><b>Ces fermetures ne sont pas d’aujourd’hui. Ne vous y fiez pas.</b></p>';
  const n=Object.values(E.e).filter(x=>x[0]==='P').length;if(!v&&n)h+=`<p>${n>1?`${n} ouvertures prévues, pas encore confirmées`:"1 ouverture prévue, pas encore confirmée"} par les stations.</p>`;
  h+='<p>C’est l’heure de lecture : une station peut ne pas avoir encore signalé un changement.</p>';
  if(Object.values(E.li||{}).some(x=>x&&x!=='O'&&x!=='P'))h+='<p><b>Liaison Vars – Risoul annoncée fermée.</b></p>'}
 b.innerHTML=h+(msg?`<p>${msg}</p>`:'');$('ac').textContent=enc?'Lecture en cours…':'Actualiser les fermetures';$('ac').disabled=enc;leg();listedam()}
const leg=()=>{const v=vieux(),l=$('lg');l.className=v?'al':'';l.innerHTML='<svg width="20" height="20" viewBox="-10 -10 20 20"><circle r="8.500" fill="#fff" stroke="#b3121a" stroke-width="2"/><path d="M-3.800-3.800L3.800 3.800M3.800-3.800L-3.800 3.800" stroke="#b3121a" stroke-width="2.500"/></svg><span>'+(!E?'Fermé au 28 décembre. Vérifiez les ouvertures.':v?`Fermé ${esc(quand(E.st.Vars?.maj||E.st.Risoul?.maj).t.replace(/^/,'le '))}. Liste périmée.`:`Fermé. Bulletin lu ${esc(quand([E.st.Vars.maj,E.st.Risoul.maj].sort()[0]).t)}.`)+'</span>'};
const valide=e=>e?.v===1&&e.st&&e.e&&typeof e.e==='object'&&Object.values(e.st).every(x=>!isNaN(new Date(x.maj)))&&Object.values(e.e).every(x=>Array.isArray(x)&&'OPF'.includes(x[0]));
const net=e=>{for(const k in e.e)e.e[k]=e.e[k].map(esc);return e};
async function actualise(main){if(enc)return;enc=true;msg='';bandeau();
 try{const r=await fetch('etat.json?'+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok)throw 0;const e=net(await r.json());if(!valide(e))throw 0;
  // ne jamais remplacer un bulletin par un plus ancien
  if(E)for(const s in E.st)if(!e.st[s]||e.st[s].maj<E.st[s].maj){e.st[s]=E.st[s];e.li[s]=E.li?.[s];for(const k in e.e)if(k.startsWith(s+'|'))delete e.e[k];for(const k in E.e)if(k.startsWith(s+'|'))e.e[k]=E.e[k]}
  try{localStorage.setItem(EK,JSON.stringify(e))}catch{}const av=E&&JSON.stringify([E.e,E.li]);applique(e);if(sel>=0&&N[sel].pi!=null&&document.visibilityState==='visible')show(sel);if(av!==JSON.stringify([e.e,e.li]))majtrajet();if(main)msg='C’est la dernière version disponible. Les bulletins sont relus plusieurs fois par jour : fiez-vous à l’heure affichée.'}
 catch{msg=navigator.onLine?'Mise à jour impossible pour le moment. Dernière liste conservée.':'Pas de réseau. Dernière liste conservée.'}
 enc=false;bandeau()}
try{const e=JSON.parse(localStorage.getItem(EK));if(valide(e))applique(e)}catch{}
bandeau();$('ac').onclick=()=>actualise(true);
let der=0;const auto=()=>{if(document.visibilityState==='visible'&&Date.now()-der>6e4){der=Date.now();actualise()}else bandeau()};
document.addEventListener('visibilitychange',auto);addEventListener('online',()=>{der=0;auto()});setTimeout(auto,300);
// appli gardée à l'écran : relecture toutes les 5 minutes
setInterval(()=>{if(document.visibilityState==='visible')auto()},3e5);
document.querySelectorAll('a[href^=http]').forEach(a=>{a.target='_blank';a.rel='noopener'});
// chapitres : état retenu sur le téléphone
{const C='vr-chap';let m={};try{m=JSON.parse(localStorage.getItem(C))||{}}catch{}
 const D=[...document.querySelectorAll('.ch')];for(const x of D){if(x.dataset.ch in m)x.open=!!m[x.dataset.ch];x.addEventListener('toggle',()=>{m[x.dataset.ch]=x.open?1:0;try{localStorage.setItem(C,JSON.stringify(m))}catch{}})}
}
let touche=false;for(const t of['pointerdown','keydown'])addEventListener(t,()=>touche=true,{once:true,capture:true});
{const h=$('hc'),app=matchMedia('(display-mode:standalone)').matches||navigator.standalone;const pret=()=>{h.textContent=app?'Application enregistrée : le plan s’ouvre sans réseau.':'Pour l’avoir sans réseau : bouton de partage, puis « Sur l’écran d’accueil ». Ouvrez ensuite l’icône une fois avec du réseau.'};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(r=>{navigator.serviceWorker.ready.then(()=>{if(!$('nv'))pret()});let pr=null,go1=false;
 // nouvelle version : appliquée seule quand l'application passe en arrière-plan ou au lancement, jamais pendant l'usage
 const mettre=()=>{if(!pr||go1)return;go1=true;navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});pr.postMessage('maj')};
 const prop=w=>{pr=w;if(document.visibilityState==='hidden'||!touche&&performance.now()<15e3)return mettre();h.innerHTML='<br>Nouvelle version prête. Elle s’installera quand vous quitterez l’application. <button class="z" id="nv">Installer maintenant</button>';$('nv').onclick=mettre};
 const neuf=w=>w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)prop(w)});
 let vu=Date.now();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')mettre();else if(Date.now()-vu>3e5){vu=Date.now();r.update().catch(()=>{})}});
 if(r.waiting&&navigator.serviceWorker.controller)prop(r.waiting);neuf(r.installing);r.addEventListener('updatefound',()=>neuf(r.installing))}).catch(()=>{h.textContent='Enregistrement hors connexion impossible dans ce navigateur.'});
navigator.storage?.persist?.().catch(()=>{})}
}
