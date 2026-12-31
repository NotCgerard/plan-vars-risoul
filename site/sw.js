// Garde l'application complète sur le téléphone. etat.json et meteo.json ne sont jamais pris ici : la page gère sa dernière copie.
const V='vr-974cc6e1a9',F=["./", "manifest.webmanifest", "icone-180.png", "icone-192.png", "icone-512.png", "polices/barlow-400.woff2", "polices/barlow-500.woff2", "polices/barlow-600.woff2", "polices/barlow-semi-condensed-500.woff2", "polices/barlow-semi-condensed-600.woff2", "polices/barlow-semi-condensed-700.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vr-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='maj')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\/(etat|meteo)\.json$/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
