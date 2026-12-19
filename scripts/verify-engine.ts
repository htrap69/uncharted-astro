import { computeChart, computeVimshottari, findCurrentDasha, progressedBnn, atmakaraka, computeVarga, bnnTrineGroups } from '../src/astro/engine';
import { DEMO_BIRTH } from '../src/astro/demoChart';
import { SIGNS, NAKSHATRAS } from '../src/astro/constants';

const c = computeChart(DEMO_BIRTH);
console.log('Asc:', SIGNS[c.ascendant.sign], c.ascendant.deg + '°' + c.ascendant.min + "'");
console.log('Moon:', SIGNS[c.planets.Moon.sign], c.planets.Moon.deg, 'Nak:', NAKSHATRAS[c.planets.Moon.nakshatra], 'pada', c.planets.Moon.pada);
Object.entries(c.planets).forEach(([k, v]) => console.log(' ', k, SIGNS[v.sign], v.deg + '°' + v.min, v.retrograde ? 'R' : ''));
const v = computeVimshottari(c);
console.log('MD count:', v.mahadashas.length, 'first:', v.mahadashas[0].lord, v.mahadashas[0].start.toISOString().slice(0, 10), '-> last:', v.mahadashas[8].lord, v.mahadashas[8].end.toISOString().slice(0, 10));
const now = findCurrentDasha(v.mahadashas, new Date());
console.log('Current:', now?.md.lord, '/', now?.ad.lord, now?.ad.start.toISOString().slice(0, 10), '->', now?.ad.end.toISOString().slice(0, 10));
const pb = progressedBnn(c, 35);
console.log('Age 35 prog Ju:', SIGNS[pb.jupiter.sign], 'Sa:', SIGNS[pb.saturn.sign], 'Ju contacts:', pb.jupiterAspecting.join(','));
console.log('AK:', atmakaraka(c));
console.log('D9 asc:', SIGNS[computeVarga(c, 'D9').ascendant.sign], 'D10 asc:', SIGNS[computeVarga(c, 'D10').ascendant.sign], 'D60 asc:', SIGNS[computeVarga(c, 'D60').ascendant.sign]);
console.log('Trines:', bnnTrineGroups(c).map((g) => g.element + ': ' + g.planets.map((p) => p.planet).join(',')).join(' | '));
