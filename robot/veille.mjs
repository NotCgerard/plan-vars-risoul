// Veille : lance une lecture du bulletin toutes les 30 minutes, de 8h07 à 17h37 (heure de Paris), puis se relance elle-même.
// Raison : les tâches programmées de GitHub ne partent pas de façon fiable sur ce dépôt.
export const FIN = Date.UTC(2027, 4, 2); // arrêt automatique après la saison
const paris = d => { const p = Object.fromEntries(new Intl.DateTimeFormat('fr-FR', {timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'}).formatToParts(d).map(x => [x.type, x.value])); return +p.hour * 60 + +p.minute; };
// prochaine heure de lecture, strictement après d
export function prochain(d) {
  let t = new Date(Math.floor(d.getTime() / 60000) * 60000 + 60000);
  for (let i = 0; i < 1500; i++, t = new Date(t.getTime() + 60000)) { const m = paris(t); if (m >= 487 && m <= 1057 && (m % 60 === 7 || m % 60 === 37)) return t; }
  throw new Error('aucune heure trouvée');
}
const dodo = ms => new Promise(r => setTimeout(r, Math.max(0, ms)));
async function lance(fichier) {
  for (let i = 1; i <= 6; i++) {
    try {
      const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/workflows/${fichier}/dispatches`, {method: 'POST', headers: {authorization: `Bearer ${process.env.JETON}`, accept: 'application/vnd.github+json', 'x-github-api-version': '2022-11-28'}, body: JSON.stringify({ref: 'main'}), signal: AbortSignal.timeout(20000)});
      if (r.ok) { console.log(new Date().toISOString(), 'lancé', fichier); return true; }
      throw new Error('HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
    } catch (x) { console.log(new Date().toISOString(), fichier, 'essai', i, String(x)); await dodo(i * 15000); }
  }
  return false;
}
async function main() {
  if (Date.now() > FIN) { console.log('Saison terminée : la veille s’arrête.'); return; }
  const min = Math.min(320, Math.max(2, +process.env.MINUTES || 320)), fin = Date.now() + min * 60000; let rate = 0;
  console.log('Veille de', min, 'minutes');
  for (;;) {
    const p = prochain(new Date()); if (p.getTime() > fin) break;
    console.log('prochaine lecture', p.toISOString()); await dodo(p.getTime() - Date.now());
    if (!await lance('site.yml')) rate++;
  }
  await dodo(fin - Date.now());
  if (!await lance('veille.yml')) throw new Error('la veille n’a pas pu se relancer');
  if (rate) throw new Error(rate + ' lecture(s) non lancée(s)');
}
if (process.argv[1]?.endsWith('veille.mjs')) await main();
