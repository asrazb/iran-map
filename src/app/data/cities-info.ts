// src/app/data/iran-cities.ts

export interface City {
  name: string;
  lat: number;
  lng: number;
  population?: number;
  info?: string;
}

// مثال چند تا شهر
export const IRAN_CITIES: City[] = [
  {
    name: 'Tehran',
    lat: 35.6892,
    lng: 51.389,
    population: 9000000,
    info: 'Capital of Iran',
  },
  {
    name: 'Isfahan',
    lat: 32.6525,
    lng: 51.6776,
    population: 2000000,
    info: 'Famous for historic architecture',
  },
  {
    name: 'Shiraz',
    lat: 29.5918,
    lng: 52.5836,
    population: 1500000,
    info: 'City of gardens and poets',
  },
  {
    name: 'Mashhad',
    lat: 36.2605,
    lng: 59.6168,
    population: 3000000,
    info: 'Holy city with Imam Reza shrine',
  },
  {
    name: 'Tabriz',
    lat: 38.0962,
    lng: 46.2738,
    population: 1500000,
    info: 'Historic trade city',
  },
  // بقیه شهرها رو میتونی همینجا اضافه کنی
];
