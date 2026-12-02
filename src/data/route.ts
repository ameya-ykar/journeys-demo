export const routeCoords: [number, number][] = [
  [48.8566, 2.3522], // Paris
  [48.65, 2.2],
  [48.4, 2.05],
  [48.15, 1.95],
  [47.9029, 1.9093], // Orléans
  [47.78, 1.75],
  [47.6161, 1.517], // Chambord
];

export interface TripStop {
  id: string;
  n: number;
  nameEn: string;
  nameFr: string;
  type: 'viewpoint' | 'charger_attraction' | 'food';
  subtitleEn: string;
  subtitleFr: string;
  label: 'pick' | 'partner';
  coord: [number, number];
  dwellMin: number;
  charge?: {
    from: number;
    to: number;
    minutes: number;
  };
  offerEn?: string;
  offerFr?: string;
  code?: string;
}

export const initialStops: TripStop[] = [
  {
    id: 's1',
    n: 1,
    nameEn: 'Orléans viewpoint over the Loire',
    nameFr: "Belvédère d'Orléans sur la Loire",
    type: 'viewpoint',
    subtitleEn: 'Viewpoint · 10 min',
    subtitleFr: 'Point de vue · 10 min',
    label: 'pick',
    coord: [47.897, 1.905],
    dwellMin: 10,
  },
  {
    id: 's2',
    n: 2,
    nameEn: 'Chambord fast-charge + château walk',
    nameFr: 'Recharge rapide Chambord + balade au château',
    type: 'charger_attraction',
    subtitleEn: 'Charging 25 min · 14 % → 80 %',
    subtitleFr: 'Recharge 25 min · 14 % → 80 %',
    label: 'pick',
    coord: [47.6161, 1.517],
    dwellMin: 20,
    charge: { from: 14, to: 80, minutes: 25 },
  },
  {
    id: 's3',
    n: 3,
    nameEn: 'Crêperie du Parc (demo partner)',
    nameFr: 'Crêperie du Parc (partenaire démo)',
    type: 'food',
    subtitleEn: 'Family menu −10 % · Food · 30 min',
    subtitleFr: 'Menu famille −10 % · Restauration · 30 min',
    label: 'partner',
    coord: [47.6125, 1.5105],
    dwellMin: 15,
    offerEn: 'Family menu −10 %',
    offerFr: 'Menu famille −10 %',
    code: 'JRN-4F7K',
  },
];

export const extraStopPool: TripStop = {
  id: 's4',
  n: 4,
  nameEn: 'Beaugency riverside bridge',
  nameFr: 'Pont de Beaugency sur la Loire',
  type: 'viewpoint',
  subtitleEn: 'Scenic stop · 15 min',
  subtitleFr: 'Halte panoramique · 15 min',
  label: 'pick',
  coord: [47.777, 1.631],
  dwellMin: 15,
};
