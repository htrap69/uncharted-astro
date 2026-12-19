// Low-level positional astronomy shared by the chart engine.
import { solarTrueLongitude, obliquity, norm360 } from './ephemeris';
import type { SiderealPosition } from './constants';
import { NAKSHATRAS } from './constants';

const D2R = Math.PI / 180;

// Lahiri ayanamsa (linear approximation, ~0.1 deg accuracy for 1900-2100)
export function ayanamsa(jd: number): number {
  return 23.85 + ((jd - 2451545.0) / 365.25) * 0.0138889;
}

export function julianDay(dateUTC: Date): number {
  return dateUTC.getTime() / 86400000 + 2440587.5;
}

export function jdToDate(jd: number): Date {
  return new Date((jd - 2440587.5) * 86400000);
}

export function computePosition(lon: number, retrograde = false): SiderealPosition {
  const l = norm360(lon);
  const sign = Math.floor(l / 30);
  const degInSign = l - sign * 30;
  const deg = Math.floor(degInSign);
  const min = Math.floor((degInSign - deg) * 60);
  const nakSpan = 360 / 27;
  const nakshatra = Math.floor(l / nakSpan);
  const pada = Math.floor((l - nakshatra * nakSpan) / (nakSpan / 4)) + 1;
  return { lon: l, sign, degInSign, deg, min, nakshatra, pada, retrograde };
}

export function nakshatraName(idx: number): string {
  return NAKSHATRAS[((idx % 27) + 27) % 27];
}

// Keplerian elements (J2000 + rates per Julian century) for the five visible planets.
interface Elements {
  a: number; e: number; I: number; L: number; lp: number; om: number;
  rate: [number, number, number, number, number, number];
}

const EL: Record<string, Elements> = {
  Mercury: { a: 0.38709927, e: 0.20563593, I: 7.00497902, L: 252.2503235, lp: 77.45779628, om: 48.33076593, rate: [0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081] },
  Venus:   { a: 0.72333566, e: 0.00677672, I: 3.39467605, L: 181.9790995, lp: 131.60246718, om: 76.67984255, rate: [0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418] },
  Mars:    { a: 1.52371034, e: 0.09339410, I: 1.84969142, L: -4.55343205, lp: -23.94362959, om: 49.55953891, rate: [0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343] },
  Jupiter: { a: 5.20288700, e: 0.04838624, I: 1.30439695, L: 34.39644051, lp: 14.72847983, om: 100.47390909, rate: [-0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106] },
  Saturn:  { a: 9.53667594, e: 0.05386179, I: 2.48599187, L: 49.95424423, lp: 92.59887831, om: 113.66242448, rate: [-0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794] },
};

export type KeplerPlanet = keyof typeof EL;

export function keplerPosition(name: KeplerPlanet, T: number): { lon: number; dist: number } {
  const el = EL[name];
  const a = el.a + el.rate[0] * T;
  const e = el.e + el.rate[1] * T;
  const I = (el.I + el.rate[2] * T) * D2R;
  const L = el.L + el.rate[3] * T;
  const lp = el.lp + el.rate[4] * T;
  const om = el.om + el.rate[5] * T;
  const w = (lp - om) * D2R;
  const Om = om * D2R;
  const M = norm360(L - lp) * D2R;
  let E = M;
  for (let i = 0; i < 10; i++) {
    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }
  const xv = a * (Math.cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const v = Math.atan2(yv, xv);
  const r = Math.hypot(xv, yv);
  // Heliocentric ecliptic coords
  const xh = r * (Math.cos(Om) * Math.cos(v + w) - Math.sin(Om) * Math.sin(v + w) * Math.cos(I));
  const yh = r * (Math.sin(Om) * Math.cos(v + w) + Math.cos(Om) * Math.sin(v + w) * Math.cos(I));
  // Earth position from Sun's geocentric longitude (mirrored)
  const sunLon = solarTrueLongitude(T);
  const xe = Math.cos((sunLon + 180) * D2R);
  const ye = Math.sin((sunLon + 180) * D2R);
  const xg = xh + xe;
  const yg = yh + ye;
  const dist = Math.hypot(xg, yg);
  return { lon: norm360(Math.atan2(yg, xg) / D2R), dist };
}

// Mean lunar node (Rahu); Ketu is always 180 deg opposite.
export function lunarNodes(T: number): { rahu: number } {
  const Om = 125.0445479 - 1934.1362891 * T + 0.0020754 * T * T;
  return { rahu: norm360(Om) };
}

// Sidereal ascendant from local sidereal time + obliquity.
export function computeAscendant(dateUTC: Date, lat: number, lonDeg: number): SiderealPosition {
  const jd = julianDay(dateUTC);
  const T = (jd - 2451545.0) / 36525;
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T;
  const lst = norm360(gmst + lonDeg);
  const eps = obliquity(T) * D2R;
  const ramc = lst * D2R;
  const tanLat = Math.tan(lat * D2R);
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + tanLat * Math.sin(eps)));
  const tropAsc = norm360(asc / D2R);
  return computePosition(norm360(tropAsc - ayanamsa(jd)));
}
