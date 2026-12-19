export const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'] as const;
export type Planet = typeof PLANETS[number];

export const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'] as const;
export type SignName = typeof SIGNS[number];

export const SIGN_SHORT = ['Ar', 'Ta', 'Ge', 'Cn', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'] as const;

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
] as const;

export const TITHIS = ['Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami', 'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Purnima/Amavasya'] as const;

export const PLANET_ABBR: Record<Planet, string> = {
  Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke',
};

export type Dignity = 'Exalted' | 'Debilitated' | 'Own' | 'Moolatrikona' | 'Friend' | 'Enemy' | 'Neutral';

export interface SiderealPosition {
  lon: number;      // sidereal longitude 0..360
  sign: number;     // 0..11
  degInSign: number;
  deg: number;      // whole degrees in sign
  min: number;
  nakshatra: number; // 0..26
  pada: number;      // 1..4
  retrograde: boolean;
}

export interface BirthData {
  name: string;
  date: string;      // YYYY-MM-DD
  time: string;      // HH:MM
  city: string;
  lat: number;
  lon: number;
  tzOffset: number;
}

const D2R = Math.PI / 180;
export const norm360 = (x: number) => ((x % 360) + 360) % 360;

// -------------------- Sun (Earth's orbit) --------------------
// Low-precision solar coordinates (Meeus Ch. 25), ~0.01 deg accuracy.
export function solarTrueLongitude(T: number): number {
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const e = 0.016708634 - 0.000042037 * T;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M * D2R) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M * D2R) +
    0.000289 * Math.sin(3 * M * D2R);
  const trueLong = L0 + C;
  const v = M + C;
  const R = (1.000001018 * (1 - e * e)) / (1 + e * Math.cos(v * D2R));
  const omega = 125.04 - 1934.136 * T;
  const lambda = trueLong - 0.00569 - 0.00478 * Math.sin(omega * D2R);
  void R;
  return norm360(lambda);
}

export function obliquity(T: number): number {
  return 23.439291 - 0.0130042 * T - 1.64e-7 * T * T;
}

// -------------------- Moon (Meeus abbreviated) --------------------
export function moonLongitude(T: number): { lon: number; distanceKm: number } {
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T * T;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T * T;
  const M = 357.5291092 + 35999.0502909 * T;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T * T;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T * T;
  const sinD = Math.sin(D * D2R);

  const d = (a: number, b: number, c: number, m1: number, m2: number, f: number) =>
    a * Math.sin((b * D + c * M - m1 * Mp + m2 * F) * D2R);

  const corr =
    6.288774 * sinD +
    1.274027 * Math.sin((2 * D - Mp) * D2R) +
    0.658314 * Math.sin(2 * D * D2R) +
    0.213618 * Math.sin(2 * Mp * D2R) -
    0.185116 * Math.sin(M * D2R) -
    0.114332 * Math.sin(2 * F * D2R) +
    0.058793 * Math.sin((2 * D - 2 * Mp) * D2R) +
    0.057066 * Math.sin((2 * D - M - Mp) * D2R) +
    0.053322 * Math.sin((2 * D + Mp) * D2R) +
    0.045758 * Math.sin((2 * D - M) * D2R) -
    0.040923 * Math.sin((M - Mp) * D2R) -
    0.034720 * Math.sin(D * D2R) -
    0.030383 * Math.sin((M + Mp) * D2R) +
    0.015327 * Math.sin((2 * D - 2 * F) * D2R) -
    0.012528 * Math.sin((Mp + 2 * F) * D2R) -
    0.010980 * Math.sin((Mp - 2 * F) * D2R) +
    0.010675 * Math.sin((4 * D - Mp) * D2R) +
    0.010034 * Math.sin((3 * D - Mp) * D2R) +
    0.008548 * Math.sin((4 * D - 2 * Mp) * D2R);

  void d;

  return { lon: norm360(Lp + corr), distanceKm: 385000 };
}
