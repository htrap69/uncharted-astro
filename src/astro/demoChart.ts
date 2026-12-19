import type { BirthData } from './constants';
import type { CityRecord } from './cities';

export const DEMO_BIRTH: BirthData = {
  name: 'Arjun Mehta',
  date: '1990-08-14',
  time: '07:45',
  city: 'Bengaluru',
  lat: 12.9716,
  lon: 77.5946,
  tzOffset: 5.5,
};

export const DEMO_CITY: CityRecord = {
  name: 'Bengaluru',
  lat: 12.9716,
  lon: 77.5946,
  tz: 5.5,
  country: 'India',
};
