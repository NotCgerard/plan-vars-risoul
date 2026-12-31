import {range, LIEUX} from './meteo.mjs';
// Bulletins factices, même structure que les vrais (icône de type, nom, horaires, remarque, icône d'état)
import {analyse, NOMS, partiel} from './lire.mjs';
import assert from 'node:assert/strict';
export const page = (lignes, maj = '29/12/2026 à 08:16') => `<html><script>var a='image/type/x'</script><div>Mise à jour le ${maj}</div>` + lignes.map(([n, st, t = 'A-B', h = '', c = '']) =>
  `<div class="l" title='${n}'><img src="https://bulletin.lumiplan.pro/image/type/${t}.svg"><div><div>${n.replace(/&/g, '&amp;')}</div>${h ? `<div>${h}</div>` : ''}</div>${c ? `<div>${c}</div>` : ''}<img src="image/damage/0.svg"><img src="https://bulletin.lumiplan.pro/image/etats/${st}.svg"></div>`).join('\n') + '<div><img src="image/type/A.svg"> Légende <img src="image/etats/O.svg"> Ouvert <img src="image/etats/F.svg"> Fermé</div></html>';
export const lignes = (s, d = {}) => Object.keys(NOMS[s]).map(n => { const [st = 'O', c = ''] = d[n] || []; const l = NOMS[s][n][0] === '↑'; return [n.toUpperCase(), st, l ? 'TSD' : 'A-B', l ? '09:00 16:30' : '', c]; });
{
  const l = lignes('Vars', {'ts fontbonne': ['F', 'ENNEIGEMENT FAIBLE'], mouree: ['H'], 'tk crevoux 1': ['F'], sibieres: ['F'], casse: ['HP'], vallon: ['P'], 'l eterlou': ['F']});
  l.find(x => x[0] === 'L ETERLOU')[0] = "L'ETERLOU"; l.unshift(['LIAISON VARS-RISOUL', 'P', 'LIAISON', '09:10 16:30']); l.push(['N1 CHEMIN DES CASSETTES', 'H', 'RAQ']);
  const a = analyse(page(l), 'Vars');
  assert.equal(a.maj, '2026-12-29T08:16'); assert.deepEqual(a.manquants, []); assert.equal(a.liaison, 'P');
  assert.deepEqual(a.e['Vars|↑Fontbonne'], ['F', 'enneigement faible', '09:00', '16:30', 'F']);
  assert.equal(a.e['Vars|↑Sibières'][0], 'O'); assert.equal(a.e['Vars|Sibières'][0], 'F');       // piste et remontée distinctes
  assert.equal(a.e['Vars|↑Crévoux 1 et 2'][0], 'O'); assert.equal(a.e['Vars|Mourrée'][0], 'F'); assert.equal(a.e['Vars|Casse'][0], 'F');
  assert.equal(a.e['Vars|Vallon'][0], 'P'); assert.equal(a.e['Vars|Éterlou'][0], 'F'); assert.equal(a.e['Vars|Chemin des Cassettes'][0], 'O');
}
{
  const a = analyse(page(lignes('Risoul', {'r12 melezet': ['P', "jusqu'au pylône 5"], 'plate de la nonne': ['P', 'partie haute réservée ESF/Club des sports'], 'cotes de berge': ['P', 'Partie basse'], 'r16 bergerie': ['XX']})), 'Risoul');
  assert.deepEqual(a.manquants, []); assert.equal(a.e['Risoul|↑R12 Mélézet'][0], 'F'); assert.equal(a.e['Risoul|Plate de la Nonne'][0], 'F');
  assert.deepEqual(a.e['Risoul|Côte Berge'].filter((_, i) => i === 0 || i === 4), ['F', 'P']); // partie basse seulement = évitée
  assert.equal(a.e['Risoul|↑R16 Bergerie'][0], 'F'); // état inconnu = fermé
}
for (const t of ['1ER MUR FERME DE B19 À B14', 'Partie haute fermée', 'mur fermé', 'Partie basse', "jusqu'au pylône 5", 'réservé ESF', 'fermeture à 15h, haut fermé', 'ouverture partielle']) assert.ok(partiel(t), t);
for (const t of ['', 'Fermeture à 15h30', 'ferme à 15h', 'neige dure', 'damée cette nuit', 'fermeture 16:00', 'partie basse non damée', 'damée en partie']) assert.ok(!partiel(t), t);
{ const a = analyse(page(lignes('Vars', {sagnes: ['O', '1ER MUR FERME DE B19 À B14'], vallon: ['O', 'neige dure']})), 'Vars');
  assert.deepEqual(a.e['Vars|Sagnes'], ['F', '1er mur ferme de b19 à b14', '', '', 'O']); assert.equal(a.e['Vars|Vallon'][0], 'O'); }
{ const h = page(lignes('Risoul')), k = (n, c) => t => t.replace(new RegExp(`(title='${n}'[\\s\\S]*?image/damage/)0`), '$1' + c), a = analyse(k('COQS', 4)(k('LAPINS', 1)(k('LAC', 7)(h))), 'Risoul');
  assert.equal(a.e['Risoul|Lapins'][5], '1'); assert.equal(a.e['Risoul|Coqs'][5], '4'); assert.equal(a.e['Risoul|Lac'].length, 5); assert.equal(a.e['Risoul|Hysope'].length, 5); }
assert.throws(() => analyse('<html>panne</html>', 'Vars'));
assert.ok(analyse(page(lignes('Vars').slice(0, 20)), 'Vars').manquants.length > 10);
{ const T = [...Array(48).keys()].map(k => `2026-12-${31 + Math.floor((8 + k) / 24) > 31 ? '31' : '31'}T${String((8 + k) % 24).padStart(2, '0')}:00`), un = (e, t = -6.3) => ({elevation: e, hourly_units: {temperature_2m: '°C', wind_gusts_10m: 'km/h', snowfall: 'cm'}, hourly: {time: T, temperature_2m: T.map(() => t), apparent_temperature: T.map(() => -0.2), weather_code: T.map(() => 77), wind_speed_10m: T.map(() => 25.3), wind_gusts_10m: T.map(() => 62.6), snowfall: T.map(() => .14)}});
  const j = LIEUX.map(l => un(l.a)), m = range(j, '2026-12-31T07:37:00Z'); assert.equal(m.p.length, 3); assert.deepEqual(m.p[0].h[0], ['2026-12-31T08:00', -6, 0, 77, 25, 63, .1]);
  assert.throws(() => range(j.slice(1))); assert.throws(() => range([un(2550, null), j[1], j[2]])); assert.throws(() => range([un(900), j[1], j[2]])); }
console.log('analyseur : tests réussis');
