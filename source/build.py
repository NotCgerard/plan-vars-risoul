import re,hashlib,json,os,shutil,glob
W='/home/claude/w/';O='/home/claude/pages/site/'
t=open(W+'index.html').read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(a[:80],t.count(a)); t=t.replace(a,b)
t=re.sub(r'<meta name="claude:search"[^>]*>\n','',t)
ff=''.join(f"@font-face{{font-family:'{f}';font-weight:{w};font-display:swap;src:url(polices/{n}-{w}.woff2) format('woff2')}}" for f,n,ws in(('Barlow','barlow',(400,500,600)),('Barlow Semi Condensed','barlow-semi-condensed',(500,600,700))) for w in ws)
t=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>',lambda m:'<meta name="robots" content="noindex"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Vars Risoul"><meta name="theme-color" media="(prefers-color-scheme:light)" content="#ffffff"><meta name="theme-color" media="(prefers-color-scheme:dark)" content="#10151b"><link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icone-180.png"><link rel="icon" href="icone-192.png"><style>'+ff+'body{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}#et{border:1px solid var(--line);border-radius:8px;padding:12px 14px;margin:12px 0 4px;max-width:640px}#et.al{border:2px solid #d81f26}#et p{margin:0 0 4px}#et .z{margin-top:8px;margin-right:8px}#et small{font-size:14.5px;color:var(--mut)}</style>',t)
r('content="width=device-width,initial-scale=1"','content="width=device-width,initial-scale=1,viewport-fit=cover"')
r('<p style="margin-top:8px">Ou touchez le plan,','<div id="et"><div id="bu" aria-live="polite"></div><button class="z" id="ac">Actualiser les fermetures</button><small id="hc"></small></div>\n<p style="margin-top:8px">Ou touchez le plan,')
r('<div id="et"><div id="bu"','<button class="z" id="om">Partir de ma position GPS</button><div id="et"><div id="bu"')
t,n=re.subn(r'<p>Liste de départ : bulletins des deux stations.*?Pour ajouter une fermeture',lambda m:'<p>Liste tirée des bulletins de <a href="https://bulletin.lumiplan.pro/displayAllNoMarge.php?pays=france&region=alpes&station=vars&pdf=true">Vars</a> et de <a href="https://bulletin.lumiplan.pro/displayAllNoMarge.php?pays=france&region=alpes&station=risoul&pdf=true">Risoul</a>. Vos propres signalements restent prioritaires jusqu’à ce soir. Pour ajouter une fermeture',t);assert n==1
r('Horaires relevés dans les bulletins des stations le 28 décembre 2026. Ils changent','<span id="hr">Horaires relevés dans les bulletins des stations le 28 décembre 2026.</span> Ils changent')
t,n=re.subn(r'<li><b>Au 28 décembre 2026 :</b>.*?</li>\n','',t);assert n==1
r("$('lt').innerHTML=['Vars'","const tabl=()=>$('lt').innerHTML=['Vars'"); r("</tbody></table>`).join('');","</tbody></table>`).join('');tabl();")
# état avant la construction des fiches : G et B doivent exister
r("const N=[];","const N=[];const txl=l=>N.find(o=>o.li===G.l.indexOf(l));",1)
r("let first=true;const start=",open('bulletin.js').read()+"\nlet first=true;const start=")
# webcams : liens seulement
r("const sm=a=>{",open('webcams.js').read()+"const sm=a=>{")
r("pic:'#6d28c9'}","pic:'#6d28c9',cam:'#00788f'}")
r('stroke-width="2" fill="none" stroke-linecap="round"/>\'};','stroke-width="2" fill="none" stroke-linecap="round"/>\',cam:\'<path d="M2.500 6h9.500v8.500H2.500zM12 9.200l5.500-2.700v7.500L12 11.300z" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>\'};')
r("['pic','Pique-nique'],","['pic','Pique-nique'],['cam','Webcams'],")
r("k==='resto'||k==='pic'?'d':''","k==='resto'||k==='pic'||k==='cam'?'d':''")
r("$('lp').innerHTML=li('pic');","$('lp').innerHTML=li('pic');$('lw').innerHTML=li('cam');")
r('<button data-g="${i}">Voir sur le plan</button></div></article>','<div class="cb">${o.url?lcam(o,"lk"):""}<button data-g="${i}">Voir sur le plan</button></div></div></article>')
i=t.index('<div class="l" id="lp"></div></section>')+len('<div class="l" id="lp"></div></section>')
t=t[:i]+'\n<section class="w" style="padding-top:0"><h2>Webcams</h2><p>Chaque lien ouvre la page du fournisseur de la station. Il faut du réseau. Regardez l’heure de l’image : elle peut dater. Une webcam ne dit pas si une piste est ouverte. Les emplacements sur le plan sont approximatifs.</p><div class="l" id="lw"></div></section>'+t[i:]
_w='<section class="w" style="padding-top:0"><h2>Webcams</h2>';assert t.count(_w)==1
t=t.replace(_w,'<section class="w" style="padding-top:0"><h2>Pistes damées</h2><div id="ld"></div><p class="mn">Tel que signalé par les stations. L’heure est celle du bulletin, pas celle du passage de la dameuse, qui n’est pas publiée. La neige tombée depuis a pu recouvrir la piste. Une piste absente de la liste n’est pas forcément non damée.</p></section>\n'+_w)
# chapitres dépliables
def pli(m):
    ti=m[2]; k=re.sub(r'\W+','-',ti.lower()).strip('-')
    return f'{m[1]}<details class="ch" data-ch="{k}"{" open" if ti=="Itinéraire" else ""}><summary><h2>{ti}</h2></summary>{m[3]}</details></section>'
t,n=re.subn(r'(<section class="w"[^>]*>)<h2>([^<]*)</h2>(.*?)</section>',pli,t,flags=re.S);assert n==8,n
r('<div id="ret"><div class="w"><div><h2>Ne ratez pas la liaison</h2>','<div id="ret"><details class="ch" data-ch="liaison" open><summary class="s"><h2>Ne ratez pas la liaison</h2></summary><div class="w"><div>')
i=t.index('<h3>Rentrer à Risoul</h3>');j=t.index('</div></div></div>',i);t=t[:j]+'</div></div></details></div>'+t[j+18:]
r('contre 2 557 m ailleurs.','contre 2 557 m ailleurs. Ceux des pistes sont calculés d’après le relief de l’IGN et arrondis à 10 m.')
i=t.index("const bg='");j=t.index("';",i);from sol import sol
_F=json.load(open(W+'decor.json'))['F'];_k=_F.index('<rect x="-3000" y="900"')
assert _F[_k:].count('style="fill:#fff"')==1
_F=_F[:_k]+_F[_k:].replace('height="4000" fill="#fff"/>','height="4000" style="fill:var(--n0)"/>').replace('style="fill:#fff"/>','style="fill:var(--n0)"/>'+sol(),1)
t=t[:i]+"const bg='"+_F+t[j:]
r('<b>Montagnes grises :</b> simple décor, sans valeur de repère.','<b>Montagnes du fond et ciel :</b> décor inventé, sans valeur de repère.')
t=t.replace('</head>','<style>'+open('chapitres.css').read()+open('onglets.css').read()+'</style></head>',1)
r("const R={a:null,b:null,mx:2,tk:false,w:null}","const R={a:null,b:null,mx:PRF.mx,tk:PRF.tk,w:null}")
r('fit(SE[s.clientWidth>900?0:1][1])','fit((SE.find(a=>a[0]===PRF.se)||SE[0])[1])')
r('#et small{','.ch>summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:48px}.ch>summary::-webkit-details-marker{display:none}.ch>summary h2{margin:0}.ch>summary::after{content:"";flex:none;width:11px;height:11px;margin-right:6px;border:solid currentColor;border-width:0 3px 3px 0;transform:rotate(45deg) translate(-3px,-3px)}.ch[open]>summary::after{transform:rotate(-135deg) translate(-3px,-3px)}section.w:has(>.ch){padding-block:6px!important;border-top:1px solid var(--line)}section.w>.ch[open]{padding-bottom:18px}#ret .s{max-width:1240px;margin:0 auto;padding:10px 16px;box-sizing:border-box}#ret .w{padding-top:0!important}#et small{')
# ---- lot confort mobile
r('<header class="w"><h1>Plan Vars – Risoul, hiver 2026-2027</h1><p>Version personnelle non officielle, redessinée d’après les plans 2026-2027 des deux stations.</p></header>',
 '<header id="hd"><div class="w"><h1>Vars – Risoul</h1><div class="hb"><button id="rg" aria-label="Paramètres"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round" aria-hidden="true"><path d="__ROUE__"/><circle cx="12" cy="12" r="3.200"/></svg></button><button id="sos">Secours</button></div></div></header><p class="w" id="so">Plan personnel non officiel, hiver 2026-2027</p>')
r('body{padding-top:env(safe-area-inset-top);','body{')
r('.ch>summary{list-style','.cb{display:flex;flex-wrap:wrap;gap:4px 20px;align-items:center}.lk{display:inline-flex;align-items:center;min-height:44px;font-weight:600}#d .go .lc{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:6px;background:#fff;color:#14202b;font:600 16px "Barlow Semi Condensed",sans-serif;text-decoration:none}#hd{position:sticky;top:0;z-index:20;background:var(--bg);padding:calc(6px + env(safe-area-inset-top)) 0 6px;border-bottom:1px solid var(--line)}#hd .w{display:flex;justify-content:space-between;align-items:center}#hd h1{font-size:26px}#sos{background:#d81f26;color:#fff;border:0;border-radius:6px;padding:0 18px}#so{font-size:14.5px;color:var(--mut);margin:6px auto}#m,#it{scroll-margin-top:calc(57px + env(safe-area-inset-top))}'
 '#gl .ff path:not(:last-child){opacity:.3}#gl .ff .t{stroke-dasharray:7 7}#fx.dim{opacity:.35}#lg{font-size:15px;margin:0 auto 6px;display:flex;gap:8px;align-items:center;max-width:1240px;padding-inline:16px}#lg svg{flex:none}#lg.al{color:light-dark(#b3121a,#ff8a8f);font-weight:600}'
 '#pn{position:absolute;left:8px;right:8px;bottom:8px;max-width:520px;background:#fff;color:#14202b;border:1px solid #9aa5ae;border-radius:10px;box-shadow:0 6px 20px #0004;display:flex;flex-direction:column;max-height:calc(100% - 72px);overflow:hidden;color-scheme:light;--line:#d5dbe0;--mut:#55626d;--bg:#fff}#pn[hidden],#d:not([hidden])~#pn{display:none}#pt{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;background:none;border:0;text-align:left;padding:8px 14px;min-height:56px;flex:none}#ps b{display:block;font-size:18px;line-height:1.2}#ps small{font:400 15px Barlow,sans-serif;color:#55626d}#pe{flex:none;text-decoration:underline;text-underline-offset:3px}'
 '#pw p{margin:0;background:#d81f26;color:#fff;padding:8px 14px;font-size:15px}#pk{display:flex;gap:6px;overflow-x:auto;padding:2px 10px 10px;flex:none}#pk button{flex:none;display:flex;align-items:center;gap:7px;background:#fff;border:1px solid #c5cdd3;border-radius:22px;padding:0 13px 0 7px}#pk i{width:28px;height:28px;border-radius:14px;color:#fff;font-style:normal;display:grid;place-items:center}#pn #ro{display:none;margin:0;padding:0 14px 14px;overflow:auto;overscroll-behavior:contain}#pn.ouv #ro{display:flex;flex-direction:column}#pn #ro>*{flex:none}#pn #ro .st{order:-1}#pn #ro .al{margin-top:14px}#pt[hidden]{display:none}#pn.ouv #pk{display:none}#pn:not(.ouv) #pe::after{content:""}#ro .re{display:none}#ri:empty{display:none}#ri{margin:12px 0 0}'
 '#to{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom));max-width:480px;margin:auto;z-index:30;background:#14202b;color:#fff;border:1px solid #fff6;border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:6px 6px 6px 16px;box-shadow:0 6px 20px #0006}#to[hidden]{display:none}#ta{background:#ffd65c;color:#14202b;border:0;border-radius:6px;padding:0 18px;min-height:48px}'
 '#sd{border:0;border-radius:12px;padding:18px;width:min(92vw,420px);box-sizing:border-box;background:var(--bg);color:inherit}#sd::backdrop{background:#000a}#sd h2{margin:0 0 8px}#sd a{display:flex;justify-content:space-between;align-items:center;background:#d81f26;color:#fff;text-decoration:none;border-radius:8px;min-height:60px;padding:0 16px;margin-top:10px;font:600 20px "Barlow Semi Condensed",sans-serif}#sd p{margin:12px 0}#sd{max-height:calc(100dvh - 24px);overflow:auto}#gb,#gp{width:100%;min-height:52px;border-radius:8px;margin-top:14px;background:light-dark(#14202b,#eef2f5);color:light-dark(#fff,#10151b);border:0}#gp{background:none;color:inherit;border:1px solid var(--line);margin-top:0}#gb:disabled{opacity:.6}.gc{margin-top:12px;display:grid;gap:4px}.gc span{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.gc b{font:700 26px "Barlow Semi Condensed",sans-serif;font-variant-numeric:tabular-nums}#sx{width:100%;min-height:52px;border:1px solid var(--line);background:none;border-radius:8px}'
 '.ch>summary{list-style')
r('</div></div><div id="d" aria-live="polite" hidden></div></div>' if '</div></div><div id="d" aria-live="polite" hidden></div></div>' in t else '<div id="d" aria-live="polite" hidden></div></div>',
 '<div id="d" aria-live="polite" hidden></div><div id="pn" hidden><button id="pt"><span id="ps"></span><span id="pe"></span></button><div id="pw" role="alert"></div><div id="pk" aria-label="Étapes"></div><button id="go">Démarrer</button><div id="er" aria-live="polite"></div><div id="ro" aria-live="polite"></div></div></div>')
r('<div id="ro" aria-live="polite"></div></details>','<p id="ri" aria-live="polite"></p></details>')
t,n=re.subn(r'\n(<div class="row" id="sec"[^>]*></div>)',r'\n\1\n<p id="lg"></p>',t);assert n==1
r('<g id="lb"></g><g id="mk">','<g id="lb"></g><g id="fx" style="pointer-events:none"></g><g id="mk">')
r('<g id="nb" style="pointer-events:none"></g>','<g id="nb" style="pointer-events:none"></g><g id="moi" style="pointer-events:none"></g>')
r("e.style.display=off.has(e.dataset.k)?'none':'';","{e.style.display=off.has(e.dataset.k)?'none':'';const c=clo(N[e.dataset.i]);e.classList.toggle('ff',!!c&&fer.has(c))}")
i=t.index(" let h='';const put=");j=t.index("lb.innerHTML=h;badges();");t=t[:i]+" badges();noms(z,bx);moi();vie();"+t[j+len("lb.innerHTML=h;badges();"):]
r("const bx=[];$('nb')","const bx=[];NB.length=0;$('nb')");r("bx.push([x,y]);o=`","bx.push([x,y]);NB.push([x-15,y-15,x+15,y+15],[x+19*Math.cos(an/57.3)-8,y+19*Math.sin(an/57.3)-8,x+19*Math.cos(an/57.3)+8,y+19*Math.sin(an/57.3)+8]);o=`")
r('<text y="27" text-anchor="middle" font-size="16" font-weight="700" fill="#14202b">${t}</text>','')
r('stroke-width:4px;stroke-linejoin','stroke-width:5px;stroke-linejoin')
r("for(const i of['gl','mk'])$(i)","for(const i of['gl','mk','fx'])$(i)")
r("if(vue&&S.length){cadre(S);","if(vue){ouv=false;if(R.a&&R.b)$('to').hidden=true}panneau();if(vue&&S.length){cadre(S);")
r(";fit([Math.min(...x)-m,Math.min(...y)+98-m,Math.max(...x)+m,Math.max(...y)+98+m])}",",cote=!$('pn').hidden&&$('pn').offsetWidth<s.clientWidth*.6&&s.clientHeight<480,pw=cote?$('pn').offsetWidth+12:0,ph=$('pn').hidden||cote?0:$('pn').offsetHeight+8,x0=Math.min(...x)-m,x1=Math.max(...x)+m,y0=Math.min(...y)-m,y1=Math.max(...y)+m,k=Math.min((s.clientWidth-62-pw)/(x1-x0),(s.clientHeight-ph)/(y1-y0),8);V={x:(x0+x1)/2+(31-pw/2)/k,y:(y0+y1)/2+ph/2/k,k};go()}")
r("bascule(c);gard();form();calc();if(sel>=0)show(sel)}","bascule(c);gard();form();calc();if(sel>=0)show(sel);toast(c)}")
r("const z=S[b.dataset.e];cadre([z]);","const z=S[b.dataset.e];ouv=false;panneau();cadre([z]);")
r("R[k]=c[b.dataset.i];l.hidden=true;form();calc(true)}","R[k]=c[b.dataset.i];l.hidden=true;form();f.blur();calc(true);if(R.a&&R.b)setTimeout(()=>$('m').scrollIntoView({block:'start'}),60)}")
i=t.index("// ---- bulletins : etat.json");t=t[:i]+open('damage.js').read()+open('confort.js').read()+open('position.js').read().replace('__REEL__',open(W+'reel.json').read())+open('anim.js').read()+open('alerte.js').read()+open('meteo.js').read()+t[i:]
r("let first=true;const start=","anime();\nlet first=true;const start=")
r('<div id="er" aria-live="polite"></div>','<div id="av" role="alert" hidden></div><div id="er" aria-live="polite"></div>')
t=t.replace('</body>','',1)
r('<script>\n{\n','<div id="to" role="status" hidden><span id="tm"></span><button id="ta">Annuler</button></div>\n<dialog id="sd" aria-labelledby="sh"><h2 id="sh">Secours</h2><p>Indiquez la piste et le numéro de la balise la plus proche.</p><a href="tel:+33492465814">Pistes de Vars<span>04 92 46 58 14</span></a><a href="tel:+33492462957">Pistes de Risoul<span>04 92 46 29 57</span></a><a href="tel:112">Urgences<span>112</span></a><button id="gb">Afficher ma position GPS</button><div id="gz" aria-live="polite"></div><button id="sx" style="margin-top:14px">Fermer</button></dialog>\n<script>\n{\n')
import math as _m
def _roue(n=8,r=7.6,R=10.4):
    P=[]
    for i in range(n):
        c=2*_m.pi*i/n-_m.pi/2
        for w,q in((-.235,r),(-.15,R),(.15,R),(.235,r)): P.append(f'{12+q*_m.cos(c+w):.2f} {12+q*_m.sin(c+w):.2f}')
    return 'M'+'L'.join(P)+'Z'
r('__ROUE__',_roue())
seg=lambda nom,L:''.join(f'<label><input type="radio" name="{nom}" value="{v}"><span>{l}</span></label>' for v,l in L)
r('<dialog id="sd"','<dialog id="pr" aria-labelledby="prt"><h2 id="prt">Paramètres</h2><fieldset class="sg" id="th"><legend>Apparence</legend><div>'+''.join(f'<label><input type="radio" name="th" value="{v}"><span>{l}</span></label>' for v,l in(('light','Clair'),('dark','Sombre'),('','Système')))+'</div></fieldset><p class="pn" id="tn"></p><h3>Calcul d’itinéraire</h3><fieldset class="sg q4" id="pm"><legend>Difficulté maximale par défaut</legend><div>'+seg('pm',((0,'Verte'),(1,'Bleue'),(2,'Rouge'),(3,'Noire')))+'</div></fieldset><label class="sw"><span>Éviter les téléskis par défaut</span><input type="checkbox" id="pt0" role="switch"></label><p class="pn" id="pi">Utilisé pour tous vos itinéraires. Pour changer seulement aujourd’hui, passez par le chapitre Itinéraire.</p><h3>Affichage</h3><fieldset class="sg" id="ps0"><legend>Taille du texte</legend><div>'+seg('ps0',((1,'Normale<small>conseillée</small>'),(1.12,'Grande'),(1.25,'Très grande')))+'</div></fieldset><p class="pn" id="pq"></p><label class="sw"><span>Lettres sur les pistes<small>V verte, B bleue, R rouge, N noire</small></span><input type="checkbox" id="pl0" role="switch"></label><label class="sw"><span>Plan animé<small>Remontées, ciel et skieur sur votre trajet</small></span><input type="checkbox" id="pa0" role="switch"></label><label class="sl"><span>Secteur affiché à l’ouverture</span><select id="pe0"></select></label><button id="px">Fermer</button></dialog><dialog id="sd"')
# apparence appliquée avant le premier affichage
t=t.replace('<style>',"<script>function theme(v){const r=document.documentElement;r.style.colorScheme=v||'';document.querySelectorAll('meta[name=theme-color]').forEach(m=>{const d=v?v==='dark':/dark/.test(m.media);m.content=d?'#10151b':'#ffffff'})}try{const v=localStorage.getItem('vr-theme');if(v==='light'||v==='dark')theme(v)}catch{}\nconst PRF={mx:2,tk:false,ts:1,lt:false,se:'Tout',an:!matchMedia('(prefers-reduced-motion:reduce)').matches},tailles=()=>document.documentElement.style.setProperty('--ts',PRF.ts);try{const p=JSON.parse(localStorage.getItem('vr-regl'))||{};if([0,1,2,3].includes(p.mx))PRF.mx=p.mx;if([1,1.12,1.25].includes(p.ts))PRF.ts=p.ts;PRF.tk=p.tk===true;PRF.lt=p.lt===true;if(typeof p.an==='boolean')PRF.an=p.an;if(typeof p.se==='string')PRF.se=p.se}catch{}tailles()</script><style>",1)
r('<button id="zo" aria-label="Dézoomer">−</button>','<button id="zo" aria-label="Dézoomer">−</button><button id="pl" aria-label="Plein écran" aria-pressed="false" style="display:grid;place-items:center;padding:0"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.500"><path d="M2 7V2h5M13 2h5v5M18 13v5h-5M7 18H2v-5"/></svg></button><button id="ou" aria-label="Où suis-je ?" style="display:grid;place-items:center;padding:0"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.300"><circle cx="12" cy="12" r="6.500"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg></button>')
r("d.innerHTML=`<h3>${o.n}</h3><p>${o.sub}</p>${o.tx?`<p>${o.tx}</p>`:''}${o.tel?`<p>${T(o.tel)}</p>`:''}${acts(o,tp)}<button","d.classList.remove('po');d.innerHTML=`${fiche(o,i,tp)}<button")
r('Math.max(.9,s.clientWidth/(m[2]+80))):2.200}}go()}','Math.max(.9,s.clientWidth/(m[2]+80))):2.200}}degage(o);go()}')
r('#to{position:fixed','#d:not(.po){padding:10px 14px 12px}#d{max-height:calc(100% - 24px);overflow:auto;box-sizing:border-box}#d h3{padding-right:40px;margin:0}#d .fc{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-right:34px}#d.po h3{padding-right:0}#d:not(.po) p:not(.fc){padding-right:6px}#d .fb{gap:7px}#d .fb button{padding:0 10px;flex:1 1 auto}#d #fd[hidden]{display:none}#to{position:fixed')
r('<div class="row" id="flt" aria-label="Filtres et itinéraire"></div>','<div id="bw"><div id="br"><button class="z" id="gi">Itinéraire</button><button class="z" id="bf" aria-expanded="false" aria-controls="pf">Filtres</button><button class="z" id="bs" aria-expanded="false" aria-controls="pz">Secteurs</button></div><div class="pp" id="pf" role="group" aria-label="Filtres" hidden><p>Touchez pour masquer ou afficher sur le plan.</p><div id="flt"></div><button class="z" id="ft" hidden>Tout afficher</button></div><div class="pp" id="pz" role="group" aria-label="Secteurs" hidden><p>Choisissez la zone à afficher.</p><div id="sec"></div></div></div><div id="bk" hidden></div>')
r('<div class="row" id="sec" style="padding-top:10px" aria-label="Secteurs"></div>\n','')
r("$('flt').innerHTML='<button class=\"z\" id=\"gi\" style=\"order:-1\">Itinéraire</button>'+F.map","$('flt').innerHTML=F.map")
r("b.setAttribute('aria-pressed',!off.has(b.dataset.k))}chips();","b.setAttribute('aria-pressed',!off.has(b.dataset.k));const n=F.filter(f=>off.has(f[0])).length;$('bf').innerHTML=n?`Filtres <b>${n} masqué${n>1?'s':''}</b>`:'Filtres';$('ft').hidden=!n}chips();")
r("if(b.id==='gi'){$('it').scrollIntoView({block:'start'});return}","")
r("if(b){show(-1);fit(SE[b.dataset.n][1])}};","if(b){volet();show(-1);fit(SE[b.dataset.n][1]);$('m').scrollIntoView({block:'nearest'})}};")
r('#to{position:fixed','#bw{position:relative}#br{position:relative;z-index:16;display:grid;grid-template-columns:repeat(3,auto);gap:8px;padding:0 16px 12px;justify-content:stretch}#br button{padding:0 8px;white-space:nowrap}#br b{display:block;font-size:13.5px;line-height:1.1;color:light-dark(#ffd65c,#8a4b00)}#br [aria-expanded=true]{outline:3px solid #0a62d0;outline-offset:2px}.pp{position:absolute;left:8px;right:8px;top:calc(100% - 4px);z-index:16;max-width:560px;background:var(--bg);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 24px #0005;padding:12px}.pp[hidden],#bk[hidden]{display:none}.pp p{margin:0 0 10px;font-size:15.5px}#flt,#sec{display:grid;grid-template-columns:1fr 1fr;gap:8px}#sec button{padding:6px 8px;min-height:50px;line-height:1.15}#ft{margin-top:10px;width:100%}#bk{position:fixed;inset:0;z-index:15}#to{position:fixed')
r('#to{position:fixed','@media(max-height:480px) and (orientation:landscape){.plein #pn{right:auto;width:44%;max-height:calc(100% - 16px)}.plein #cl{left:calc(44% + 20px)!important}#er p{font-size:15.5px;margin-top:5px}#er{padding:8px 12px}.eb{margin-top:8px}.eb button{min-height:50px}.eh b{font-size:21px}#ef{min-height:44px}}.plein{overflow:hidden}.plein #m{position:fixed;inset:calc(57px + env(safe-area-inset-top)) 0 0 0;height:auto;z-index:19;border:0}.plein #pn,.plein #d{bottom:calc(8px + env(safe-area-inset-bottom))}'
 '#go,#es{background:#14202b;color:#fff;border:0;border-radius:8px;min-height:52px;font-size:18px}#go{margin:0 10px 10px;flex:none}#go[hidden],#pn.ouv #go{display:none}#er:empty{display:none}#pn.rte #pt,#pn.rte #pk,#pn.rte #go,#pn.rte #ro{display:none}#er{padding:12px 14px;overflow:auto}#er p{margin:8px 0 0;font-size:17px}.eh{display:flex;gap:12px;align-items:center}.eh i{flex:none;width:44px;height:44px;border-radius:22px;color:#fff;display:grid;place-items:center;font:700 24px "Barlow Semi Condensed",sans-serif}.eh small{display:block;font-size:15px;color:#55626d}.eh b{font:700 26px/1.1 "Barlow Semi Condensed",sans-serif}#er .en{color:#55626d}.eb{display:grid;grid-template-columns:2fr 3fr;gap:8px;margin-top:12px}.eb button{min-height:60px;border-radius:8px;font-size:18px}#ep,#ef{background:none;border:1px solid #9aa5ae;color:#14202b}#ep:disabled{opacity:.4}#ef{width:100%;border-radius:8px;margin-top:8px;min-height:48px}#ta[hidden]{display:none}.plein.enr #to{bottom:auto;top:calc(65px + env(safe-area-inset-top))}'
 '#ou{color:#0a62d0!important}#ou.ch1{background:#0a62d0!important;color:#fff!important}#om{margin-top:10px;display:flex;align-items:center;min-height:48px}#d.po{max-height:calc(100% - 16px);overflow:auto;box-sizing:border-box}#d .pq{opacity:.8;font-size:15px}#d .go .g2{background:none}#d.po .go{display:grid;grid-template-columns:auto 1fr}#d.po .go:has(.g3){grid-template-columns:1fr 1fr;margin-right:-28px}#d.po .go>:not(.g3){justify-self:start}#d.po .go>p{grid-column:1/-1;margin:0}#d .go .g3{width:auto;padding:4px 8px;line-height:1.15;display:flex;align-items:center;gap:12px;text-align:left;background:#fff;color:#14202b;min-height:58px}#d .g3 i{flex:none;width:30px;height:30px;border-radius:15px;color:#fff;font-style:normal;display:grid;place-items:center}#d .g3 small{display:block;font:400 14.5px Barlow,sans-serif;color:#55626d}#d .g3:disabled{opacity:.75}'
 '#to{position:fixed')
r("else{show(-1);$('it').scrollIntoView({block:'start'})}}","else{show(-1);if(racine.classList.contains('plein'))dis(R.a?'Départ choisi. Touchez maintenant l’arrivée.':'Arrivée choisie. Touchez maintenant le départ.');else $('it').scrollIntoView({block:'start'})}}")
r("form();calc();if(d?.V){","form();calc();reprend();if(rt>=0)first=false;if(d?.V&&rt<0){")
import datetime,zoneinfo
_a='<li><b>Raccord laissé de côté :</b>'
assert t.count(_a)==1
t=t.replace(_a,"<li><b>Pistes ouvertes en partie :</b> quand une remarque du bulletin annonce une partie fermée, la piste est classée fermée et les itinéraires l’évitent. Sa fiche cite la remarque. Vous pouvez la rouvrir.</li>\n<li><b>Remontées animées :</b> elles tournent d’après le dernier bulletin du jour et les horaires annoncés, pas en direct. Des sièges pâles et immobiles signalent une remontée à l’arrêt ou pas confirmée. Une remontée barrée est fermée.</li>\n"+_a)
r("e.style.display=off.has(o.k)?'none':'';if(!off.has(o.k))bx.push(","const vu=!off.has(o.k)&&(V.k>=LOIN||N.indexOf(o)===sel);e.style.display=vu?'':'none';if(vu)bx.push(")
r("function draw(){raf=0;","// en vue d'ensemble : pistes, remontées et fermetures seulement ; les lieux arrivent en zoomant\nconst LOIN=.36;\nfunction draw(){raf=0;")
_f='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2 6h9M16 6h2M2 14h2M9 14h9"/><circle cx="13.500" cy="6" r="2.300"/><circle cx="6.500" cy="14" r="2.300"/></svg>'
_g='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.500 16.500 7.500 6l3.500 6 2-3 5.500 7.500z"/></svg>'
r('aria-controls="pf">Filtres</button>','aria-controls="pf"></button>')
r('aria-controls="pz">Secteurs</button>','aria-controls="pz">'+_g+'<span>Secteurs</span></button>')
r("$('bf').innerHTML=n?`Filtres <b>${n} masqué${n>1?'s':''}</b>`:'Filtres';","$('bf').innerHTML='"+_f+"'+(n?`<span>Filtres <b>${n} masqué${n>1?'s':''}</b></span>`:'<span>Filtres</span>');$('bf').classList.toggle('act',!!n);")
r('<div id="pn" hidden>','<button id="mto" hidden></button><div id="pn" hidden>')
r('<dialog id="pr"','<dialog id="md" aria-labelledby="mdt"><h2 id="mdt">Météo du domaine</h2><div id="mz"></div><p class="mn">Prévision calculée, pas une mesure sur place : le temps change vite en montagne. Pour le risque d’avalanche, consultez l’affichage des pisteurs. Données <a href="https://open-meteo.com/">Open-Meteo.com</a>, licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr">CC BY 4.0</a>, valeurs arrondies.</p><button class="z" id="mx0">Fermer</button></dialog><dialog id="pr"')
VN=open('/home/claude/pages/VERSION').read().strip();VD=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Paris')).strftime('%d/%m/%Y à %Hh%M')
r('<script>\n{\n',f'<p class="w" style="color:var(--mut)">Tracés réels utilisés pour la position : <a href="https://www.openstreetmap.org/copyright">© les contributeurs d’OpenStreetMap</a>, licence ODbL. Passages plats et remontées calculés d’après le relief de l’IGN, via Mapterhorn. La position reste sur votre téléphone.</p><p class="w" id="ver" style="padding-bottom:24px;color:var(--mut)">Version {VN}, du {VD}</p>\n<script>\n{{\n')
# ---- trois onglets : Plan, Itinéraire, Infos
def prend(debut,fin):
    global t
    assert t.count(debut)==1,(debut,t.count(debut));i=t.index(debut);j=t.index(fin,i)+len(fin);x=t[i:j];t=t[:i]+t[j:];return x
so=prend('<p class="w" id="so">','</p>')
rech=prend('<div class="w" style="position:relative;padding-bottom:8px"><input id="q"','<div id="res" hidden></div></div>')
i=t.index('<div id="bw">');j=t.index('<p id="lg"></p>')+len('<p id="lg"></p>');plan=t[i:j];t=t[:i]+'@@'+t[j:]
plan=plan.replace('<button class="z" id="gi">Itinéraire</button>','').replace('<div id="m">','</div><div id="m">',1)
itin=prend('<section class="w" id="it">','</section>')
itin=itin.replace('<details class="ch" data-ch="itinéraire" open><summary><h2>Itinéraire</h2></summary>','').replace('<p id="ri" aria-live="polite"></p></details></section>','</section>')
ou='<p style="margin-top:8px">Ou touchez le plan, puis « Partir d’ici » ou « Aller ici ».</p>'
i=itin.index('<div id="et">');j=itin.index('</small></div>',i)+len('</small></div>');et=itin[i:j];itin=itin[:i]+itin[j:]
assert ou in itin and '<details id="fm">' in itin
itin=itin.replace(ou,'<p style="margin-top:10px">Ou touchez le plan, puis «\u00a0Partir\u00a0d’ici\u00a0» ou «\u00a0Aller\u00a0ici\u00a0».</p>')
itin=itin.replace('<details id="fm">','<p id="ri" aria-live="polite"></p>'+et+'<details id="fm">',1)
i=t.index('@@');j=t.index('<div id="to" role="status"');inf=t[i+2:j];t=t[:i]+'@@'+t[j:]
i=t.index('<p class="w" style="color:var(--mut)">Tracés réels');j=t.index('<script>\n{',i);pied=t[i:j];t=t[:i]+t[j:]
ico=dict(plan='<path d="M3 6l6-2.500 6 2.500 6-2.500v14l-6 2.500-6-2.500-6 2.500zM9 3.500v14M15 6v14"/>',itin='<circle cx="6" cy="18.500" r="2.500"/><circle cx="18" cy="5.500" r="2.500"/><path d="M8.500 18.500H15a3.500 3.500 0 0 0 0-7H9a3 3 0 0 1 0-6h6.500"/>',infos='<circle cx="12" cy="12" r="9"/><path d="M12 11v5.500M12 7.500v.1"/>')
nav='<nav id="tb" role="tablist" aria-label="Navigation">'+''.join(f'<button role="tab" data-o="{k}" aria-controls="{c}" aria-selected="{"true" if k=="plan" else "false"}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ico[k]}</svg><span>{l}</span>{"<em hidden></em>" if k=="itin" else ""}</button>' for k,l,c in(('plan','Plan','cp'),('itin','Itinéraire','vi'),('infos','Infos','vf')))+'</nav>'
t=t.replace('@@','<main id="ma"><div id="cp" role="tabpanel" aria-label="Plan"><div id="ht">'+rech+plan+'</div><div class="fe" id="vi" role="tabpanel" aria-label="Itinéraire" hidden><h2>Itinéraire</h2>'+itin+'</div><div class="fe" id="vf" role="tabpanel" aria-label="Infos" hidden><h2>Infos</h2>'+inf+so+pied+'</div></main>'+nav+'\n',1)
t=re.sub(r"\$\('m'\)\.scrollIntoView\([^)]*\)","onglet('plan')",t);t=re.sub(r"\$\('it'\)\.scrollIntoView\([^)]*\)","onglet('itin')",t)
assert 'scrollIntoView' not in t.split('<script>\n{')[1],re.findall(r'.{40}scrollIntoView',t)
_ids=re.findall(r'<[a-zA-Z][^>]*? id="([\w-]+)"',t);_dbl={x for x in _ids if _ids.count(x)>1}-{'dx'};assert not _dbl,('identifiants en double',_dbl)
def _ech(m):
    c=m[0]
    c=re.sub(r'(font-size:)(\d+(?:\.\d+)?)px',r'\1calc(\2px*var(--ts,1))',c)
    c=re.sub(r'(font:(?:\d{3} )?)(\d+(?:\.\d+)?)px',r'\1calc(\2px*var(--ts,1))',c)
    return re.sub(r'(#hd h1\{font-size:)calc\((\d+)px\*var\(--ts,1\)\)',r'\1\2px',c)
t=re.sub(r'<style>.*?</style>',_ech,t,flags=re.S)
open(O+'index.html','w').write(t)
for n in('barlow','barlow-semi-condensed'):
    for w in((400,500,600) if n=='barlow' else(500,600,700)): shutil.copy(f'/tmp/f/{n}/package/files/{n}-latin-{w}-normal.woff2',O+f'polices/{n}-{w}.woff2')
json.dump(dict(name='Plan Vars Risoul 2026-2027',short_name='Vars Risoul',lang='fr',start_url='./',scope='./',display='standalone',background_color='#ffffff',theme_color='#ffffff',icons=[dict(src=f'icone-{s}.png',sizes=f'{s}x{s}',type='image/png') for s in(192,512)]),open(O+'manifest.webmanifest','w'),ensure_ascii=False)
F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png']+sorted('polices/'+os.path.basename(f) for f in glob.glob(O+'polices/*.woff2'))
h=hashlib.sha256();[h.update(open(O+(f if f!='./' else 'index.html'),'rb').read()) for f in F]
open(O+'sw.js','w').write('''// Garde l'application complète sur le téléphone. etat.json et meteo.json ne sont jamais pris ici : la page gère sa dernière copie.
const V='vr-%s',F=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vr-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='maj')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\\/(etat|meteo)\\.json$/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
'''%(h.hexdigest()[:10],json.dumps(F)))
open(O+'.nojekyll','w').close()
