export interface FamilyMember {
  id: string;
  name: string;
  role?: 'driver' | 'passenger';
  age?: number;
  ageBand?: string;
  initial: string;
}

export const family = {
  name: 'Martin family',
  nameFr: 'Famille Martin',
  car: {
    model: 'Renault Scenic E-Tech (demo)',
    soc: 78,
    rangeKm: 312,
    powertrain: 'EV' as const,
  },
  members: [
    { id: 'claire', name: 'Claire', role: 'driver' as const, initial: 'C' },
    { id: 'marc', name: 'Marc', role: 'passenger' as const, initial: 'M' },
    { id: 'lea', name: 'Léa', age: 11, ageBand: '9-12', initial: 'L' },
    { id: 'tom', name: 'Tom', age: 7, ageBand: '5-8', initial: 'T' },
  ] satisfies FamilyMember[],
  arm: 'B' as 'A' | 'B',
};

export interface ReadyMadeJourney {
  id: string;
  titleEn: string;
  titleFr: string;
  durationEn: string;
  durationFr: string;
  stopsCount: number;
  region: 'loire' | 'normandy' | 'champagne';
}

export const readyMadeJourneys: ReadyMadeJourney[] = [
  {
    id: 'loire',
    titleEn: 'Châteaux of the Loire',
    titleFr: 'Châteaux de la Loire',
    durationEn: '2 h 10',
    durationFr: '2 h 10',
    stopsCount: 3,
    region: 'loire',
  },
  {
    id: 'normandy',
    titleEn: 'Normandy coast',
    titleFr: 'Côte normande',
    durationEn: '2 h 40',
    durationFr: '2 h 40',
    stopsCount: 3,
    region: 'normandy',
  },
  {
    id: 'champagne',
    titleEn: 'Champagne hills',
    titleFr: 'Coteaux de Champagne',
    durationEn: '1 h 50',
    durationFr: '1 h 50',
    stopsCount: 2,
    region: 'champagne',
  },
];
