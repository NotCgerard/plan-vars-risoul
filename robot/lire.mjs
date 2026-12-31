// Lit les bulletins de Vars et de Risoul et écrit site/etat.json
// Règle de sûreté : si une lecture est incomplète, on garde l'état précédent de la station, avec son heure.
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
const URLS = s => `https://bulletin.lumiplan.pro/bulletin.php?station=${s}&region=alpes&pays=france&lang=fr`;
const nz = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim();
const dec = t => t.replace(/&#0*39;|&apos;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/&nbsp;/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&([a-z])(acute|grave|circ|cedil|uml);/gi, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// nom du bulletin -> nom du plan (↑ = remontée)
export const NOMS = {
  Vars: Object.fromEntries(Object.entries({
    'ADROIT':'Adroit','CHEMIN DES ECUREUILS':'Chemin des Écureuils','CHEMIN DES ITALIENS':'Chemin des Italiens','GENTIANES':'Gentianes','SERRE BANET':'Serre Banet','BOUISSET':'Bouisset','CABRIS':'Cabris','CARIBOU':'Caribou','CEMBROS':'Cembros',
    'CHEMIN DES CASSETTES':'Chemin des Cassettes','CLAPIER':'Clapier','COMBE':'Combe','CORNICHE SUPERIEURE':'Corniche supérieure','CREVOUX':'Crévoux','EDELWEISS':'Edelweiss','ESCONDUS':'Escondus','GRAND VALLON':'Grand Vallon','HERMINE':'Hermines',
    'HEUREUX':'Heureux','JAS DU BOEUF':'Jas du Bœuf',"L'ETERLOU":'Éterlou','LA FAISANDIERE':'La Faisandière','MARMOTTES':'Marmotte','MELEZES':'Mélèzes','MOUREE':'Mourrée','PETIT UBAC':'Petit Ubac','PLANS':'Plans','SAGNES':'Sagnes',
    'SERRE MEYRAND':'Serre Meyrand','VALLON':'Vallon','ALPET':'Alpet','BARRES':'Barres','BERARDIE':'Bérardie','BLANCHONS':'Blanchons','CABRETTES':'Cabrettes','CHASTARDON':'Chastardon','COL SANS NOM':'Col Sans Nom','CORNICHE INFERIEURE':'Corniche inférieure',
    'CRETES':'Crêtes','LIEVRE':'Lièvre','OLYMPIQUE INF':'Olympique inférieure','OLYMPIQUE SUP':'Olympique supérieure','RESINIERE':'Résinière','SIBIERES':'Sibières','TETRAS':'Tétras','ZAKOPANE':'Zakopane','CASSE':'Casse','CONI':'Coni','EVASION':'Évasion',
    'GRAND UBAC':'Grand Ubac','LES ECUREUILS':'Les Écureuils','MUR DU VALLON':'Mur du Vallon',
    'TMX CHABRIERES':'↑Télémix de Chabrières','TSD BOIS NOIR':'↑Bois Noir','TSD ESCONDUS':'↑Escondus','TSD MAYT':'↑Mayt','TSD PEYROL':'↑Peyrol','TSD SAINTE MARIE':'↑Sainte-Marie','TSD SIBIERES':'↑Sibières','TSD VARS SPEED MASTER':'↑Vars Speed Master',
    'TS FONTBONNE':'↑Fontbonne','TS PEYNIER (accès Peynier)':'↑Peynier','TS PLANS (accès les Claux)':'↑Plans','TK CREVOUX 1':'↑Crévoux 1 et 2','TK CREVOUX 2':'↑Crévoux 1 et 2','TK ECRINS':'↑Écrins','TK EYSSINA':'↑Eyssina'}).map(([a, b]) => [nz(a), b])),
  Risoul: Object.fromEntries(Object.entries({
    'Chardons':'Chardons','Hysope':'Hysope','Lapins':'Lapins','Pelinche':'Pélinche','Vallon vert':'Vallon Vert','Clos des Alpes':'Clos des Alpes','Combe de la Mayt':'Combe de la Mayt','Cote belle':'Côte Belle','Cotes de berge':'Côte Berge',
    'Florins Superieur':'Florins supérieurs','Marmottes':'Marmottes','Plane':'Plane','Pre du bois':'Pré du Bois','Aigles':'Aigles','Choucas':'Choucas','Coqs':'Coqs','Lac':'Lac','Epervier':'Épervier','Gentiane':'Gentiane','Edelweiss':'Edelweiss',
    'Ecureuil':'Écureuil','Faucon':'Faucons','Florins':'Florins','Goupil':'Goupil','La Grande Bleue':'La Grande Bleue','Lievre':'Lièvre','Pra Rond':'Pra Rond','Route à Carlos':'Route à Carlos','Route des Florins':'Route des Florins','Saluces':'Saluces',
    'Serpent':'Serpent','Bergerie':'Bergerie','Cimbros':'Cimbros','Clos Chardon':'Clos Chardon','Pinatiaux':'Pinatiaux','Plate de la Nonne':'Plate de la Nonne','Sources':'Sources','Vautours':'Vautours',
    'R1 Télépulsé':'↑R1 Télépulsé','R2 Clos du Vallon':'↑R2 Clos du Vallon','R3 Homme de Pierre':'↑R3 Homme de Pierre','R4 Mélézet':'↑R4 Mélézet','R5 Plate':'↑R5 Plate de la Nonne','R6 Peyrefolle':'↑R6 Peyrefolle','R7 Razis':'↑R7 Razis','R8 Pré du Bois':'↑R8 Pré du Bois',
    'R9 Clos Chardon':'↑R9 Clos Chardon','R12 Mélézet':'↑R12 Mélézet','R13 Orée du Bois':'↑R13 Orée du Bois','R14 Pelinche':'↑R14 Pélinche','R15 Combals':'↑R15 Combals','R16 Bergerie':'↑R16 Bergerie'}).map(([a, b]) => [nz(a), b]))};

// remarque annonçant qu'une partie seulement est utilisable ; une simple heure de fermeture ne compte pas
export const partiel = com => { const t = com.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), u = t.replace(/\bferm(e|ent|eture|era|eront)?\b\s*(a|:|des|vers|exceptionnellement a|anticipee a)?\s*\d{1,2}\s*(h|:)\s*(\d\d)?/g, ' '); return /pylone|reserv|ferm|interdit/.test(u) || /partie|partiel/.test(u) && !/\b(dame|damage|bosse)/.test(u); };

export function analyse(html, station) {
  html = html.replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, '');
  const m = dec(html.replace(/<[^>]+>/g, ' ')).match(/Mise\s+à\s+jour\s+le\s+(\d\d)\/(\d\d)\/(\d{4})\s+à\s+(\d\d):(\d\d)/i) || dec(html.replace(/<[^>]+>/g, ' ')).normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/Mise\s+a\s+jour\s+le\s+(\d\d)\/(\d\d)\/(\d{4})\s+a\s+(\d\d):(\d\d)/i);
  if (!m) throw new Error('heure de mise à jour introuvable');
  const e = {}, vus = new Set(), inconnus = []; let liaison = null; const C = NOMS[station];
  // chaque ligne commence par l'icône de type et contient une icône image/etats/X.svg
  for (const bloc of html.split(/(?=<img\b[^>]*image\/type\/)/i).slice(1)) {
    const st = bloc.match(/image\/etats\/([A-Za-z0-9_-]+)\.svg/i)?.[1].toUpperCase(); if (!st) continue;
    // le texte utile précède l'icône d'état
    const avant = bloc.slice(0, bloc.search(/image\/etats\//i)).replace(/<[^>]*$/, '');
    const tx = dec(avant.replace(/<[^>]+>/g, '\n')).split('\n').map(t => t.trim().replace(/\s+/g, ' ')).filter(Boolean);
    const nom = tx.find(t => !/^\d\d:\d\d/.test(t)); if (!nom) continue;
    const h = tx.join(' ').match(/(\d\d:\d\d)\s*-?\s*(\d\d:\d\d)/), com = tx.filter(t => t !== nom && !/^\d\d:\d\d|^-$/.test(t)).join(' ');
    const n = nz(nom);
    if (n === 'liaison vars risoul' || n === 'risoul vars') { liaison = st; continue; }
    const cle = C[n]; if (!cle) { inconnus.push(nom); continue; }
    const etat = st === 'O' || st === 'P' ? st : 'F', part = partiel(com);
    const v = [part ? 'F' : etat, com.toLowerCase(), h?.[1] || '', h?.[2] || '', st];
    // damage : 1 = damée, 4 = damée en partie ; 0 = rien d'indiqué
    const dm = bloc.match(/image\/damage\/([A-Za-z0-9_-]+)\.svg/i)?.[1]; if (cle[0] !== '↑' && dm && dm !== '0') { if (dm === '1' || dm === '4') v.push(dm); else console.log('code de damage inconnu :', station, nom, dm); }
    const k = station + '|' + cle;
    // deux téléskis de Crévoux : un seul ouvert suffit
    if (!e[k] || (n.startsWith('tk crevoux') && 'FPO'.indexOf(v[0]) > 'FPO'.indexOf(e[k][0]))) e[k] = v;
    vus.add(n);
  }
  const attendus = Object.keys(C), manquants = attendus.filter(n => !vus.has(n));
  return {maj: `${m[3]}-${m[2]}-${m[1]}T${m[4]}:${m[5]}`, e, liaison, inconnus, manquants, attendus: attendus.length};
}
async function lire(station) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(URLS(station.toLowerCase()), {headers: {'user-agent': 'plan-ski-personnel (lecture toutes les 30 min)'}, signal: AbortSignal.timeout(25000)});
      if (!r.ok) throw new Error('HTTP ' + r.status);
      console.log(station, 'HTTP', r.status, '| lecture directe par une page autorisée :', r.headers.get('access-control-allow-origin') || 'non');
      return await r.text();
    } catch (x) { console.log(station, 'essai', i + 1, String(x)); if (i === 2) throw x; await new Promise(f => setTimeout(f, 5000)); }
  }
}
async function main() {
  let prec = null; const base = process.env.SITE;
  if (base) try { const r = await fetch(base.replace(/\/?$/, '/') + 'etat.json?' + Date.now(), {signal: AbortSignal.timeout(15000)}); if (r.ok) prec = await r.json(); } catch {}
  if (!prec && existsSync('site/etat.json')) prec = JSON.parse(readFileSync('site/etat.json', 'utf8'));
  const out = {v: 1, lu: new Date().toISOString(), st: {}, e: {}, li: {}}; let rate = 0;
  for (const s of ['Vars', 'Risoul']) {
    try {
      const a = analyse(await lire(s), s);
      console.log(s, 'bulletin', a.maj, '| reconnus', a.attendus - a.manquants.length + '/' + a.attendus, '| manquants :', a.manquants.join(', ') || 'aucun', '| hors plan :', a.inconnus.length);
      if (a.manquants.length > a.attendus * .1) throw new Error('trop de noms manquants, lecture refusée');
      Object.assign(out.e, a.e); out.li[s] = a.liaison; out.st[s] = {maj: a.maj, ok: true};
      console.log('  damées :', Object.values(a.e).filter(v => v[5] === '1').length, '| en partie :', Object.values(a.e).filter(v => v[5] === '4').length);
      console.log('  fermés :', Object.keys(a.e).filter(k => a.e[k][0] === 'F').map(k => k.split('|')[1]).join(', '));
    } catch (x) {
      rate++; console.log(`::warning::${s} : ${x.message}`);
      if (prec?.st?.[s]) { out.st[s] = {...prec.st[s], ok: false}; out.li[s] = prec.li?.[s] ?? null; for (const k in prec.e) if (k.startsWith(s + '|')) out.e[k] = prec.e[k]; }
    }
  }
  writeFileSync('site/etat.json', JSON.stringify(out));
  if (rate === 2) console.log('::warning::Aucun bulletin lu, état précédent conservé.');
}
if (process.argv[1]?.endsWith('lire.mjs')) await main();
