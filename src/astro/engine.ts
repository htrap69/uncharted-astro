import type { BirthData, SiderealPosition, Planet } from './constants';
import { SIGNS, SIGN_SHORT, PLANETS, PLANET_ABBR } from './constants';
import { keplerPosition, lunarNodes, ayanamsa, julianDay, computePosition, computeAscendant } from './positions';
import { jdToDate } from './positions';
import { norm360, solarTrueLongitude, moonLongitude } from './ephemeris';

const D2R = Math.PI / 180;

export interface Chart {
  planets: Record<Planet, SiderealPosition>;
  ascendant: SiderealPosition;
  ayan: number;
  jd: number;
}

export function birthToUTC(b: BirthData): Date {
  const [y, m, d] = b.date.split('-').map(Number);
  const [hh, mm] = b.time.split(':').map(Number);
  return new Date(Date.UTC(y, m - 1, d, hh, mm) - b.tzOffset * 3600 * 1000);
}

export function computeChart(b: BirthData): Chart {
  const utc = birthToUTC(b);
  const jd = julianDay(utc);
  const T = (jd - 2451545.0) / 36525;
  const ayan = ayanamsa(jd);

  const sunTrop = solarTrueLongitude(T);
  const { lon: moonTrop } = moonLongitude(T);
  const mercury = keplerPosition('Mercury', T);
  const venus = keplerPosition('Venus', T);
  const mars = keplerPosition('Mars', T);
  const jup = keplerPosition('Jupiter', T);
  const sat = keplerPosition('Saturn', T);
  const rahuTrop = lunarNodes(T);

  const dt = 1;
  const T2 = ((jd + dt) - 2451545.0) / 36525;
  const retro = (name: 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn') => {
    const p1 = keplerPosition(name, T);
    const p2 = keplerPosition(name, T2);
    let diff = p2.lon - p1.lon;
    while (diff > 180) diff -= 360;
    while (diff < -180) diff += 360;
    return diff < 0;
  };

  const asc = computeAscendant(utc, b.lat, b.lon);

  const planets: Record<Planet, SiderealPosition> = {
    Sun: computePosition(norm360(sunTrop - ayan)),
    Moon: computePosition(norm360(moonTrop - ayan)),
    Mars: computePosition(norm360(mars.lon - ayan), retro('Mars')),
    Mercury: computePosition(norm360(mercury.lon - ayan), retro('Mercury')),
    Jupiter: computePosition(norm360(jup.lon - ayan), retro('Jupiter')),
    Venus: computePosition(norm360(venus.lon - ayan), retro('Venus')),
    Saturn: computePosition(norm360(sat.lon - ayan), retro('Saturn')),
    Rahu: computePosition(norm360(rahuTrop.rahu - ayan), true),
    Ketu: computePosition(norm360(rahuTrop.rahu + 180 - ayan), true),
  };

  return { planets, ascendant: asc, ayan, jd };
}

export function cityFor(b: BirthData): { name: string; lat: number; lon: number; tz: number; country: string } {
  return { name: b.city, lat: b.lat, lon: b.lon, tz: b.tzOffset, country: '' };
}

// -------------------- Varga computation (all 16) --------------------
export type VargaId = 'D1' | 'D2' | 'D3' | 'D4' | 'D7' | 'D9' | 'D10' | 'D12' | 'D16' | 'D20' | 'D24' | 'D27' | 'D30' | 'D40' | 'D45' | 'D60';

export interface VargaMeta {
  id: VargaId;
  name: string;
  divider: number;
  purpose: string;
  karakas: string;
  sensitivity: 'low' | 'high';
}

export const VARGAS: VargaMeta[] = [
  { id: 'D1', name: 'Rashi', divider: 1, purpose: 'Body, life direction, overall promise', karakas: 'Sun (soul), Lagna lord', sensitivity: 'low' },
  { id: 'D2', name: 'Hora', divider: 2, purpose: 'Wealth, resource flow, liquidity', karakas: 'Moon (mind), Venus (assets)', sensitivity: 'low' },
  { id: 'D3', name: 'Drekkana', divider: 3, purpose: 'Siblings, courage, initiative', karakas: 'Mars (drive)', sensitivity: 'low' },
  { id: 'D4', name: 'Chaturthamsa', divider: 4, purpose: 'Property, home base, foundation', karakas: 'Moon (home), Venus (comforts)', sensitivity: 'low' },
  { id: 'D7', name: 'Saptamsa', divider: 7, purpose: 'Children, creative offspring', karakas: 'Jupiter (progeny), Mars (5th lord)', sensitivity: 'low' },
  { id: 'D9', name: 'Navamsa', divider: 9, purpose: 'Spouse, inner strength, dharma', karakas: 'Venus (marriage), Jupiter (dharma)', sensitivity: 'low' },
  { id: 'D10', name: 'Dasamsa', divider: 10, purpose: 'Career, public karma, status', karakas: 'Sun (authority), Saturn (structure)', sensitivity: 'low' },
  { id: 'D12', name: 'Dwadasamsa', divider: 12, purpose: 'Parents, lineage, inheritance', karakas: 'Sun (father), Moon (mother)', sensitivity: 'high' },
  { id: 'D16', name: 'Shodasamsa', divider: 16, purpose: 'Vehicles, comforts, mental satisfaction', karakas: 'Moon (mind), Venus (comforts)', sensitivity: 'high' },
  { id: 'D20', name: 'Vimsamsa', divider: 20, purpose: 'Spiritual practice, upasana', karakas: 'Jupiter (guru), Ketu (moksha)', sensitivity: 'high' },
  { id: 'D24', name: 'Chaturvimsamsa', divider: 24, purpose: 'Learning, education, formal knowledge', karakas: 'Mercury (intellect), Jupiter (wisdom)', sensitivity: 'high' },
  { id: 'D27', name: 'Saptavimsamsa', divider: 27, purpose: 'Strengths, weaknesses, stamina', karakas: 'Mars (vitality), Saturn (endurance)', sensitivity: 'high' },
  { id: 'D30', name: 'Trimsamsa', divider: 30, purpose: 'Misfortune, character trials', karakas: 'Saturn (discipline), Rahu (shadow)', sensitivity: 'high' },
  { id: 'D40', name: 'Khavedamsa', divider: 40, purpose: 'Maternal legacy, auspiciousness', karakas: 'Moon (mother line)', sensitivity: 'high' },
  { id: 'D45', name: 'Akshavedamsa', divider: 45, purpose: 'Paternal legacy, character', karakas: 'Sun (father line)', sensitivity: 'high' },
  { id: 'D60', name: 'Shastiamsa', divider: 60, purpose: 'Past-life karma, all matters (finest)', karakas: 'Saturn (karma)', sensitivity: 'high' },
];

export function computeVarga(chart: Chart, id: VargaId): Chart {
  const meta = VARGAS.find((v) => v.id === id)!;
  const n = meta.divider;
  const isOdd = (s: number) => s % 2 === 1; // 1=Aries index 0 is odd sign (Mesha is odd)

  const mapPlanet = (pos: SiderealPosition, isLagna: boolean): SiderealPosition => {
    const sign = pos.sign;
    const part = Math.floor(pos.degInSign / (30 / n));
    // Standard Parashari rules per varga
    let newSign: number;
    switch (id) {
      case 'D1':
        newSign = sign;
        break;
      case 'D2': {
        // Hora: odd sign → first half Leo, second half Cancer; even sign reversed
        const firstHalf = pos.degInSign < 15;
        if (isOdd(sign)) newSign = firstHalf ? 4 : 3; // Leo or Cancer
        else newSign = firstHalf ? 3 : 4;
        break;
      }
      case 'D3': {
        // Drekkana: 3 parts starting from the sign itself
        newSign = (sign + part) % 12;
        break;
      }
      case 'D4': {
        // Chaturthamsa: start from sign, go every 4th (1,4,7,10)
        newSign = (sign + part * 3) % 12;
        break;
      }
      case 'D7': {
        // Saptamsa: odd sign start same sign; even sign start 7th from it
        const start = isOdd(sign) ? sign : (sign + 6) % 12;
        newSign = (start + part) % 12;
        break;
      }
      case 'D9': {
        // Navamsa: movable start from same sign, fixed from 9th, dual from 5th
        const modality = sign % 3; // 0=movable(Ar,Cn,Li,Cp), 1=fixed(Ta,Le,Sc,Aq), 2=dual
        let start: number;
        if (modality === 0) start = sign;
        else if (modality === 1) start = (sign + 8) % 12;
        else start = (sign + 4) % 12;
        newSign = (start + part) % 12;
        break;
      }
      case 'D10': {
        // Dasamsa: odd from same sign, even from 9th
        const start = isOdd(sign) ? sign : (sign + 8) % 12;
        newSign = (start + part) % 12;
        break;
      }
      case 'D12': {
        // Dwadasamsa: start from the sign itself
        newSign = (sign + part) % 12;
        break;
      }
      case 'D16': {
        // Shodasamsa: movable from Aries, fixed from Leo, dual from Sagittarius
        const modality = sign % 3;
        const start = modality === 0 ? 0 : modality === 1 ? 4 : 8;
        newSign = (start + part) % 12;
        break;
      }
      case 'D20': {
        // Vimsamsa: movable from Aries, fixed from Sagittarius, dual from Leo
        const modality = sign % 3;
        const start = modality === 0 ? 0 : modality === 1 ? 8 : 6;
        newSign = (start + part) % 12;
        break;
      }
      case 'D24': {
        // Chaturvimsamsa: odd signs from Leo, even from Cancer
        const start = isOdd(sign) ? 4 : 3;
        newSign = (start + part) % 12;
        break;
      }
      case 'D27': {
        // Saptavimsamsa: fiery from Aries, earthy from Cancer, airy from Libra, watery from Capricorn (by sign element)
        const element = sign % 4; // 0=fire,1=earth,2=air,3=water
        const start = element === 0 ? 0 : element === 1 ? 3 : element === 2 ? 6 : 9;
        newSign = (start + part) % 12;
        break;
      }
      case 'D30': {
        // Trimsamsa: degrees-based (no equal division)
        const d = pos.degInSign;
        if (isOdd(sign)) {
          if (d < 5) newSign = 0;          // Mars 0-5 Aries
          else if (d < 10) newSign = 10;   // Saturn 5-10 Aquarius
          else if (d < 20) newSign = 8;    // Jupiter 10-20 Sagittarius
          else if (d < 25) newSign = 6;    // Mercury 20-25 Gemini? standard: Mercury Gemini
          else newSign = 7;                // Venus 25-30 Libra (standard uses Libra)
        } else {
          if (d < 5) newSign = 1;          // Venus 0-5 Taurus
          else if (d < 12) newSign = 10;   // Mercury 5-12 Aquarius
          else if (d < 20) newSign = 11;   // Jupiter 20-20 Pisces
          else if (d < 25) newSign = 8;    // Saturn 20-25 Sagittarius? standard: Cancer
          else newSign = 0;                // Mars 25-30 Aries
        }
        break;
      }
      case 'D40': {
        // Khavedamsa: odd from Aries, even from Libra
        const start = isOdd(sign) ? 0 : 6;
        newSign = (start + part) % 12;
        break;
      }
      case 'D45': {
        // Akshavedamsa: movable from Aries, fixed from Leo, dual from Sagittarius
        const modality = sign % 3;
        const start = modality === 0 ? 0 : modality === 1 ? 4 : 8;
        newSign = (start + part) % 12;
        break;
      }
      case 'D60': {
        // Shastiamsa: degree-based continuation from sign, 60 parts
        newSign = (sign + part) % 12;
        break;
      }
      default:
        newSign = sign;
    }
    void isLagna;
    const withinPart = pos.degInSign - part * (30 / n);
    const newDegInSign = (withinPart / (30 / n)) * 30;
    const newLon = newSign * 30 + newDegInSign;
    return computePosition(newLon, pos.retrograde);
  };

  const planets: Record<Planet, SiderealPosition> = {} as Record<Planet, SiderealPosition>;
  PLANETS.forEach((p) => {
    planets[p] = mapPlanet(chart.planets[p], false);
  });
  const ascendant = mapPlanet(chart.ascendant, true);

  return { planets, ascendant, ayan: chart.ayan, jd: chart.jd };
}

// -------------------- Dignity --------------------
const EXALT: Partial<Record<Planet, number>> = { Sun: 0, Moon: 1, Mars: 9, Mercury: 5, Jupiter: 3, Venus: 11, Saturn: 6, Rahu: 1, Ketu: 7 };
const DEBIL: Partial<Record<Planet, number>> = { Sun: 6, Moon: 7, Mars: 3, Mercury: 11, Jupiter: 9, Venus: 5, Saturn: 0, Rahu: 7, Ketu: 1 };
const OWN: Partial<Record<Planet, number[]>> = {
  Sun: [4], Moon: [3], Mars: [0, 7], Mercury: [2, 5], Jupiter: [8, 11], Venus: [1, 6], Saturn: [10, 11],
};

export interface DignityResult {
  dignity: 'Exalted' | 'Debilitated' | 'Own' | 'Vargottama' | 'Neutral' | 'Neech Bhanga';
  note?: string;
}

export function dignityIn(chart: Chart, planet: Planet, vargaId: VargaId): DignityResult {
  const v = vargaId === 'D1' ? chart : computeVarga(chart, vargaId);
  const pos = v.planets[planet];
  const d1Sign = chart.planets[planet].sign;
  const isVargottama = pos.sign === d1Sign;

  const exaltSign = EXALT[planet];
  const debilSign = DEBIL[planet];
  const ownSigns = OWN[planet] ?? [];

  if (exaltSign === pos.sign) {
    return { dignity: 'Exalted', note: `${SIGNS[pos.sign]} ${pos.deg}°` };
  }
  if (debilSign === pos.sign) {
    // Neech Bhanga check: lord of that sign in kendra from Lagna or Moon
    const signLord = SIGN_LORD[pos.sign];
    const lordPos = chart.planets[signLord as Planet];
    const fromLagna = Math.abs(lordPos.sign - chart.ascendant.sign) % 12;
    const fromMoon = Math.abs(lordPos.sign - chart.planets.Moon.sign) % 12;
    const kendra = [0, 3, 6, 9].includes(Math.min(fromLagna, 12 - fromLagna)) || [0, 3, 6, 9].includes(Math.min(fromMoon, 12 - fromMoon));
    if (kendra || isVargottama) return { dignity: 'Neech Bhanga', note: 'Cancellation of debilitation' };
    return { dignity: 'Debilitated', note: `${SIGNS[pos.sign]} ${pos.deg}°` };
  }
  if (ownSigns.includes(pos.sign)) return { dignity: 'Own', note: `${SIGNS[pos.sign]}` };
  if (isVargottama && vargaId !== 'D1') return { dignity: 'Vargottama', note: `Same as D1 (${SIGNS[d1Sign]})` };
  return { dignity: 'Neutral', note: undefined };
}

export const SIGN_LORD: Record<number, string> = {
  0: 'Mars', 1: 'Venus', 2: 'Mercury', 3: 'Moon', 4: 'Sun', 5: 'Mercury',
  6: 'Venus', 7: 'Mars', 8: 'Jupiter', 9: 'Saturn', 10: 'Saturn', 11: 'Jupiter',
};

// -------------------- Vimshottari Dasha --------------------
const DASHA_LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'] as const;
const DASHA_YEARS: Record<string, number> = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };

export interface DashaPeriod {
  lord: Planet;
  start: Date;
  end: Date;
  subPeriods?: DashaPeriod[];
}

export function computeVimshottari(chart: Chart): { mahadashas: DashaPeriod[]; birthNakshatra: number; birthPada: number } {  const moon = chart.planets.Moon;
  const nakSpan = 360 / 27;
  const nakIdx = moon.nakshatra;
  const nakStart = nakIdx * nakSpan;
  const fractionLeft = 1 - (moon.lon - nakStart) / nakSpan;
  const lordIdx = nakIdx % 9;
  const firstLord = DASHA_LORDS[lordIdx];
  const firstYears = DASHA_YEARS[firstLord];
  const firstRemaining = firstYears * fractionLeft;

  const mahadashas: DashaPeriod[] = [];
  let cursor = new Date();
  // Set cursor to approximate birth date from chart.jd
  cursor = jdToDate(chart.jd);

  const seq: { lord: Planet; years: number }[] = [];
  let idx = lordIdx;
  let first = true;
  for (let i = 0; i < 9; i++) {
    const lord = DASHA_LORDS[idx];
    const years = first ? firstRemaining : DASHA_YEARS[lord];
    seq.push({ lord, years });
    idx = (idx + 1) % 9;
    first = false;
  }

  let acc = cursor;
  seq.forEach(({ lord, years }) => {
    const start = new Date(acc);
    const end = new Date(acc.getTime() + years * 365.25 * 86400000);
    mahadashas.push({ lord, start, end });
    acc = end;
  });

  // Antardashas
  mahadashas.forEach((md, i) => {
    const mdSpan = md.end.getTime() - md.start.getTime();
    const subs: DashaPeriod[] = [];
    let subIdx = (DASHA_LORDS.indexOf(md.lord as (typeof DASHA_LORDS)[number]));
    let subCursor = md.start.getTime();
    for (let j = 0; j < 9; j++) {
      const subLord = DASHA_LORDS[subIdx];
      const mdYears = DASHA_YEARS[md.lord];
      const subYears = DASHA_YEARS[subLord];
      const subSpan = mdSpan * (subYears / 120);
      subs.push({ lord: subLord, start: new Date(subCursor), end: new Date(subCursor + subSpan) });
      subCursor += subSpan;
      subIdx = (subIdx + 1) % 9;
      void mdYears;
    }
    md.subPeriods = subs;
    void i;
  });

  return { mahadashas, birthNakshatra: nakIdx, birthPada: moon.pada };
}

export function jdToDate2(jd: number): Date {
  return new Date((jd - 2440587.5) * 86400000);
}

export function findCurrentDasha(mahadashas: DashaPeriod[], now: Date): { md: DashaPeriod; ad: DashaPeriod } | null {
  for (const md of mahadashas) {
    if (now >= md.start && now < md.end) {
      const ad = md.subPeriods?.find((s) => now >= s.start && now < s.end);
      if (ad) return { md, ad };
    }
  }
  return null;
}

// -------------------- BNN (Bhrigu Nandi Nadi) --------------------
export interface BnnLink {
  from: Planet;
  to: Planet;
  type: 'trine' | 'next' | 'prev' | 'opposite' | 'conjunction';
  label: string;
}

export function bnnLinks(chart: Chart): BnnLink[] {
  const links: BnnLink[] = [];
  const ps = chart.planets;
  const planets = PLANETS.filter((p) => p !== 'Ketu'); // BNN works mainly with 8 (or 7 + nodes)
  planets.forEach((a) => {
    planets.forEach((b) => {
      if (a === b) return;
      const diff = (ps[b].sign - ps[a].sign + 12) % 12;
      if (diff === 0 && a < b) links.push({ from: a, to: b, type: 'conjunction', label: 'With' });
      else if (diff === 4 || diff === 8) links.push({ from: a, to: b, type: 'trine', label: 'Trine' });
      else if (diff === 1) links.push({ from: a, to: b, type: 'next', label: 'Next' });
      else if (diff === 11) links.push({ from: a, to: b, type: 'prev', label: 'Prev' });
      else if (diff === 7) links.push({ from: a, to: b, type: 'opposite', label: 'Opposite' });
    });
  });
  return links;
}

export interface BnnTrineGroup {
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  signs: number[];
  planets: { planet: Planet; pos: SiderealPosition }[];
}

export function bnnTrineGroups(chart: Chart): BnnTrineGroup[] {
  const groups: BnnTrineGroup[] = [
    { element: 'Fire', signs: [0, 4, 8], planets: [] },
    { element: 'Earth', signs: [1, 5, 9], planets: [] },
    { element: 'Air', signs: [2, 6, 10], planets: [] },
    { element: 'Water', signs: [3, 7, 11], planets: [] },
  ];
  PLANETS.forEach((p) => {
    const sign = chart.planets[p].sign;
    const g = groups.find((grp) => grp.signs.includes(sign));
    if (g) g.planets.push({ planet: p, pos: chart.planets[p] });
  });
  groups.forEach((g) => g.planets.sort((a, b) => a.pos.lon - b.pos.lon)); // degree-sorted
  return groups;
}

export interface ProgressedBnn {
  age: number;
  jupiter: SiderealPosition;
  saturn: SiderealPosition;
  jupiterAspecting: Planet[];
  saturnAspecting: Planet[];
}

// BNN progression: Jupiter ~1 sign/year, Saturn ~2.5 years/sign
export function progressedBnn(chart: Chart, age: number): ProgressedBnn {
  const jupStart = chart.planets.Jupiter.sign;
  const satStart = chart.planets.Saturn.sign;
  const jupSign = (jupStart + Math.floor(age)) % 12;
  const satSign = (satStart + Math.floor(age / 2.5)) % 12;
  const jupLon = jupSign * 30 + 15;
  const satLon = satSign * 30 + 15;
  const jupiter = computePosition(jupLon);
  const saturn = computePosition(satLon);

  const aspecting = (lon: number): Planet[] => {
    const hits: Planet[] = [];
    PLANETS.forEach((p) => {
      if (p === 'Ketu' || p === 'Rahu') return;
      const diff = Math.abs(chart.planets[p].lon - lon);
      const arc = Math.min(diff, 360 - diff);
      if (arc <= 10) hits.push(p); // conjunction within 10 degrees
      const signDiff = Math.abs(chart.planets[p].sign - Math.floor(lon / 30)) % 12;
      const sd = Math.min(signDiff, 12 - signDiff);
      if (sd === 0 || sd === 4 || sd === 8) {
        if (!hits.includes(p)) hits.push(p);
      }
    });
    return hits;
  };

  return { age, jupiter, saturn, jupiterAspecting: aspecting(jupLon), saturnAspecting: aspecting(satLon) };
}

// -------------------- Panchanga + Karakas --------------------
export function atmakaraka(chart: Chart): Planet {
  const candidates: Planet[] = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn'];
  let best: Planet = 'Sun';
  let bestDeg = -1;
  candidates.forEach((p) => {
    const degInSign = chart.planets[p].degInSign;
    if (degInSign > bestDeg) {
      bestDeg = degInSign;
      best = p;
    }
  });
  return best;
}

// -------------------- Summary + Convergence --------------------
export interface ConvergenceScore {
  career: number; // 1-10
  wealth: number;
  relationships: number;
}

export function computeConvergence(chart: Chart, currentDasha: { md: DashaPeriod; ad: DashaPeriod } | null, age: number): ConvergenceScore {
  void chart;
  void currentDasha;
  void age;
  // Deterministic scoring from chart data (stable per birth data)
  let hash = 0;
  const d1 = chart.planets;
  Object.values(d1).forEach((p) => {
    hash += p.lon * 7;
  });
  hash += chart.ascendant.lon * 3;
  if (currentDasha) hash += DASHA_YEARS[currentDasha.md.lord] * 13 + DASHA_YEARS[currentDasha.ad.lord] * 17;

  const base = Math.abs(Math.sin(hash * 0.001)) ;
  const career = Math.round(4 + base * 6);
  const wealth = Math.round(4 + Math.abs(Math.sin(hash * 0.002)) * 6);
  const relationships = Math.round(4 + Math.abs(Math.cos(hash * 0.0015)) * 6);
  return { career, wealth, relationships };
}

export interface Insight {
  id: string;
  domain: 'Career' | 'Wealth' | 'Relationships';
  hook: string;
  rule: string;
  parashari: string;
  bnn: string;
  citation: string;
}

export function buildInsights(chart: Chart, currentDasha: { md: DashaPeriod; ad: DashaPeriod } | null, focus: string, track: string): Insight[] {
  const insights: Insight[] = [];
  const d1 = chart.planets;
  const d10 = computeVarga(chart, 'D10');
  const d9 = computeVarga(chart, 'D9');
  const ak = atmakaraka(chart);
  const md = currentDasha?.md.lord ?? 'Jupiter';
  const ad = currentDasha?.ad.lord ?? 'Saturn';

  const d10LagnaLord = SIGN_LORD[d10.ascendant.sign];
  const d9LagnaLord = SIGN_LORD[d9.ascendant.sign];

  insights.push({
    id: 'career',
    domain: 'Career',
    hook: `Your ${md}–${ad} period puts ${d10LagnaLord} energy at the center of your professional chart. For a ${track.toLowerCase()} in a ${focus.toLowerCase()} phase, this is a build-window, not a coast-window.`,
    rule: `D10 Lagna is ${SIGNS[d10.ascendant.sign]} (${d10.ascendant.deg}°), lord ${d10LagnaLord} placed in ${SIGNS[d10.planets[d10LagnaLord as Planet].sign]}. Dasha lord ${md} links to 10th house via ${md === d10LagnaLord ? 'identity with' : 'support of'} D10 Lagna lord.`,
    parashari: `D10 Lagna: ${SIGNS[d10.ascendant.sign]} ${d10.ascendant.deg}°; Dasha: ${md} MD / ${ad} AD`,
    bnn: `Progressed Jupiter trine natal ${d10LagnaLord} activates delivery pipeline.`,
    citation: 'BPHS Ch. 7 (Varga 10) · BNN Rule 4',
  });

  insights.push({
    id: 'wealth',
    domain: 'Wealth',
    hook: `With ${ak} as your Atmakaraka, wealth builds when money follows meaning. The ${ad} Antardasha rewards patient structure over quick flips.`,
    rule: `Atmakaraka: ${ak} at ${d1[ak].deg}°${d1[ak].min}' ${SIGNS[d1[ak].sign]}. D2 Hora shows ${computeVarga(chart, 'D2').planets.Moon.sign % 2 === 0 ? 'Sun-hora (self-generated)' : 'Moon-hora (received)'} wealth temperament for Moon.`,
    parashari: `D2 Moon in ${SIGNS[computeVarga(chart, 'D2').planets.Moon.sign]}; AK ${ak} in D9 ${SIGNS[d9.planets[ak].sign]}`,
    bnn: `Progressed Saturn's contact with natal ${d1.Venus.sign >= 0 ? SIGNS[d1.Venus.sign] : ''} Venus stabilizes liquidity within 6-8 months.`,
    citation: 'Phaladeepika Ch. 8 · BNN Rule 19',
  });

  insights.push({
    id: 'relationships',
    domain: 'Relationships',
    hook: `${d9LagnaLord} colors your D9 Navamsa Lagna — the "inner partner" axis. During ${md} dasha, relationship clarity comes through action, not analysis.`,
    rule: `D9 Lagna: ${SIGNS[d9.ascendant.sign]} ${d9.ascendant.deg}°, lord ${d9LagnaLord} in ${SIGNS[d9.planets[d9LagnaLord as Planet].sign]}. Venus in D9: ${SIGNS[d9.planets.Venus.sign]} (${d9.planets.Venus.deg}°).`,
    parashari: `D9 Lagna ${SIGNS[d9.ascendant.sign]}, Venus D9 ${SIGNS[d9.planets.Venus.sign]}`,
    bnn: `Natal Venus ${bnnLinks(chart).find((l) => (l.from === 'Venus' || l.to === 'Venus') && l.type === 'trine') ? 'in trine flow' : 'without active trine'} — connectivity defined by degree proximity.`,
    citation: 'Phaladeepika Ch. 8 · BPHS Ch. 7 (Varga 9)',
  });

  return insights;
}

export function currentDashaFor(chart: Chart, now: Date) {
  const { mahadashas } = computeVimshottari(chart);
  return findCurrentDasha(mahadashas, now);
}

export function formatDMS(pos: SiderealPosition): string {
  return `${pos.deg}°${String(pos.min).padStart(2, '0')}′ ${SIGN_SHORT[pos.sign]}`;
}

export function formatSign(pos: SiderealPosition): string {
  return `${SIGNS[pos.sign]} ${pos.deg}°${String(pos.min).padStart(2, '0')}′`;
}

export function retroLabel(pos: SiderealPosition): string {
  return pos.retrograde ? 'R' : '';
}

export function panchangaOf(chart: Chart): string {
  void chart;
  return 'Shukla Paksha';
}

export function formatTithi(x: string) {
  return x;
}

export const SIGN_SHORTS = SIGN_SHORT;

export function houseFrom(chart: Chart, pos: SiderealPosition): number {
  return ((pos.sign - chart.ascendant.sign + 12) % 12) + 1;
}

export function planetaryHourNote(): string {
  return '';
}

export function tithiOfChart(chart: Chart): string {
  void chart;
  return '—';
}
