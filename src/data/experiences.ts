/**
 * Experience Catalog Data
 *
 * Single source of truth for all experience data.
 * Keep data separate from UI per spec 04 §83.
 * Price status: 'verified' | 'unverified' | 'pending' | 'not-applicable'
 */

import type { Locale } from '../i18n/types';

export type PriceStatus = 'verified' | 'unverified' | 'pending' | 'not-applicable';
export type Category = 'escalada' | 'trekking' | 'hospedaje' | 'gimnasio' | 'eventos';
export type Location = 'pachar' | 'pitumarca' | 'pumahuanca' | 'urubamba' | 'valle-sagrado';
export type Duration = 'medio-dia' | 'dia-completo' | '2d1n' | 'flexible';
export type ServiceMode = 'compartido' | 'privado' | 'individual' | 'grupo';

export interface ExperiencePrice {
  amount: number;
  currency: 'PEN' | 'USD';
  unit: 'persona' | 'grupo' | 'habitacion' | 'pase' | 'mes';
  status: PriceStatus;
  includesIgv?: boolean;
  note?: string;
}

export interface ExperienceTranslation {
  name: string;
  shortDescription: string;
  longDescription?: string;
  locationLabel: string;
  ctaText: string;
  includes?: string[];
  excludes?: string[];
  recommendations?: string[];
}

export interface Experience {
  id: string;
  category: Category;
  name: string;
  shortDescription: string;
  longDescription?: string;
  location: Location;
  locationLabel: string;
  duration: Duration;
  durationLabel: string;
  altitude?: number; // meters
  difficulty?: string; // only if validated by operator
  serviceMode: ServiceMode[];
  serviceModeLabel: string;
  price: ExperiencePrice | null;
  capacity: { min: number; max: number };
  includes: string[];
  excludes: string[];
  recommendations: string[];
  image?: {
    src: string;
    alt: string;
    focalPoint?: { x: number; y: number };
  };
  gallery?: string[];
  ctaText: 'Ver experiencia' | 'Consultar' | 'Reservar' | 'Consultar disponibilidad' | 'Ver pases y clases' | 'Próximamente';
  inquiryUrl?: string; // Legacy field — internal contact URLs are generated with experienceContactUrl()
  publicationStatus: 'published' | 'draft' | 'coming-soon';
  tags: string[];
  translations?: Partial<Record<Exclude<Locale, 'es'>, ExperienceTranslation>>;
}

// Location labels for UI
export const locationLabels: Record<Location, string> = {
  pachar: 'Pachar, Urubamba',
  pitumarca: 'Pitumarca, Cusco',
  pumahuanca: 'Pumahuanca, Urubamba',
  urubamba: 'Urubamba',
  'valle-sagrado': 'Valle Sagrado',
};

// Duration labels
export const durationLabels: Record<Duration, string> = {
  'medio-dia': 'Medio día',
  'dia-completo': 'Día completo',
  '2d1n': '2 días / 1 noche',
  flexible: 'Flexible',
};

// Category labels
export const categoryLabels: Record<Category, string> = {
  escalada: 'Escalada',
  trekking: 'Trekking / Boulder',
  hospedaje: 'Hospedaje',
  gimnasio: 'Gimnasio',
  eventos: 'Eventos',
};

// Service mode labels
export const serviceModeLabels: Record<ServiceMode, string> = {
  compartido: 'Compartido',
  privado: 'Privado',
  individual: 'Individual',
  grupo: 'Grupo',
};

// Difficulty labels (only use if validated)
export const difficultyLabels = {
  principiante: 'Principiante',
  intermedio: 'Intermedio',
  avanzado: 'Avanzado',
  experto: 'Experto',
} as const;

/**
 * Initial Experience Catalog
 *
 * Data sourced from 03-content-and-data.md.
 * Prices for Pachar and Pitumarca are NOT published (status: 'unverified').
 * Pumahuanca prices are marked unverified until client reconfirms.
 * Gym prices are verified per client communication.
 */
export const experiences: Experience[] = [
  {
    id: 'escalada-pachar',
    category: 'escalada',
    name: 'Escalada Deportiva en Pachar',
    shortDescription: 'Descubre la escalada deportiva en roca en uno de los sectores del Valle Sagrado. Una experiencia guiada para conocer la roca local.',
    longDescription: 'Sector de escalada deportiva en Pachar, Urubamba, a 2,824 m.s.n.m. Servicio desde/hasta Urubamba. Horario orientativo 08:00–13:00. Caminata corta al sector. Grupo máximo 5 personas. Duración variable: 4h (1–3 pax), 5h (4 pax), 6h (5 pax). Incluye guía principal, asistente, transporte, equipo deportivo, arnés, casco, magnesio, botiquín; snack según modalidad. Alquiler de zapatos S/15 (confirmar aplicación).',
    location: 'pachar',
    locationLabel: 'Pachar, Urubamba',
    duration: 'medio-dia',
    durationLabel: 'Medio día',
    altitude: 2824,
    // difficulty: not validated by operator - omit per spec
    serviceMode: ['compartido', 'privado'],
    serviceModeLabel: 'Compartido / Privado',
    price: {
      amount: 0,
      currency: 'PEN',
      unit: 'persona',
      status: 'unverified',
      note: 'Tabla de precios pendiente de validación. No publicar precios ambiguos.',
    },
    capacity: { min: 1, max: 5 },
    includes: [
      'Guía principal certificado',
      'Asistente de guía (según grupo)',
      'Transporte ida/vuelta desde Urubamba',
      'Equipo deportivo completo (arnés, casco, magnesio)',
      'Botiquín de primeros auxilios',
      'Snack (según modalidad)',
    ],
    excludes: [
      'Zapatos de escalada (alquiler S/15 - confirmar)',
      'Seguro de viaje personal',
      'Propinas',
    ],
    recommendations: [
      'Mochila pequeña (20-30L)',
      'Calzado cómodo para aproximación',
      'Sombrero/gorra y bloqueador solar',
      'Repelente de insectos',
      'Abrigo/impermeable',
      'Snacks personales y agua',
      'Efectivo para extras',
      'Respetar senderos, flora, fauna y normas del parque',
    ],
    image: {
      src: '/images/experiences/pachar/pachar-1.webp',
      alt: 'Escalador en ruta deportiva en Pachar, paredes de roca caliza en el Valle Sagrado',
      focalPoint: { x: 0.5, y: 0.35 },
    },
    gallery: [
      '/images/experiences/pachar/pachar-1.webp',
      '/images/experiences/pachar/pachar-2.webp',
      '/images/experiences/pachar/pachar-3.webp',
      '/images/experiences/pachar/pachar-4.webp',
      '/images/experiences/pachar/pachar-5.webp',
    ],
    ctaText: 'Consultar',
    publicationStatus: 'published',
    tags: ['escalada-deportiva', 'valle-sagrado', 'grupo-reducido', 'guiado'],
    translations: {
      en: {
        name: 'Sport Climbing in Pachar',
        shortDescription:
          "Discover sport climbing on rock in one of the Sacred Valley's sectors. A guided experience to get to know the local rock.",
        longDescription:
          'Sport climbing sector in Pachar, Urubamba, at 2,824 m.a.s.l. Service from/to Urubamba. Approximate schedule 08:00–13:00. Short walk to the sector. Maximum group of 5 people. Variable duration: 4h (1–3 pax), 5h (4 pax), 6h (5 pax). Includes lead guide, assistant, transport, sport gear, harness, helmet, chalk and first-aid kit; snack depending on the option. Climbing shoe rental S/15 (confirm).',
        locationLabel: 'Pachar, Urubamba',
        ctaText: 'Inquire',
        includes: [
          'Certified lead guide',
          'Assistant guide (depending on group)',
          'Round-trip transport from Urubamba',
          'Full sport gear (harness, helmet, chalk)',
          'First-aid kit',
          'Snack (depending on option)',
        ],
        excludes: ['Climbing shoes (rental S/15 - confirm)', 'Personal travel insurance', 'Tips'],
        recommendations: [
          'Small backpack (20-30L)',
          'Comfortable approach shoes',
          'Hat and sunscreen',
          'Insect repellent',
          'Warm layer/rain jacket',
          'Personal snacks and water',
          'Cash for extras',
          'Respect trails, flora, fauna and park rules',
        ],
      },
      fr: {
        name: 'Escalade Sportive à Pachar',
        shortDescription:
          "Découvrez l'escalade sportive sur roche dans l'un des secteurs de la Vallée Sacrée. Une expérience guidée pour découvrir le rocher local.",
        longDescription:
          'Secteur d’escalade sportive à Pachar, Urubamba, à 2 824 m d’altitude. Service depuis/vers Urubamba. Horaire indicatif 08:00–13:00. Courte marche jusqu’au secteur. Groupe de 5 personnes maximum. Durée variable : 4 h (1–3 pers.), 5 h (4 pers.), 6 h (5 pers.). Comprend guide principal, assistant, transport, matériel sportif, baudrier, casque, magnésie et trousse de secours ; collation selon la formule. Location de chaussons S/15 (à confirmer).',
        locationLabel: 'Pachar, Urubamba',
        ctaText: 'Demander',
        includes: [
          'Guide principal certifié',
          'Guide assistant (selon le groupe)',
          'Transport aller/retour depuis Urubamba',
          'Matériel sportif complet (baudrier, casque, magnésie)',
          'Trousse de premiers secours',
          'Collation (selon la formule)',
        ],
        excludes: ['Chaussons d’escalade (location S/15 - à confirmer)', 'Assurance voyage personnelle', 'Pourboires'],
        recommendations: [
          'Petit sac à dos (20-30L)',
          'Chaussures confortables pour l’approche',
          'Chapeau et crème solaire',
          'Anti-moustiques',
          'Couche chaude/veste de pluie',
          'Collations personnelles et eau',
          'Espèces pour les extras',
          'Respect des sentiers, de la flore, de la faune et des règles du parc',
        ],
      },
    },
  },
  {
    id: 'escalada-pitumarca',
    category: 'escalada',
    name: 'Escalada Deportiva en Pitumarca',
    shortDescription: 'Una jornada de escalada sobre caliza en el sector Ch\'aqo Wayllasqa, rodeado de paisaje andino.',
    longDescription: 'Sector Ch\'aqo Wayllasqa, Pitumarca, Cusco, a 4,200 m.s.n.m. Roca caliza. Salida desde/hasta Urubamba. Horario 05:00–21:00 (regreso 20:30–21:00). Desayuno en ruta, caminata corta, escalada, almuerzo y segunda sesión. Grupo máximo 5 personas. Reserva mínima 15 días de anticipación. Incluye guía principal, asistente, transporte, equipo, arnés, casco, magnesio, botiquín, almuerzo comunitario; desayuno/snacks según modalidad. Alquiler zapatos S/15.',
    location: 'pitumarca',
    locationLabel: 'Pitumarca, Cusco',
    duration: 'dia-completo',
    durationLabel: 'Día completo',
    altitude: 4200,
    serviceMode: ['compartido', 'privado'],
    serviceModeLabel: 'Compartido / Privado',
    price: {
      amount: 0,
      currency: 'PEN',
      unit: 'persona',
      status: 'unverified',
      note: 'Tabla de precios pendiente de validación. Valores en USD y soles mezclados sin claridad.',
    },
    capacity: { min: 1, max: 5 },
    includes: [
      'Guía principal de montaña',
      'Asistente de guía',
      'Transporte ida/vuelta desde Urubamba',
      'Equipo de escalada (arnés, casco, magnesio)',
      'Botiquín',
      'Almuerzo comunitario',
      'Desayuno/snacks (según modalidad)',
    ],
    excludes: [
      'Zapatos de escalada (alquiler S/15 - confirmar)',
      'Seguro de viaje personal',
      'Propinas',
      'Gastos no especificados',
    ],
    recommendations: [
      'Mochila 30-40L',
      'Calzado de trekking',
      'Ropa por capas (frío intenso a 4200m)',
      'Sombrero, bloqueador, repelente',
      'Abrigo impermeable',
      'Snacks y agua (mínimo 2L)',
      'Efectivo',
      'Respeto del entorno andino',
    ],
    image: {
      src: '/images/experiences/pitumarca/pitumarca-1.webp',
      alt: 'Paredes de caliza en Ch\'aqo Wayllasqa, Pitumarca, paisaje andino a 4200m',
      focalPoint: { x: 0.5, y: 0.4 },
    },
    gallery: [
      '/images/experiences/pitumarca/pitumarca-1.webp',
      '/images/experiences/pitumarca/pitumarca-2.webp',
      '/images/experiences/pitumarca/pitumarca-3.webp',
      '/images/experiences/pitumarca/pitumarca-4.webp',
      '/images/experiences/pitumarca/pitumarca-5.webp',
    ],
    ctaText: 'Consultar',
    publicationStatus: 'published',
    tags: ['escalada-deportiva', 'caliza', 'alta-montana', 'jornada-completa'],
    translations: {
      en: {
        name: 'Sport Climbing in Pitumarca',
        shortDescription:
          "A climbing day on limestone at the Ch'aqo Wayllasqa sector, surrounded by Andean scenery.",
        longDescription:
          "Ch'aqo Wayllasqa sector, Pitumarca, Cusco, at 4,200 m.a.s.l. Limestone rock. Departure from/to Urubamba. Schedule 05:00–21:00 (return 20:30–21:00). Breakfast en route, short walk, climbing, lunch and a second session. Maximum group of 5 people. Minimum booking 15 days in advance. Includes lead guide, assistant, transport, gear, harness, helmet, chalk, first-aid kit and community lunch; breakfast/snacks depending on the option. Climbing shoe rental S/15.",
        locationLabel: 'Pitumarca, Cusco',
        ctaText: 'Inquire',
        includes: [
          'Lead mountain guide',
          'Assistant guide',
          'Round-trip transport from Urubamba',
          'Climbing gear (harness, helmet, chalk)',
          'First-aid kit',
          'Community lunch',
          'Breakfast/snacks (depending on option)',
        ],
        excludes: [
          'Climbing shoes (rental S/15 - confirm)',
          'Personal travel insurance',
          'Tips',
          'Unspecified expenses',
        ],
        recommendations: [
          'Backpack 30-40L',
          'Trekking shoes',
          'Layered clothing (intense cold at 4200m)',
          'Hat, sunscreen, insect repellent',
          'Waterproof warm layer',
          'Snacks and water (at least 2L)',
          'Cash',
          'Respect for the Andean environment',
        ],
      },
      fr: {
        name: 'Escalade Sportive à Pitumarca',
        shortDescription:
          'Une journée d’escalade sur calcaire dans le secteur Ch’aqo Wayllasqa, entouré de paysages andins.',
        longDescription:
          'Secteur Ch’aqo Wayllasqa, Pitumarca, Cusco, à 4 200 m d’altitude. Roche calcaire. Départ depuis/vers Urubamba. Horaire 05:00–21:00 (retour 20:30–21:00). Petit-déjeuner en route, courte marche, escalade, déjeuner et seconde session. Groupe de 5 personnes maximum. Réservation minimum 15 jours à l’avance. Comprend guide principal, assistant, transport, matériel, baudrier, casque, magnésie, trousse de secours et déjeuner communautaire ; petit-déjeuner/collations selon la formule. Location de chaussons S/15.',
        locationLabel: 'Pitumarca, Cusco',
        ctaText: 'Demander',
        includes: [
          'Guide de montagne principal',
          'Guide assistant',
          'Transport aller/retour depuis Urubamba',
          'Matériel d’escalade (baudrier, casque, magnésie)',
          'Trousse de premiers secours',
          'Déjeuner communautaire',
          'Petit-déjeuner/collations (selon la formule)',
        ],
        excludes: [
          'Chaussons d’escalade (location S/15 - à confirmer)',
          'Assurance voyage personnelle',
          'Pourboires',
          'Dépenses non précisées',
        ],
        recommendations: [
          'Sac à dos 30-40L',
          'Chaussures de trekking',
          'Vêtements en couches (froid intense à 4200 m)',
          'Chapeau, crème solaire, anti-moustiques',
          'Couche chaude imperméable',
          'Collations et eau (minimum 2L)',
          'Espèces',
          'Respect de l’environnement andin',
        ],
      },
    },
  },
  // {
  //   id: 'trekking-pumahuanca',
  //   category: 'trekking',
  //   name: 'Trekking, Boulder y Banya en Pumahuanca (2D/1N)',
  //   shortDescription: 'Dos días de trekking, boulder y campamento en las montañas de Pumahuanca con sauna andino.',
  //   longDescription: 'Sector Pumahuanca, Urubamba, a 4,100 m.s.n.m. Día 1: recojo 07:00, traslado a Chupani, ascenso ~3h, boulder, almuerzo, banya/sauna, cena. Día 2: desayuno 08:00, escalada hasta mediodía, retorno a Urubamba. Modalidad: servicio privado completo. Incluye transporte, banya/sauna, boulder, crashpad, 1 almuerzo, 1 cena, 1 desayuno, equipo de campamento, botiquín, aceites esenciales, guía de montaña, guía de escalada, porteador, mulas y arriero. No incluye saco de dormir.',
  //   location: 'pumahuanca',
  //   locationLabel: 'Pumahuanca, Urubamba',
  //   duration: '2d1n',
  //   durationLabel: '2 días / 1 noche',
  //   altitude: 4100,
  //   serviceMode: ['privado'],
  //   serviceModeLabel: 'Privado',
  //   price: {
  //     amount: 0,
  //     currency: 'USD',
  //     unit: 'persona',
  //     status: 'unverified',
  //     note: 'Precios indicados en USD sin IGV: 1 pax $380, 2 pax $230 c/u, 3 pax $180 c/u, 4 pax $150 c/u. Confirmar vigencia con cliente antes de publicar.',
  //   },
  //   capacity: { min: 1, max: 4 },
  //   includes: [
  //     'Transporte completo',
  //     'Banya / sauna andino',
  //     'Sesiones de boulder con crashpad',
  //     '1 almuerzo, 1 cena, 1 desayuno',
  //     'Equipo de campamento completo',
  //     'Botiquín y aceites esenciales',
  //     'Guía de montaña + guía de escalada',
  //     'Porteador, mulas y arriero',
  //   ],
  //   excludes: [
  //     'Saco de dormir (confort -15°C requerido)',
  //     'Equipo personal (ver lista completa)',
  //     'Seguro de viaje',
  //     'Propinas',
  //   ],
  //   recommendations: [
  //     'Ropa por capas (imprescindible)',
  //     'Medias de trekking',
  //     'Short/ropa de baño (para banya)',
  //     'Lentes de sol',
  //     'Gorra/sombrero',
  //     'Frontal con pilas',
  //     'Protector solar',
  //     'Termo mínimo 1L',
  //     'Toalla',
  //     'Sandalias',
  //     'Mochila 60L',
  //     'Saco de dormir confort -15°C (imprescindible)',
  //     'Colchoneta',
  //     'Bastones',
  //     'Botiquín personal',
  //   ],
  //   image: {
  //     src: '/images/experiences/pumahuanca.webp',
  //     alt: 'Campamento en Pumahuanca con montañas andinas, banya y tienda de campaña al atardecer',
  //     focalPoint: { x: 0.5, y: 0.5 },
  //   },
  //   ctaText: 'Consultar',
  //   publicationStatus: 'published',
  //   tags: ['trekking', 'boulder', 'campamento', 'banya', '2d1n', 'privado'],
  // },
  // Hostal - placeholder entry for section linking
  {
    id: 'hostal-urubamba',
    category: 'hospedaje',
    name: 'Hostal Tepuy Urubamba',
    shortDescription: 'Alojamiento en el corazón del Valle Sagrado. Comodidad y limpieza en un espacio lleno de paz y tranquilidad',
    longDescription: 'Habitaciones privadas con cama king o camas dobles, baño privado, WiFi y áreas comunes. Un espacio tranquilo en Urubamba para descansar después de un día en la montaña y explorar el Valle Sagrado.',
    location: 'urubamba',
    locationLabel: 'Urubamba, Valle Sagrado',
    duration: 'flexible',
    durationLabel: 'Por noche',
    serviceMode: ['individual'],
    serviceModeLabel: 'Por habitación',
    price: {
      amount: 140,
      currency: 'PEN',
      unit: 'habitacion',
      status: 'unverified',
      note: 'Tarifa referencial por habitación y noche.',
    },
    capacity: { min: 1, max: 5 },
    includes: [
      'Alojamiento en habitación privada',
      'Baño privado',
      'WiFi',
      'Áreas comunes',
    ],
    excludes: [
      'Desayuno',
      'Transporte',
    ],
    recommendations: [
      'Reservar con anticipación',
      'Consultar disponibilidad y políticas',
    ],
    image: {
      src: '/images/experiences/hostal/hostal-1.webp',
      alt: 'Habitación del hostal Tepuy en Urubamba, Valle Sagrado',
      focalPoint: { x: 0.5, y: 0.5 },
    },
    gallery: [
      '/images/experiences/hostal/hostal-1.webp',
      '/images/experiences/hostal/hostal-2.webp',
      '/images/experiences/hostal/hostal-3.webp',
      '/images/experiences/hostal/hostal-4.webp',
    ],
    ctaText: 'Consultar disponibilidad',
    publicationStatus: 'published',
    tags: ['hospedaje', 'valle-sagrado', 'urubamba'],
    translations: {
      en: {
        name: 'Hostal Tepuy Urubamba',
        shortDescription:
          'Lodging in the heart of the Sacred Valley. Comfort and cleanliness in a space full of peace and tranquility.',
        longDescription:
          'Private rooms with a king bed or double beds, private bathroom, WiFi and common areas. A quiet space in Urubamba to rest after a day in the mountains and explore the Sacred Valley.',
        locationLabel: 'Urubamba, Sacred Valley',
        ctaText: 'Check availability',
        includes: ['Private room accommodation', 'Private bathroom', 'WiFi', 'Common areas'],
        excludes: ['Breakfast', 'Transport'],
        recommendations: ['Book in advance', 'Ask about availability and policies'],
      },
      fr: {
        name: 'Hostal Tepuy Urubamba',
        shortDescription:
          'Hébergement au cœur de la Vallée Sacrée. Confort et propreté dans un espace plein de paix et de tranquillité.',
        longDescription:
          'Chambres privées avec lit king ou lits doubles, salle de bain privée, WiFi et espaces communs. Un espace calme à Urubamba pour se reposer après une journée en montagne et explorer la Vallée Sacrée.',
        locationLabel: 'Urubamba, Vallée Sacrée',
        ctaText: 'Vérifier la disponibilité',
        includes: ['Hébergement en chambre privée', 'Salle de bain privée', 'WiFi', 'Espaces communs'],
        excludes: ['Petit-déjeuner', 'Transport'],
        recommendations: ['Réserver à l’avance', 'Demander la disponibilité et les conditions'],
      },
    },
  },
  // Gimnasio - placeholder entry for section linking
  {
    id: 'gimnasio-escalada',
    category: 'gimnasio',
    name: 'Gimnasio de Escalada Tepuy',
    shortDescription: 'Pases diarios, membresías y clases de escalada para todas las edades y niveles.',
    longDescription: 'Pase diario: adulto S/20, niños S/15. Membresía 10 pases: S/100 (válida 1 mes). Membresía mensual: S/150. Clases mensuales (1, 2 o 3 veces/semana): desde S/150. Alquiler: zapatos S/8, arnés S/20, casco S/20. Actividades: clases, pases libres, membresías, maratones, día de chicas, integración familiar, cumpleaños y talleres.',
    location: 'urubamba',
    locationLabel: 'Urubamba, Valle Sagrado',
    duration: 'flexible',
    durationLabel: 'Flexible',
    serviceMode: ['individual', 'grupo'],
    serviceModeLabel: 'Individual / Grupo',
    price: {
      amount: 20,
      currency: 'PEN',
      unit: 'pase',
      status: 'verified',
      includesIgv: true,
    },
    capacity: { min: 1, max: 20 },
    includes: [
      'Acceso a muros de boulder y vía',
      'Zona de entrenamiento',
      'Vestidores y baños',
    ],
    excludes: [
      'Alquiler de equipo (zapatos S/8, arnés S/20, casco S/20)',
      'Clases guiadas (costo adicional)',
    ],
    recommendations: [
      'Ropa deportiva cómoda',
      'Botella de agua',
      'Toalla',
    ],
    image: {
      src: '/media/gimnasio/gym-wall.jpg',
      alt: 'Escaladoras en el muro del Gimnasio Tepuy en Urubamba',
      focalPoint: { x: 0.5, y: 0.5 },
    },
    gallery: [
      '/media/gimnasio/gym-wall.jpg',
      '/media/gimnasio/gym-kids.jpg',
      '/media/gimnasio/gym-boulder.jpg',
      '/media/gimnasio/gym-community.jpg',
    ],
    ctaText: 'Ver pases y clases',
    publicationStatus: 'published',
    tags: ['gimnasio', 'boulder', 'clases', 'membresias', 'urubamba'],
    translations: {
      en: {
        name: 'Tepuy Climbing Gym',
        shortDescription:
          'Day passes, memberships and climbing classes for all ages and levels.',
        longDescription:
          'Day pass: adult S/20, kids S/15. 10-pass membership: S/100 (valid 1 month). Monthly membership: S/150. Monthly classes (1, 2 or 3 times/week): from S/150. Rental: shoes S/8, harness S/20, helmet S/20. Activities: classes, open passes, memberships, marathons, girls’ day, family integration, birthdays and workshops.',
        locationLabel: 'Urubamba, Sacred Valley',
        ctaText: 'View passes & classes',
        includes: ['Access to boulder and rope walls', 'Training area', 'Changing rooms and bathrooms'],
        excludes: ['Gear rental (shoes S/8, harness S/20, helmet S/20)', 'Guided classes (extra cost)'],
        recommendations: ['Comfortable sportswear', 'Water bottle', 'Towel'],
      },
      fr: {
        name: 'Salle d’Escalade Tepuy',
        shortDescription:
          'Passes journaliers, abonnements et cours d’escalade pour tous les âges et niveaux.',
        longDescription:
          'Pass journalier : adulte S/20, enfants S/15. Abonnement 10 passes : S/100 (valable 1 mois). Abonnement mensuel : S/150. Cours mensuels (1, 2 ou 3 fois/semaine) : à partir de S/150. Location : chaussons S/8, baudrier S/20, casque S/20. Activités : cours, passes libres, abonnements, marathons, journée des filles, intégration familiale, anniversaires et ateliers.',
        locationLabel: 'Urubamba, Vallée Sacrée',
        ctaText: 'Voir les passes et cours',
        includes: ['Accès aux murs de bloc et de voie', 'Espace d’entraînement', 'Vestiaires et sanitaires'],
        excludes: ['Location de matériel (chaussons S/8, baudrier S/20, casque S/20)', 'Cours guidés (supplément)'],
        recommendations: ['Tenue de sport confortable', 'Bouteille d’eau', 'Serviette'],
      },
    },
  },
  // Eventos - placeholder
  {
    id: 'eventos-2025',
    category: 'eventos',
    name: 'Eventos y Comunidad',
    shortDescription: 'Maratones, día de chicas, integración familiar, cumpleaños y talleres. Calendario 2027 por confirmar.',
    longDescription: 'Actividades comunitarias: maratones de escalada, día de chicas, integración/familia, cumpleaños, talleres. Calendario de eventos 2027 pendiente de confirmación.',
    location: 'urubamba',
    locationLabel: 'Urubamba, Valle Sagrado',
    duration: 'flexible',
    durationLabel: 'Variable',
    serviceMode: ['grupo'],
    serviceModeLabel: 'Grupo',
    price: null,
    capacity: { min: 5, max: 30 },
    includes: [],
    excludes: [],
    recommendations: [],
    image: {
      src: '/images/experiences/eventos.webp',
      alt: 'Grupo de escaladores en evento comunitario en el gimnasio Tepuy',
      focalPoint: { x: 0.5, y: 0.5 },
    },
    ctaText: 'Próximamente',
    publicationStatus: 'coming-soon',
    tags: ['comunidad', 'eventos', 'maratones', 'talleres'],
    translations: {
      en: {
        name: 'Events & Community',
        shortDescription:
          'Marathons, girls’ day, family integration, birthdays and workshops. 2027 calendar to be confirmed.',
        longDescription:
          'Community activities: climbing marathons, girls’ day, family integration, birthdays, workshops. 2027 events calendar pending confirmation.',
        locationLabel: 'Urubamba, Sacred Valley',
        ctaText: 'Coming soon',
      },
      fr: {
        name: 'Événements et Communauté',
        shortDescription:
          'Marathons, journée des filles, intégration familiale, anniversaires et ateliers. Calendrier 2027 à confirmer.',
        longDescription:
          'Activités communautaires : marathons d’escalade, journée des filles, intégration familiale, anniversaires, ateliers. Calendrier des événements 2027 en attente de confirmation.',
        locationLabel: 'Urubamba, Vallée Sacrée',
        ctaText: 'Bientôt disponible',
      },
    },
  },
];

/** Devuelve los textos localizados de una experiencia. */
export function getExperienceContent(experience: Experience, lang: Locale) {
  const translated = lang === 'es' ? undefined : experience.translations?.[lang];
  return {
    name: translated?.name ?? experience.name,
    shortDescription: translated?.shortDescription ?? experience.shortDescription,
    longDescription: translated?.longDescription ?? experience.longDescription ?? '',
    locationLabel: translated?.locationLabel ?? experience.locationLabel,
    ctaText: translated?.ctaText ?? experience.ctaText,
    includes: translated?.includes ?? experience.includes,
    excludes: translated?.excludes ?? experience.excludes,
    recommendations: translated?.recommendations ?? experience.recommendations,
  };
}

/** URL interna del formulario de contacto según el tipo de experiencia. */
export function experienceContactUrl(experience: Experience, lang: Locale): string {
  if (experience.category === 'hospedaje') {
    return `/${lang}/contacto?service=accommodation&accommodationType=private`;
  }
  if (experience.category === 'gimnasio') {
    return `/${lang}/contacto?service=climbing`;
  }
  return `/${lang}/contacto?service=adventure&activity=${experience.id}`;
}

/**
 * Filter options derived from actual data
 */
export const filterOptions = {
  categories: [
    { value: 'all', label: 'Todas' },
    ...Object.entries(categoryLabels).map(([value, label]) => ({ value, label })),
  ],
  locations: [
    { value: 'all', label: 'Todas' },
    ...Object.entries(locationLabels).map(([value, label]) => ({ value, label })),
  ],
  durations: [
    { value: 'all', label: 'Todas' },
    ...Object.entries(durationLabels).map(([value, label]) => ({ value, label })),
  ],
  serviceModes: [
    { value: 'all', label: 'Todos' },
    ...Object.entries(serviceModeLabels).map(([value, label]) => ({ value, label })),
  ],
} as const;