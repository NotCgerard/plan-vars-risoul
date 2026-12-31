// plan animé : remontées, ciel et skieur. Ne tourne que si l'appli est à l'écran, sur l'onglet Plan.
const NSV='http://www.w3.org/2000/svg',gr=(id,av)=>{const e=document.createElementNS(NSV,'g');e.id=id;e.style.pointerEvents='none';av.before(e);return e};
const gAn=gr('an',$('lb')),gSk=gr('sk',$('moi')),nuages=g.querySelector('.nu'),stops=[...document.querySelectorAll('#ci stop')];
const etoiles=gr('ast',nuages),teinte=document.createElementNS(NSV,'rect');
{let q=1234;const al=()=>(q=(q*16807)%2147483647)/2147483647;let h='';for(let i=0;i<240;i++)h+=`<circle cx="${(-300+al()*2500).toFixed(0)}" cy="${(-900+al()*930).toFixed(0)}" r="${(1.2+al()*2.2).toFixed(1)}" fill="#fff"/>`;etoiles.innerHTML=h;etoiles.setAttribute('opacity',0);
 for(const[k,v]of Object.entries({id:'tnt',x:-3000,y:-3000,width:8000,height:3900,opacity:0}))teinte.setAttribute(k,v);g.querySelector('rect[y="900"]').before(teinte)}
const gVil=gr('vil',$('lb'));
const sombre=()=>{const c=racine.style.colorScheme;return c?c==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
// lever et coucher du soleil à Vars, en heure du téléphone (formule courante, à quelques minutes près)
function soleil(d){const r=Math.PI/180,j=Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5),b=2*Math.PI*(j-81)/364,eq=9.87*Math.sin(2*b)-7.53*Math.cos(b)-1.5*Math.sin(b),de=23.45*r*Math.sin(b),la=44.6*r,w=Math.acos((Math.sin(-.833*r)-Math.sin(la)*Math.sin(de))/(Math.cos(la)*Math.cos(de)))/r/15,m=12-6.68/15-eq/60-d.getTimezoneOffset()/60;return[m-w,m+w]}
const hxa=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixe=(a,b,f)=>`rgb(${hxa(a).map((x,i)=>Math.round(x+(hxa(b)[i]-x)*f)).join()})`;
const NUIT=['#0b1830','#1b3355','#3f6189','#16305c',.42,1],JOUR=['#a9cfec','#d3e7f5','#f3f9fd','#ffffff',0,0];
function ciel(){const d=new Date(),H=d.getHours()+d.getMinutes()/60,[lv,co]=soleil(d),P=[[lv-1.1,...NUIT],[lv-.3,'#3a4a82','#a9789a','#f5ab92','#7a5aa0',.26,.25],[lv+.5,'#86b4e0','#f3c9b8','#ffe3cf','#ffb08a',.12,0],[lv+1.8,...JOUR],[co-1.7,...JOUR],[co-.3,'#6f94c8','#f7b67c','#ffdfa8','#ff9550',.18,0],[co+.5,'#24305e','#8a5a86','#ee8a6a','#6a4a90',.3,.3],[co+1.3,...NUIT]];
 let i=P.findIndex(c=>c[0]>H),a,b,f=0;if(i<=0)a=b=P[0];else{a=P[i-1];b=P[i];f=(H-a[0])/(b[0]-a[0])}const nu=a[6]+(b[6]-a[6])*f,ds=sombre(),on=PRF.an;
 stops.forEach((e,k)=>e.style.stopColor=on&&!ds?mixe(a[k+1],b[k+1],f):e.dataset.o);teinte.setAttribute('fill',mixe(a[4],b[4],f));teinte.setAttribute('opacity',on&&!ds?(a[5]+(b[5]-a[5])*f).toFixed(3):0);etoiles.setAttribute('opacity',on?nu.toFixed(2):0);nuit=on?nu:0}
let nuit=0;stops.forEach(e=>e.dataset.o=e.style.stopColor);
const VILL=[[262,452],[474,706],[1358,556]],CHA=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-7 0v-8h14v8z" style="fill:#6b4a34"/><path d="M-10-7 0-15 10-7z" style="fill:#fff" stroke="#6b4a34" stroke-width="1.200"/><rect x="-4.500" y="-6" width="3.400" height="3.600" fill="#ffd23f"/><rect x="1.200" y="-6" width="3.400" height="3.600" fill="#ffd23f"/></g>`;
gVil.innerHTML=VILL.map(()=>'<g>'+CHA(-17,1,.85)+CHA(15,2,.9)+CHA(0,5,1.1)+'</g>').join('');
// tracés mesurés une fois
const mesure=a=>{const c=[0];for(let i=1;i<a.length;i++)c.push(c[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));return c};
// même courbe que celle dessinée par sm() : les sièges et le skieur restent exactement sur le trait
const lisse=a=>{if(a.length<3)return a;const o=[a[0]];let d=a[0];for(let i=1;i<a.length-1;i++){const p=a[i],q=a[i+1],e=i===a.length-2?q:[(p[0]+q[0])/2,(p[1]+q[1])/2],n=Math.min(12,Math.max(3,Math.ceil(Math.hypot(e[0]-d[0],e[1]-d[1])/6)));for(let k=1;k<=n;k++){const t=k/n,u=1-t;o.push([u*u*d[0]+2*u*t*p[0]+t*t*e[0],u*u*d[1]+2*u*t*p[1]+t*t*e[1]])}d=e}return o};
const LIG=G.l.map(l=>({l,a:lisse(l.pts)})).map(({l,a})=>({l,a,c:mesure(a),ty:/télémix|télépulsé/.test(l.t)?'cab':/téléski/.test(l.t)?'ski':'sie',b:[Math.min(...l.pts.map(p=>p[0])),Math.min(...l.pts.map(p=>p[1])),Math.max(...l.pts.map(p=>p[0])),Math.max(...l.pts.map(p=>p[1]))]}));
const surl=(a,c,d)=>{for(let i=1;i<a.length;i++)if(d<=c[i]||i===a.length-1){const f=Math.min(1,(d-c[i-1])/((c[i]-c[i-1])||1));return[a[i-1][0]+(a[i][0]-a[i-1][0])*f,a[i-1][1]+(a[i][1]-a[i-1][1])*f,Math.atan2(a[i][1]-a[i-1][1],a[i][0]-a[i-1][0])]}};
// 0 : fermée, 1 : à l'arrêt (hors horaires, bulletin ancien ou ouverture non confirmée), 2 : tourne
function etatl(l,h){const c=ky(l),e=B.et?.[c],m=t=>{const[a,b]=t.split(':');return+a+b/60};if(fer.has(c))return 0;if(!e||B.vieux?.()||e[0]==='P')return 1;return h>=m(l.o)&&h<m(l.f)?2:1}
const FORME={cab:['M-5.500-4.500h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2z','#e8590c','#e6bda6'],sie:['M-2.600-3.300h5.200a1.400 1.400 0 0 1 1.400 1.400v3.800a1.400 1.400 0 0 1-1.400 1.400h-5.200a1.400 1.400 0 0 1-1.400-1.400v-3.800a1.400 1.400 0 0 1 1.400-1.400z','#f08c00','#e3cda2'],ski:['M0-2.900a2.900 2.900 0 1 1-.01 0z','#364fc7','#b3bee0']},rese={cab:[],sie:[],ski:[]};
let clo0=0;
function cabines(){const nb={cab:0,sie:0,ski:0};if(PRF.an&&V.k>=.38&&!off.has('lift')){const W=s.clientWidth,H=s.clientHeight,z=Math.min(1.25,Math.max(.62,V.k*1.05)),d0=new Date(),h=d0.getHours()+d0.getMinutes()/60;
  for(const q of LIG){if(X(q.b[2])<-9||X(q.b[0])>W+9||Y(q.b[3])<-9||Y(q.b[1])>H+9)continue;const et=etatl(q.l,h);const L=q.c[q.c.length-1],ech=2**(Math.round(Math.log2(1/V.k)*2)/2),pas=(q.ty==='cab'?46:q.ty==='ski'?26:34)*z*ech,n=Math.max(1,Math.round(L/pas)),p0=L/n,v=(q.ty==='cab'?24:q.ty==='ski'?11:17)*z*ech,av=et===2?clo0*v:0;
   for(let b=0;b<(q.ty==='ski'?1:2);b++)for(let k=0;k<n;k++){let d=(k*p0+av+b*p0/2)%L;if(b)d=L-d;const[x0,y0,an]=surl(q.a,q.c,d),dc=q.ty==='ski'?0:(b?4.2:-4.2)*z,x=X(x0)-Math.sin(an)*dc,y=Y(y0)+Math.cos(an)*dc;if(x<-9||y<-9||x>W+9||y>H+9)continue;
    const R0=rese[q.ty],i=nb[q.ty]++;let e=R0[i];if(!e){e=document.createElementNS(NSV,'path');e.setAttribute('d',FORME[q.ty][0]);e.setAttribute('stroke','#fff');e.setAttribute('stroke-width',1.2);gAn.append(e);R0.push(e)}
    e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(et===2?z:z*.88).toFixed(2)})`);const co=et===2?FORME[q.ty][1]:FORME[q.ty][2];if(e.co!==co)e.style.fill=e.co=co;if(e.ca){e.style.display='';e.ca=0}}}}
 for(const t in rese)for(let i=nb[t];i<rese[t].length;i++){const e=rese[t][i];if(!e.ca){e.style.display='none';e.ca=1}}
 gAn.setAttribute('opacity',S.length?.3:1)}
const ASSIS='<path d="M-11-19V7H11" fill="none" stroke="#14202b" stroke-width="2.600"/><circle cx="-1" cy="-8" r="4.300" fill="#d81f26"/><path d="M-1-3v9h8v6" fill="none" stroke="#0a62d0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>',GLISSE='<path d="M-14 13H12q4 0 5-3" fill="none" stroke="#14202b" stroke-width="2.800" stroke-linecap="round"/><path d="M-2 12l4-8-6-5 3-8" fill="none" stroke="#0a62d0" stroke-width="5.200" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1-7l7 5" stroke="#0a62d0" stroke-width="3.400" stroke-linecap="round"/><path d="M6-2l-4 14" stroke="#14202b" stroke-width="1.700"/><circle cx="1" cy="-14" r="4.600" fill="#d81f26"/>';
gSk.innerHTML='<circle r="25" fill="#ffd65c" stroke="#14202b" stroke-width="2.500"/><g></g>';gSk.style.display='none';
let traj=null,tsk=0,mode='';
function skieur(){const on=PRF.an&&S.length&&rt<0;gSk.style.display=on?'':'none';if(!on){traj=null;return}
 if(!traj||traj.S!==S){let u=0;const T=S.flatMap(z=>z.g.map(a0=>{const a=lisse(a0),c=mesure(a),L=c[c.length-1],l=z.l!=null,q={a,c,L,l,t0:u};u+=Math.max(L,30)*(l?.38:1);q.t1=u;return q}));traj={S,T,u,d:Math.min(20,Math.max(6,4+S.length*1.6))};tsk=0}
 const f=Math.min(.9999,Math.max(0,(tsk%(traj.d+1.8)-.5)/traj.d)),u=f*traj.u,q=traj.T.find(q=>u<=q.t1)||traj.T.at(-1),[x,y,an]=surl(q.a,q.c,(u-q.t0)/(q.t1-q.t0)*q.L),dg=Math.cos(an)<0?-1:1,pe=q.l?0:Math.max(-32,Math.min(32,Math.atan(Math.tan(an))*57.3))*dg;
 gSk.setAttribute('transform',`translate(${X(x).toFixed(1)} ${(Y(y)-15).toFixed(1)}) scale(.8)`);const m=q.l?'a':'g',i=gSk.lastChild;if(mode!==m){mode=m;i.innerHTML=m==='a'?ASSIS:GLISSE}i.setAttribute('transform',`scale(${dg} 1) rotate(${pe.toFixed(0)})`)}
// appelé à chaque dessin du plan et à chaque image de l'animation
function vie(){cabines();skieur();const o=Math.max(0,(nuit-.3)/.7);gVil.style.display=o?'':'none';if(o){gVil.setAttribute('opacity',o);const k=Math.min(1.3,Math.max(.6,V.k*1.6));VILL.forEach(([x,y],i)=>gVil.children[i].setAttribute('transform',`translate(${X(x).toFixed(1)} ${Y(y).toFixed(1)}) scale(${k.toFixed(2)})`))}}
let idv=0,avt=0,nim=0;
const image=n=>{idv=requestAnimationFrame(image);if(n-avt<30)return;const dt=Math.min(.1,(n-avt)/1000);avt=n;clo0+=dt;tsk+=dt;if(!(nim++%3))nuages.setAttribute('transform',`translate(${(70*Math.sin(clo0/22)).toFixed(1)} 0)`);if(!raf)vie()};
function anime(){const ok=PRF.an&&document.visibilityState==='visible'&&!$('cp').inert;if(ok&&!idv){avt=performance.now();ciel();idv=requestAnimationFrame(image)}else if(!ok&&idv){cancelAnimationFrame(idv);idv=0}if(!PRF.an){ciel();nuages.removeAttribute('transform');go()}}
document.addEventListener('visibilitychange',anime);addEventListener('pagehide',()=>{cancelAnimationFrame(idv);idv=0});addEventListener('pageshow',anime);
setInterval(()=>{if(idv)ciel()},30000);matchMedia('(prefers-color-scheme:dark)').addEventListener('change',ciel);
