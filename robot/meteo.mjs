// Prévisions Open-Meteo (CC BY 4.0) pour trois points du domaine -> site/meteo.json. En cas d'échec, la dernière prévision est conservée.
import {writeFileSync} from 'node:fs';
export const LIEUX = [{n: 'Sommets', a: 2550, la: 44.5902, lo: 6.6343}, {n: 'Vars les Claux', a: 1850, la: 44.5727, lo: 6.6785}, {n: 'Risoul 1850', a: 1850, la: 44.6204, lo: 6.6333}];
const V = ['temperature_2m', 'apparent_temperature', 'weather_code', 'wind_speed_10m', 'wind_gusts_10m', 'snowfall'];
const BORNES = [[-60, 45], [-80, 50], [0, 99], [0, 300], [0, 350], [0, 40]];
export const adresse = () => 'https://api.open-meteo.com/v1/forecast?' + new URLSearchParams({latitude: LIEUX.map(l => l.la).join(), longitude: LIEUX.map(l => l.lo).join(), elevation: LIEUX.map(l => l.a).join(), hourly: V.join(), forecast_hours: 48, timezone: 'Europe/Paris'});
export function range(j, lu = new Date().toISOString()) {
  if (!Array.isArray(j) || j.length !== LIEUX.length) throw new Error('réponse inattendue');
  return {v: 1, lu, p: LIEUX.map((l, i) => {
    const h = j[i].hourly, u = j[i].hourly_units;
    if (u.temperature_2m !== '°C' || u.wind_gusts_10m !== 'km/h' || u.snowfall !== 'cm' || Math.abs(j[i].elevation - l.a) > 1) throw new Error('unités ou altitude inattendues');
    const L = h.time.map((t, k) => [t, ...V.map((v, q) => { const x = h[v][k]; if (typeof x !== 'number' || !(x >= BORNES[q][0] && x <= BORNES[q][1])) throw new Error(`${l.n} ${t} ${v} : ${x}`); return q === 5 ? Math.round(x * 10) / 10 : Math.round(x) || 0; })]).filter(x => /^\d{4}-\d\d-\d\dT\d\d:00$/.test(x[0]));
    if (L.length < 24) throw new Error('trop peu d’heures');
    return {n: l.n, a: l.a, h: L};
  })};
}
async function main() {
  let d = null;
  for (let i = 0; i < 3 && !d; i++) try {
    const r = await fetch(adresse(), {signal: AbortSignal.timeout(15000)}); if (!r.ok) throw new Error('HTTP ' + r.status + ' ' + (await r.text()).slice(0, 150)); d = range(await r.json());
    console.log('météo lue :', d.p.map(p => `${p.n} ${p.h[0][0]} ${p.h[0][1]}° rafales ${p.h[0][5]} km/h`).join(' | '));
  } catch (x) { console.log('météo, essai', i + 1, String(x)); if (i < 2) await new Promise(f => setTimeout(f, 4000)); }
  const base = process.env.SITE;
  if (!d && base) try { const r = await fetch(base.replace(/\/?$/, '/') + 'meteo.json?' + Date.now(), {signal: AbortSignal.timeout(15000)}); if (r.ok) d = await r.json(); console.log('::warning::Météo indisponible, dernière prévision conservée.'); } catch {}
  if (d) writeFileSync('site/meteo.json', JSON.stringify(d)); else console.log('::warning::Aucune météo.');
}
if (process.argv[1]?.endsWith('meteo.mjs')) await main();
