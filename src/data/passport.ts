export interface StampItem {
  id: string;
  nameEn: string;
  nameFr: string;
  set: 'loire' | 'normandy';
  ringText: string;
  collected: boolean;
  dateCollected?: string;
}

export const initialLoireStamps: StampItem[] = [
  {
    id: 'chambord',
    nameEn: 'Chambord',
    nameFr: 'Chambord',
    set: 'loire',
    ringText: 'CHAMBORD · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'amboise',
    nameEn: 'Amboise',
    nameFr: 'Amboise',
    set: 'loire',
    ringText: 'AMBOISE · LOIRE · 2026',
    collected: true,
    dateCollected: '2026-09-12',
  },
  {
    id: 'blois',
    nameEn: 'Blois',
    nameFr: 'Blois',
    set: 'loire',
    ringText: 'BLOIS · LOIRE · 2026',
    collected: true,
    dateCollected: '2026-09-12',
  },
  {
    id: 'chenonceau',
    nameEn: 'Chenonceau',
    nameFr: 'Chenonceau',
    set: 'loire',
    ringText: 'CHENONCEAU · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'cheverny',
    nameEn: 'Cheverny',
    nameFr: 'Cheverny',
    set: 'loire',
    ringText: 'CHEVERNY · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'chaumont',
    nameEn: 'Chaumont',
    nameFr: 'Chaumont',
    set: 'loire',
    ringText: 'CHAUMONT · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'villandry',
    nameEn: 'Villandry',
    nameFr: 'Villandry',
    set: 'loire',
    ringText: 'VILLANDRY · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'azay',
    nameEn: 'Azay-le-Rideau',
    nameFr: 'Azay-le-Rideau',
    set: 'loire',
    ringText: 'AZAY · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'orleans',
    nameEn: 'Orléans viewpoint',
    nameFr: "Belvédère d'Orléans",
    set: 'loire',
    ringText: 'ORLÉANS · LOIRE · 2026',
    collected: true,
    dateCollected: '2026-07-04',
  },
  {
    id: 'beaugency',
    nameEn: 'Beaugency bridge',
    nameFr: 'Pont de Beaugency',
    set: 'loire',
    ringText: 'BEAUGENCY · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'saumur',
    nameEn: 'Saumur',
    nameFr: 'Saumur',
    set: 'loire',
    ringText: 'SAUMUR · LOIRE · 2027',
    collected: false,
  },
  {
    id: 'langeais',
    nameEn: 'Langeais',
    nameFr: 'Langeais',
    set: 'loire',
    ringText: 'LANGEAIS · LOIRE · 2027',
    collected: false,
  },
];

export const initialNormandyStamps: StampItem[] = [
  { id: 'etretat', nameEn: 'Étretat cliffs', nameFr: "Falaises d'Étretat", set: 'normandy', ringText: 'ÉTRETAT · NORMANDY · 2026', collected: true },
  { id: 'honfleur', nameEn: 'Honfleur harbour', nameFr: "Port d'Honfleur", set: 'normandy', ringText: 'HONFLEUR · NORMANDY · 2026', collected: true },
  { id: 'deauville', nameEn: 'Deauville boardwalk', nameFr: 'Planches de Deauville', set: 'normandy', ringText: 'DEAUVILLE · NORMANDY · 2026', collected: true },
  { id: 'bayeux', nameEn: 'Bayeux', nameFr: 'Bayeux', set: 'normandy', ringText: 'BAYEUX · NORMANDY · 2026', collected: true },
  { id: 'arromanches', nameEn: 'Arromanches', nameFr: 'Arromanches', set: 'normandy', ringText: 'ARROMANCHES · NORMANDY · 2026', collected: true },
  { id: 'mont-saint-michel', nameEn: 'Mont-Saint-Michel', nameFr: 'Mont-Saint-Michel', set: 'normandy', ringText: 'MONT-ST-MICHEL · 2026', collected: true },
  { id: 'granville', nameEn: 'Granville', nameFr: 'Granville', set: 'normandy', ringText: 'GRANVILLE · NORMANDY · 2026', collected: true },
  { id: 'cherbourg', nameEn: 'Cherbourg', nameFr: 'Cherbourg', set: 'normandy', ringText: 'CHERBOURG · NORMANDY · 2027', collected: false },
  { id: 'barfleur', nameEn: 'Barfleur', nameFr: 'Barfleur', set: 'normandy', ringText: 'BARFLEUR · NORMANDY · 2027', collected: false },
  { id: 'cabourg', nameEn: 'Cabourg', nameFr: 'Cabourg', set: 'normandy', ringText: 'CABOURG · NORMANDY · 2027', collected: false },
];

export const pastTrips = [
  {
    id: 't1',
    dateEn: '12 Sep 2026',
    dateFr: '12 sept. 2026',
    routeEn: 'Paris → Blois & Amboise',
    routeFr: 'Paris → Blois & Amboise',
    stops: 3,
    stamps: 2,
  },
  {
    id: 't2',
    dateEn: '18 Aug 2026',
    dateFr: '18 août 2026',
    routeEn: 'Paris → Honfleur & Étretat',
    routeFr: 'Paris → Honfleur & Étretat',
    stops: 4,
    stamps: 3,
  },
  {
    id: 't3',
    dateEn: '04 Jul 2026',
    dateFr: '4 juil. 2026',
    routeEn: 'Paris → Orléans riverside',
    routeFr: 'Paris → Bords de Loire Orléans',
    stops: 2,
    stamps: 1,
  },
];

export const partnerWeeklyVisits = [
  { week: 'W1', visits: 3 },
  { week: 'W2', visits: 5 },
  { week: 'W3', visits: 8 },
  { week: 'W4', visits: 6 },
  { week: 'W5', visits: 9 },
  { week: 'W6', visits: 12 },
  { week: 'W7', visits: 14 },
  { week: 'W8', visits: 14 },
];
