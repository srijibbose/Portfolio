export type EraId =
  | 'hello'
  | 'kiit'
  | 'vmware'
  | 'tata'
  | 'research'
  | 'electrolux'
  | 'end';

export interface Palette {
  /** clear colour + fog colour */
  bg: string;
  fog: string;
  /** primary accent — drives rim light on the avatar and UI highlights */
  accent: string;
  /** secondary accent */
  accent2: string;
  /** key light colour */
  key: string;
  ambient: string;
}

export interface Era {
  id: EraId;
  /** shown in the timeline */
  label: string;
  place: string;
  /** normalised journey progress this era occupies */
  start: number;
  end: number;
  yearFrom: number;
  yearTo: number;
  /** true = light world; flips DOM chrome to ink-on-paper */
  light?: boolean;
  /** hangs below the timeline rather than sitting on it */
  branch?: boolean;
  palette: Palette;
  fogNear: number;
  fogFar: number;
}

export const ERAS: Era[] = [
  {
    id: 'hello',
    label: 'Hello',
    place: '',
    start: 0.0,
    end: 0.05,
    yearFrom: 2018,
    yearTo: 2018,
    palette: {
      bg: '#0A0908',
      fog: '#0A0908',
      accent: '#E8B04B',
      accent2: '#C4703F',
      key: '#FFE0B0',
      ambient: '#241C14',
    },
    fogNear: 8,
    fogFar: 90,
  },
  {
    id: 'kiit',
    label: 'KIIT',
    place: 'Bhubaneswar · B.Tech',
    start: 0.05,
    end: 0.235,
    yearFrom: 2018,
    yearTo: 2022,
    palette: {
      bg: '#100C07',
      fog: '#4A3418',
      accent: '#E8B04B',
      accent2: '#6E8F5C',
      key: '#FFD79A',
      ambient: '#4C3A22',
    },
    fogNear: 12,
    fogFar: 130,
  },
  {
    id: 'vmware',
    label: 'VMware',
    place: 'R&D internship',
    start: 0.235,
    end: 0.35,
    yearFrom: 2021,
    yearTo: 2021,
    palette: {
      bg: '#05080B',
      fog: '#101A22',
      accent: '#7FE3E8',
      accent2: '#5B8FB9',
      key: '#BFE8FF',
      ambient: '#12202B',
    },
    fogNear: 6,
    fogFar: 120,
  },
  {
    id: 'tata',
    label: 'Tata Digital',
    place: 'Four years · Bangalore',
    start: 0.35,
    end: 0.585,
    yearFrom: 2022,
    yearTo: 2026,
    palette: {
      bg: '#04050A',
      fog: '#080A14',
      accent: '#FFB65C',
      accent2: '#7FB3FF',
      key: '#FFD3A0',
      ambient: '#0D1220',
    },
    fogNear: 90,
    fogFar: 1100,
  },
  {
    id: 'research',
    label: 'Research',
    place: 'Brain tumour segmentation',
    start: 0.585,
    end: 0.782,
    branch: true,
    yearFrom: 2021,
    yearTo: 2023,
    palette: {
      bg: '#02030E',
      fog: '#0A0E2A',
      accent: '#9FE8FF',
      accent2: '#FF7A4D',
      key: '#CFF3FF',
      ambient: '#0A1030',
    },
    fogNear: 10,
    fogFar: 180,
  },
  {
    id: 'electrolux',
    label: 'Electrolux',
    place: 'Core Commerce · now',
    start: 0.782,
    end: 0.888,
    yearFrom: 2026,
    yearTo: 2026,
    light: true,
    palette: {
      bg: '#EFECE6',
      fog: '#F7F5F2',
      accent: '#A8C4CE',
      accent2: '#D9C7AE',
      key: '#FFFFFF',
      ambient: '#D8D4CD',
    },
    fogNear: 12,
    fogFar: 190,
  },
  {
    id: 'end',
    label: 'Now',
    place: 'The end of the path',
    start: 0.888,
    end: 1.0,
    yearFrom: 2026,
    yearTo: 2026,
    palette: {
      bg: '#2A1712',
      fog: '#8A472A',
      accent: '#F0A868',
      accent2: '#E8DCC8',
      key: '#FFCB92',
      ambient: '#5A2E20',
    },
    fogNear: 20,
    fogFar: 320,
  },
];

export const eraById = (id: EraId) => ERAS.find((e) => e.id === id)!;

export function eraAt(progress: number): Era {
  for (let i = ERAS.length - 1; i >= 0; i--) {
    if (progress >= ERAS[i].start) return ERAS[i];
  }
  return ERAS[0];
}

/** Local 0..1 position inside the era that contains `progress`. */
export function eraLocal(progress: number): number {
  const e = eraAt(progress);
  return Math.min(1, Math.max(0, (progress - e.start) / (e.end - e.start)));
}

export function yearAt(progress: number): number {
  const e = eraAt(progress);
  const t = eraLocal(progress);
  return Math.round(e.yearFrom + (e.yearTo - e.yearFrom) * t);
}

/** Tata is one era but four chapters — the timeline stays quiet, the labels change. */
export const CHAPTERS: { at: number; label: string }[] = [
  { at: 0.35, label: 'Arrival' },
  { at: 0.404, label: 'SSO & Identity' },
  { at: 0.462, label: 'Fraud & Risk' },
  { at: 0.53, label: 'Cost Optimisation' },
];
