t=open('tpl_v2.html').read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(a[:70],t.count(a)); t=t.replace(a,b)
r('les restaurants d\'altitude et les aires de pique-nique. Carte','les restaurants d\'altitude et les aires de pique-nique, et on calcule un itinéraire à skis entre deux points. Carte')
r('id="flt" aria-label="Filtres">','id="flt" aria-label="Filtres et itinéraire">')
SEC='''<style>
#it{padding-block:18px 30px}#it h2{margin:0}.ab{display:grid;grid-template-columns:1fr 44px;gap:8px;max-width:640px;margin-top:12px}.ab>div{position:relative;grid-column:1}.ab label{display:block;font-weight:600;font-size:15px}
.ab input,#it select{width:100%;border:1px solid var(--line);background:var(--bg);border-radius:6px;padding:0 12px;min-height:44px;font-size:16px;color:inherit}#sw{grid-column:2;grid-row:1/3;align-self:center;background:none;border:1px solid var(--line);border-radius:6px;font-size:20px;padding:0;height:88px}
.rs{position:absolute;z-index:6;inset-inline:0;top:100%;background:var(--bg);border:1px solid var(--line);border-radius:6px;max-height:280px;overflow:auto;box-shadow:0 8px 24px #0004}.rs button{display:block;width:100%;background:none;border:0;text-align:left;padding:6px 12px}.rs small{display:block;color:var(--mut);font:400 14px Barlow,sans-serif}
.op{display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center;margin-top:12px}.op label{display:flex;align-items:center;gap:8px;min-height:44px}.op select{width:auto!important}.op input{width:22px;height:22px;min-height:0;accent-color:#0a62d0}
#fm{margin-top:4px;max-width:75ch}#fm summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600;text-decoration:underline}#fl{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}#fl button,.st button.x{background:none;border:1px solid var(--line);border-radius:6px;padding:0 12px}
#ro{margin-top:16px;max-width:760px}#ro .al{border:2px solid #d81f26;border-radius:8px;padding:12px 14px;margin:0 0 14px}#ro .al p{margin:4px 0 0}#ro .re{font-size:18px;font-weight:600;margin:0 0 10px}
.st{list-style:none;margin:0;padding:0}.st li{display:grid;grid-template-columns:36px 1fr auto;gap:2px 12px;border-top:1px solid var(--line);padding:12px 0;align-items:start}.st b.k{width:34px;height:34px;border-radius:17px;background:var(--c);color:#fff;display:grid;place-items:center;font:700 17px "Barlow Semi Condensed",sans-serif;border:1px solid var(--line)}
.st h3 button{background:none;border:0;padding:0;min-height:0;font:inherit;text-align:left;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}.st p{margin:2px 0 0;font-size:15.5px}
#d .go{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#d .go button{position:static;width:auto;min-height:44px;font-size:16px;border:1px solid #fff8;border-radius:6px;padding:0 12px;background:none}#d .go .g1{background:#fff;color:#14202b}
#gl.dim{opacity:.22}#mk.dim{opacity:.4}
</style>
<section class="w" id="it"><h2>Itinéraire</h2>
<div class="ab"><div><label for="ia">Départ</label><input id="ia" type="search" autocomplete="off" placeholder="Village, restaurant, remontée"><div class="rs" id="ra" hidden></div></div><div><label for="ib">Arrivée</label><input id="ib" type="search" autocomplete="off" placeholder="Restaurant, remontée, piste, village"><div class="rs" id="rb" hidden></div></div><button id="sw" aria-label="Inverser départ et arrivée">⇅</button></div>
<p style="margin-top:8px">Ou touchez le plan, puis « Partir d’ici » ou « Aller ici ».</p>
<div class="op"><label>Couleur maximale <select id="mx"><option value="0">Verte</option><option value="1">Bleue</option><option value="2" selected>Rouge</option><option value="3">Noire</option></select></label><label><input type="checkbox" id="tk"> Éviter les téléskis</label></div>
<details id="fm"><summary id="fs"></summary><p>Liste de départ : bulletins des deux stations, 28 décembre 2026 au soir. Elle ne se met pas à jour seule. Comparez-la chaque matin aux <a href="https://bulletin.lumiplan.pro/displayAllNoMarge.php?pays=france&region=alpes&station=vars&pdf=true">ouvertures à Vars</a> et <a href="https://bulletin.lumiplan.pro/displayAllNoMarge.php?pays=france&region=alpes&station=risoul&pdf=true">à Risoul</a>. Pour ajouter une fermeture, touchez la piste ou la remontée sur le plan. Touchez un nom ci-dessous pour la rouvrir.</p><div id="fl"></div></details>
<div id="ro" aria-live="polite"></div></section>
'''
r('<style>\n#ret{background',SEC+'<style>\n#ret{background')
r('fill="transparent"/></g>`).join(\'\')}</g>`;\nconst g=','fill="transparent"/></g>`).join(\'\')}</g><g id="nb" style="pointer-events:none"></g>`;\nconst g=')
r('<path id="hi" stroke="#ff9d00" stroke-width="9" opacity=".65" style="pointer-events:none"/></g>','<path id="hi" stroke="#ff9d00" stroke-width="9" opacity=".65" style="pointer-events:none"/><g id="rt" style="pointer-events:none"></g></g>')
r('<g id="mk">${pt.map','<g id="mk">${pt.map')
r("G.p.forEach(p=>N.push({k:p.c,n:p.n||'Liaison',","G.p.forEach((p,pi)=>N.push({k:p.c,pi,h:p.h,n:p.n||(p.q!=='Route à Carlos'&&p.q)||'Liaison',")
r("G.l.forEach(l=>N.push({k:'lift',","G.l.forEach((l,li)=>N.push({k:'lift',li,")
r('const i=N.indexOf(o),d=sm(o.pts),L=o.k===\'lift\';return`','const i=N.indexOf(o),d=sm(o.pts),L=o.k===\'lift\';return o.h?\'\':`')
r(" lb.innerHTML=h;"," lb.innerHTML=h;badges();")
r("function show(i,fly){sel=i;","function show(i,fly,tp){sel=i;")
r("""<button id="dx" aria-label="Fermer">×</button>`;d.hidden=false;$('dx').onclick=()=>show(-1);""","""${acts(o,tp)}<button id="dx" aria-label="Fermer">×</button>`;d.hidden=false;$('dx').onclick=()=>show(-1);""")
r("show(t?+t.dataset.i:-1)}};","const m=rel(e);show(t?+t.dataset.i:-1,false,[(m[0]-s.clientWidth/2)/V.k+V.x,(m[1]-s.clientHeight/2)/V.k+V.y])}};")
r("""$('flt').innerHTML=F.map""","""$('flt').innerHTML='<button class="z" id="gi" style="order:-1">Itinéraire</button>'+F.map""")
r("function chips(){for(const b of $('flt').children)b.set","function chips(){for(const b of $('flt').querySelectorAll('[data-k]'))b.set")
r("const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;","const b=e.target.closest('button');if(!b)return;if(b.id==='gi'){$('it').scrollIntoView({block:'start'});return}const k=b.dataset.k;")
r('<div id="zz">','<button id="cl" class="z" hidden style="position:absolute;left:12px;top:12px;background:#14202b;color:#fff;border:2px solid #fff">× Quitter l’itinéraire</button><div id="zz">')
JS=open('route.js').read()
r("const F=[['resto','Restaurants']",JS+"\nconst F=[['resto','Restaurants']")
r("let first=true;const start=d=>{if(d?.V){","let first=true;const start=d=>{if(d?.R){R.a=d.R.a;R.b=d.R.b;R.mx=d.R.mx;R.tk=d.R.tk;if(d.R.man){man=d.R.man;refer()}}form();calc();if(d?.V){")
r("({V,q:q.value,off:[...off]})","({V,q:q.value,off:[...off],R:{a:R.a,b:R.b,mx:R.mx,tk:R.tk,man}})")
r('<li><b>Couleurs connues par le plan seul','''<li><b>Itinéraires :</b> chaque raccord entre pistes a été saisi un par un, à partir du plan officiel et de ses flèches. Il a été recoupé avec les tracés réels d’OpenStreetMap et le relief de l’IGN, relevé tous les 10 m. Aucun trajet n’a été essayé sur place. Le balisage et les pisteurs priment toujours.</li>
<li><b>Raccord laissé de côté :</b> faute de certitude, le calcul ne prend pas Lapins depuis le bas des Aigles et Choucas. Il préfère un détour sûr.</li>
<li><b>Passages à pousser :</b> estimés d’après le relief sans neige. Le damage et la neige peuvent les changer.</li>
<li><b>Position GPS :</b> rapprochée du tracé réel le plus proche. Entre deux pistes voisines, vérifiez sur les balises. Sagnettes et deux petites liaisons n’ont pas de tracé réel : leur nom ne sort pas.</li>
<li><b>Couleurs connues par le plan seul''')
open('tpl.html','w').write(t)
import json
open('index.html','w').write(t.replace('/*GEO*/',json.dumps(json.load(open('geo.json')),ensure_ascii=False,separators=(',',':'))))
