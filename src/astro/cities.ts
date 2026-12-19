export interface CityRecord {
  name: string;
  lat: number;
  lon: number;
  tz: number;
  country: string;
}

export const CITIES: CityRecord[] = [
  { name: 'Mumbai', lat: 19.076, lon: 72.8777, tz: 5.5, country: 'India' },
  { name: 'Delhi', lat: 28.6139, lon: 77.209, tz: 5.5, country: 'India' },
  { name: 'Bengaluru', lat: 12.9716, lon: 77.5946, tz: 5.5, country: 'India' },
  { name: 'Chennai', lat: 13.0827, lon: 80.2707, tz: 5.5, country: 'India' },
  { name: 'Kolkata', lat: 22.5726, lon: 88.3639, tz: 5.5, country: 'India' },
  { name: 'Hyderabad', lat: 17.385, lon: 78.4867, tz: 5.5, country: 'India' },
  { name: 'Pune', lat: 18.5204, lon: 73.8567, tz: 5.5, country: 'India' },
  { name: 'Ahmedabad', lat: 23.0225, lon: 72.5714, tz: 5.5, country: 'India' },
  { name: 'Jaipur', lat: 26.9124, lon: 75.7873, tz: 5.5, country: 'India' },
  { name: 'Varanasi', lat: 25.3176, lon: 82.9739, tz: 5.5, country: 'India' },
  { name: 'New York', lat: 40.7128, lon: -74.006, tz: -5, country: 'USA' },
  { name: 'San Francisco', lat: 37.7749, lon: -122.4194, tz: -8, country: 'USA' },
  { name: 'Los Angeles', lat: 34.0522, lon: -118.2437, tz: -8, country: 'USA' },
  { name: 'Chicago', lat: 41.8781, lon: -87.6298, tz: -6, country: 'USA' },
  { name: 'Austin', lat: 30.2672, lon: -97.7431, tz: -6, country: 'USA' },
  { name: 'Seattle', lat: 47.6062, lon: -122.3321, tz: -8, country: 'USA' },
  { name: 'London', lat: 51.5074, lon: -0.1278, tz: 0, country: 'UK' },
  { name: 'Manchester', lat: 53.4808, lon: -2.2426, tz: 0, country: 'UK' },
  { name: 'Dublin', lat: 53.3498, lon: -6.2603, tz: 0, country: 'Ireland' },
  { name: 'Paris', lat: 48.8566, lon: 2.3522, tz: 1, country: 'France' },
  { name: 'Berlin', lat: 52.52, lon: 13.405, tz: 1, country: 'Germany' },
  { name: 'Zurich', lat: 47.3769, lon: 8.5417, tz: 1, country: 'Switzerland' },
  { name: 'Amsterdam', lat: 52.3676, lon: 4.9041, tz: 1, country: 'Netherlands' },
  { name: 'Stockholm', lat: 59.3293, lon: 18.0686, tz: 1, country: 'Sweden' },
  { name: 'Lisbon', lat: 38.7223, lon: -9.1393, tz: 0, country: 'Portugal' },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, tz: 4, country: 'UAE' },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, tz: 8, country: 'Singapore' },
  { name: 'Hong Kong', lat: 22.3193, lon: 114.1694, tz: 8, country: 'China' },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, tz: 9, country: 'Japan' },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, tz: 10, country: 'Australia' },
  { name: 'Melbourne', lat: -37.8136, lon: 144.9631, tz: 10, country: 'Australia' },
  { name: 'Auckland', lat: -36.8485, lon: 174.7633, tz: 12, country: 'New Zealand' },
  { name: 'Toronto', lat: 43.6532, lon: -79.3832, tz: -5, country: 'Canada' },
  { name: 'Vancouver', lat: 49.2827, lon: -123.1207, tz: -8, country: 'Canada' },
  { name: 'Sao Paulo', lat: -23.5505, lon: -46.6333, tz: -3, country: 'Brazil' },
  { name: 'Mexico City', lat: 19.4326, lon: -99.1332, tz: -6, country: 'Mexico' },
  { name: 'Johannesburg', lat: -26.2041, lon: 28.0473, tz: 2, country: 'South Africa' },
  { name: 'Nairobi', lat: -1.2921, lon: 36.8219, tz: 3, country: 'Kenya' },
  { name: 'Tel Aviv', lat: 32.0853, lon: 34.7818, tz: 3, country: 'Israel' },
  { name: 'Istanbul', lat: 41.0082, lon: 28.9784, tz: 3, country: 'Turkey' },
];

export function lookupCity(name: string): CityRecord | undefined {
  const lower = name.trim().toLowerCase();
  return CITIES.find((c) => c.name.toLowerCase() === lower);
}
