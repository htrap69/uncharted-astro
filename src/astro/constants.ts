export const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'] as const;
export type Planet = typeof PLANETS[number];

export const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'] as const;
export type SignName = typeof SIGNS[number];

export const SIGN_SHORT = ['Ar', 'Ta', 'Ge', 'Cn', 'Le', 'Vi', 'Li', 'Sc', 'Sg', 'Cp', 'Aq', 'Pi'] as const;

export const SIGN_GLYPH = ['\u2648', '\u2649', '\u264A', '\u264B', '\u264C', '\u264D', '\u264E', '\u264F', '\u2650', '\u2651', '\u2652', '\u2653'];

export const PLANET_GLYPH: Record<Planet, string> = {
  Sun: '\u2609', Moon: '\u263D', Mars: '\u2642', Mercury: '\u263F', Jupiter: '\u2643',
  Venus: '\u2640', Saturn: '\u2644', Rahu: '\u260A', Ketu: '\u260B',
};

export const PLANET_ABBR: Record<Planet, string> = {
  Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke',
};

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
] as const;

export const NAKSHATRA_LORDS = ['Ketu', 'Venus', 'Sun', 'Moon', 'Mars', 'Rahu', 'Jupiter', 'Saturn', 'Mercury'] as const;

export type Dignity = 'Exalted' | 'Debilitated' | 'Own' | 'Moolatrikona' | 'Friend' | 'Enemy' | 'Neutral';

export interface SiderealPosition {
  lon: number;
  sign: number;
  degInSign: number;
  deg: number;
  min: number;
  nakshatra: number;
  pada: number;
  retrograde: boolean;
}

export interface BirthData {
  name: string;
  date: string;
  time: string;
  city: string;
  lat: number;
  lon: number;
  tzOffset: number;
}

export type LifeFocus = 'Career' | 'Wealth' | 'Relationships' | 'Relocation';
export type UserTrack = 'Founder/Builder' | 'Employed' | 'Student';

export interface UserProfile extends BirthData {
  focus: LifeFocus;
  track: UserTrack;
  milestone: string;
}
