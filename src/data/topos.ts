import type { LocalizedText } from './types';

export interface TopoRoute {
  id: string;
  number: number;
  name: LocalizedText;
  gradeYds: string;
  gradeFrench: string;
  difficultyBand: 'easy' | 'intermediate' | 'advanced';
  lengthM: number;
  bolts: number;
  anchor: string;
  style: 'deportiva';
  svgPath: string;
  labelCoords: { x: number; y: number };
  color: string;
}

export interface TopoSector {
  id: 'pachar' | 'pitumarca' | 'pumahuanca';
  name: string;
  status: 'active' | 'coming-soon';
  rockType: LocalizedText;
  approach: LocalizedText;
  orientation: LocalizedText;
  gradeRange: string;
  altitude: string;
  photoSrc: string;
  viewBox: string;
  recommendedGear: LocalizedText[];
  routes: TopoRoute[];
}

const route = (
  number: number,
  gradeYds: string,
  gradeFrench: string,
  difficultyBand: TopoRoute['difficultyBand'],
  lengthM: number,
  bolts: number,
  svgPath: string,
  labelCoords: { x: number; y: number },
  color: string,
): TopoRoute => ({
  id: `via-${number}`,
  number,
  name: { es: `Vía ${number}`, en: `Route ${number}`, fr: `Voie ${number}` },
  gradeYds,
  gradeFrench,
  difficultyBand,
  lengthM,
  bolts,
  anchor: 'Cadena con maillón',
  style: 'deportiva',
  svgPath,
  labelCoords,
  color,
});

export const toposSectors: TopoSector[] = [
  {
    id: 'pachar',
    name: 'Pachar',
    status: 'active',
    rockType: { es: 'Caliza', en: 'Limestone', fr: 'Calcaire' },
    approach: { es: '15 min a pie', en: '15 min walk', fr: '15 min à pied' },
    orientation: { es: 'Este · mañana', en: 'East · morning', fr: 'Est · matin' },
    gradeRange: '5.10a – 5.12b',
    altitude: '2,824 m',
    photoSrc: '/media/topos/pachar-wall.jpg',
    viewBox: '0 0 1000 1333',
    recommendedGear: [
      { es: 'Cuerda de 70 m', en: '70 m rope', fr: 'Corde de 70 m' },
      { es: '12 cintas exprés', en: '12 quickdraws', fr: '12 dégaines' },
      { es: 'Casco', en: 'Helmet', fr: 'Casque' },
      { es: 'Arnés y zapatos', en: 'Harness and shoes', fr: 'Baudrier et chaussons' },
    ],
    routes: [
      route(
        1,
        '5.10a',
        '6a',
        'easy',
        18,
        7,
        'M 170 1290 C 150 1120, 230 980, 215 820 C 200 660, 280 560, 270 400 C 262 280, 230 230, 250 170',
        { x: 205, y: 735 },
        '#8FD3B0',
      ),
      route(
        2,
        '5.10d',
        '6b+',
        'easy',
        22,
        9,
        'M 330 1310 C 350 1150, 300 1000, 360 860 C 420 720, 380 580, 430 430 C 470 310, 420 240, 450 160',
        { x: 360, y: 810 },
        '#F2BF63',
      ),
      route(
        3,
        '5.11b',
        '6c+',
        'intermediate',
        25,
        11,
        'M 520 1320 C 480 1160, 560 1010, 530 850 C 500 690, 590 580, 560 420 C 535 290, 610 230, 590 140',
        { x: 525, y: 690 },
        '#E8A25C',
      ),
      route(
        4,
        '5.11d',
        '7a',
        'advanced',
        24,
        10,
        'M 720 1310 C 760 1150, 680 1000, 740 860 C 800 720, 730 560, 790 400 C 840 270, 780 200, 820 120',
        { x: 745, y: 780 },
        '#E07A6A',
      ),
      route(
        5,
        '5.12b',
        '7b',
        'advanced',
        28,
        12,
        'M 900 1300 C 850 1140, 930 980, 890 820 C 850 660, 950 540, 910 380 C 875 250, 940 180, 920 100',
        { x: 895, y: 600 },
        '#C79BE8',
      ),
    ],
  },
  {
    id: 'pitumarca',
    name: 'Pitumarca',
    status: 'coming-soon',
    rockType: { es: 'Caliza', en: 'Limestone', fr: 'Calcaire' },
    approach: { es: '15 min a pie', en: '15 min walk', fr: '15 min à pied' },
    orientation: { es: 'Oeste · tarde', en: 'West · afternoon', fr: 'Ouest · après-midi' },
    gradeRange: '5.11 – 5.14',
    altitude: '4,200 m',
    photoSrc: '',
    viewBox: '0 0 1000 1333',
    recommendedGear: [],
    routes: [],
  },
  {
    id: 'pumahuanca',
    name: 'Pumahuanca',
    status: 'coming-soon',
    rockType: { es: 'Boulder y roca andina', en: 'Andean boulder and rock', fr: 'Bloc et roche andine' },
    approach: { es: '3 h de aproximación', en: '3 h approach', fr: '3 h d’approche' },
    orientation: { es: 'Variable', en: 'Variable', fr: 'Variable' },
    gradeRange: 'Boulder V2 – V8',
    altitude: '4,100 m',
    photoSrc: '',
    viewBox: '0 0 1000 1333',
    recommendedGear: [],
    routes: [],
  },
];

export function getTopoSector(id: TopoSector['id']): TopoSector {
  return toposSectors.find((sector) => sector.id === id) ?? toposSectors[0];
}
