// nouveau bulletin pendant un trajet : prévenir, proposer un autre chemin, ne jamais changer le trajet en silence
let prop=null;const gardes=new Set();
const decoupe=()=>{const o=[];let z=null;for(const e of R.w||[]){const l=e.l!=null,c=l?0:G.p[e.p].c;if(!z||l||z.l||z.k!==e.k||z.c!==c)o.push(z={l,k:e.k,c,w:[]});z.w.push(e)}return o.map(z=>z.w)};
const noeud=(e,fin)=>e.l!=null?G.l[e.l].r[fin?1:0]:G.p[e.p].r?.find(r=>Math.abs(r[1]-(fin?e.e:e.s))<1)?.[0];
// autre chemin : depuis la fin de l'étape en cours (dessus) ou depuis son début
function autre(dessus,mx=R.mx,tk=R.tk){const c=decoupe()[rt];if(!c||!R.b)return null;const n=noeud(dessus?c.at(-1):c[0],dessus),A=!dessus&&rt===0?R.a:n?{n:[n]}:null,w=A&&route(A,R.b,mx,tk,fer);return w&&w.length?dessus?c.concat(w):w:null}
function controle(){for(const k of gardes)if(!fer.has(k))gardes.delete(k);
 const L=rt<0?[]:S.map((z,i)=>i).filter(i=>i>=rt&&fer.has(S[i].k)&&!gardes.has(S[i].k));if(!L.length){prop=null;return carte()}
 const ici=L[0]===rt,w=autre(!ici);prop={L,ici,w};
 if(!w){prop.o=[];for(let m=R.mx+1;m<4;m++)if(autre(!ici,m)){prop.o.push(`en acceptant les pistes ${CO[m]}s`);break}if(R.tk&&autre(!ici,R.mx,false))prop.o.push('en acceptant les téléskis')}
 etape();carte();cadre([S[L[0]]])}
function carte(){const a=$('av'),on=!!prop&&rt>=0;a.hidden=!on;$('pn').classList.toggle('alr',on);if(!on){a.innerHTML='';return}
 const{L,ici,w,o}=prop,n=[...new Set(L.map(i=>nmS(S[i])))].join(', '),Z=w?pas(w).slice(ici?0:1):[],r=Z.filter(z=>z.l!=null).length,mx=Math.max(-1,...Z.filter(z=>z.c).map(z=>RG[z.c]));
 a.innerHTML=`<h3>Fermeture annoncée : ${n}</h3><p>${ici?'C’est votre étape en cours.':`Étape ${L.map(i=>i+1).join(', ')} de votre trajet. Terminez d’abord l’étape en cours, ${nmS(S[rt])}.`}</p>${w?`<p><b>Autre chemin :</b> ${Z.map(nmS).join(', ')}. ${r?`${r}&nbsp;remontée${r>1?'s':''}`:'Aucune remontée'}${mx>=0?`, ${CO[mx]} au maximum`:''}.</p>`:`<p><b>Aucun autre chemin avec vos réglages.</b> ${o.length?`Il en existe un ${o.join(', ou ')}.`:'Demandez à un pisteur ou au personnel des remontées.'}</p>`}<div class="eb">${w?`<button id="aw">${ici?'Prendre l’autre chemin':'Changer de chemin'}</button>`:''}<button id="ag">${!w?'J’ai compris':ici?'J’y suis déjà':'Garder mon trajet'}</button></div>`;
 if(w)$('aw').onclick=()=>{const t=rt,z=S[t];if(t>0){const c=decoupe()[t][0],n0=noeud(c);if(n0)R.a={l:`Début de ${nmS(z)}`,n:[n0]}}prop=null;rt=-1;form();calc(false,w);demarre(0)};
 $('ag').onclick=()=>{if(ici)gardes.add(S[rt].k);else L.forEach(i=>gardes.add(S[i].k));prop=null;etape();cadre([S[rt]]);controle()}}
const rappel=()=>{const n=[...new Set(S.slice(rt).filter(z=>fer.has(z.k)).map(nmS))];return n.length?`<p><b>Fermeture annoncée : ${n.join(', ')}.</b> Vérifiez sur place avant de vous engager.</p>`:''};
function majtrajet(){if(!['ia','ib'].includes(document.activeElement?.id))form();
 if(rt>=0){calc(false,R.w);controle()}
 else{const a=signe(),n=[...new Set(S.filter(z=>fer.has(z.k)).map(nmS))];calc();if(a&&signe()!==a)dis(n.length?`Fermeture annoncée : ${n.join(', ')}. ${S.length?'Trajet recalculé.':'Aucun autre trajet avec vos réglages.'}`:'Nouveau bulletin : trajet recalculé.',12000)}
 if(sel>=0)show(sel)}
