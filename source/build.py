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
t,n=re.subn(r'<p>Liste de départ : bulletins des deux stations.*?Pour ajouter une fermeture',lambda m:'<p>Liste tirée des bulletins de <a href="https://bulletin.lumiplan.pro/displayAllNoMarge.php?pays=france&region=alpes&station=vars&pdf=true">Vars</a> et de <a href="https://bulletin.lumiplan.pro/displayAllNoMarge.php?pays=france&region=alpes&station=risoul&pdf=true">Risoul</a>. Vos propres signalements restent prioritaires jusqu’à ce soir. Pour ajouter une fermeture',t);assert n==1
r('Horaires relevés dans les bulletins des stations le 28 décembre 2026. Ils changent','<span id="hr">Horaires relevés dans les bulletins des stations le 28 décembre 2026.</span> Ils changent')
t,n=re.subn(r'<li><b>Au 28 décembre 2026 :</b>.*?</li>\n','',t);assert n==1
r("$('lt').innerHTML=['Vars'","const tabl=()=>$('lt').innerHTML=['Vars'"); r("</tbody></table>`).join('');","</tbody></table>`).join('');tabl();")
# état avant la construction des fiches : G et B doivent exister
r("const N=[];","const N=[];const txl=l=>N.find(o=>o.li===G.l.indexOf(l));",1)
r("let first=true;const start=",open('bulletin.js').read()+"\nlet first=true;const start=")
# chapitres dépliables
def pli(m):
    ti=m[2]; k=re.sub(r'\W+','-',ti.lower()).strip('-')
    return f'{m[1]}<details class="ch" data-ch="{k}"{" open" if ti=="Itinéraire" else ""}><summary><h2>{ti}</h2></summary>{m[3]}</details></section>'
t,n=re.subn(r'(<section class="w"[^>]*>)<h2>([^<]*)</h2>(.*?)</section>',pli,t,flags=re.S);assert n==6,n
r('<div id="ret"><div class="w"><div><h2>Ne ratez pas la liaison</h2>','<div id="ret"><details class="ch" data-ch="liaison" open><summary class="s"><h2>Ne ratez pas la liaison</h2></summary><div class="w"><div>')
i=t.index('<h3>Rentrer à Risoul</h3>');j=t.index('</div></div></div>',i);t=t[:j]+'</div></div></details></div>'+t[j+18:]
t=t.replace('</head>','</head>',1)
r('#et small{','.ch>summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:48px}.ch>summary::-webkit-details-marker{display:none}.ch>summary h2{margin:0}.ch>summary::after{content:"";flex:none;width:11px;height:11px;margin-right:6px;border:solid currentColor;border-width:0 3px 3px 0;transform:rotate(45deg) translate(-3px,-3px)}.ch[open]>summary::after{transform:rotate(-135deg) translate(-3px,-3px)}section.w:has(>.ch){padding-block:6px!important;border-top:1px solid var(--line)}section.w>.ch[open]{padding-bottom:18px}#ret .s{max-width:1240px;margin:0 auto;padding:10px 16px;box-sizing:border-box}#ret .w{padding-top:0!important}#et small{')
import datetime,zoneinfo
VN=open('/home/claude/pages/VERSION').read().strip();VD=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Paris')).strftime('%d/%m/%Y à %Hh%M')
r('<script>\n{\n',f'<p class="w" id="ver" style="padding-bottom:24px;color:var(--mut)">Version {VN}, du {VD}</p>\n<script>\n{{\n')
open(O+'index.html','w').write(t)
for n in('barlow','barlow-semi-condensed'):
    for w in((400,500,600) if n=='barlow' else(500,600,700)): shutil.copy(f'/tmp/f/{n}/package/files/{n}-latin-{w}-normal.woff2',O+f'polices/{n}-{w}.woff2')
json.dump(dict(name='Plan Vars Risoul 2026-2027',short_name='Vars Risoul',lang='fr',start_url='./',scope='./',display='standalone',background_color='#ffffff',theme_color='#ffffff',icons=[dict(src=f'icone-{s}.png',sizes=f'{s}x{s}',type='image/png') for s in(192,512)]),open(O+'manifest.webmanifest','w'),ensure_ascii=False)
F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png']+sorted('polices/'+os.path.basename(f) for f in glob.glob(O+'polices/*.woff2'))
h=hashlib.sha256();[h.update(open(O+(f if f!='./' else 'index.html'),'rb').read()) for f in F]
open(O+'sw.js','w').write('''// Garde l'application complète sur le téléphone. etat.json n'est jamais pris ici : la page gère sa dernière copie.
const V='vr-%s',F=%s;
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vr-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='maj')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/etat.json'))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
'''%(h.hexdigest()[:10],json.dumps(F)))
open(O+'.nojekyll','w').close()
