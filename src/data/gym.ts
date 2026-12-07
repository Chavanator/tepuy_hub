import type { LocalizedText } from './types';

export interface GymPhoto {
  src: string;
  alt: LocalizedText;
}

export interface GymRate {
  id: string;
  name: LocalizedText;
  price: string;
  from?: boolean;
  note: LocalizedText;
}

export interface GymProgram {
  title: LocalizedText;
  text: LocalizedText;
  icon: 'kids' | 'women' | 'workshop';
}

export const gymPhotos: GymPhoto[] = [
  {
    src: '/media/gimnasio/gym-kids.jpg',
    alt: {
      es: 'Niños escalando en el muro kids del gimnasio Tepuy',
      en: 'Kids climbing on the Tepuy gym kids wall',
      fr: 'Enfants grimpant sur le mur kids de la salle Tepuy',
    },
  },
  {
    src: '/media/gimnasio/gym-community.jpg',
    alt: {
      es: 'Comunidad de escaladores reunida en el gimnasio Tepuy',
      en: 'Climbing community gathered at the Tepuy gym',
      fr: 'Communauté de grimpeurs réunie à la salle Tepuy',
    },
  },
  {
    src: '/media/gimnasio/gym-boulder.jpg',
    alt: {
      es: 'Sesión de boulder y entrenamiento en el muro',
      en: 'Bouldering and training session on the wall',
      fr: 'Session de bloc et entraînement sur le mur',
    },
  },
  {
    src: '/media/gimnasio/gym-wall.jpg',
    alt: {
      es: 'Ambiente del gimnasio de escalada Tepuy en Urubamba',
      en: 'Atmosphere of the Tepuy climbing gym in Urubamba',
      fr: 'Ambiance de la salle d’escalade Tepuy à Urubamba',
    },
  },
];

export const gymRates: GymRate[] = [
  {
    id: 'diario-adulto',
    name: { es: 'Pase diario adulto', en: 'Adult day pass', fr: 'Pass journalier adulte' },
    price: 'S/ 20',
    note: {
      es: 'Acceso libre al boulder por el día',
      en: 'Full-day bouldering access',
      fr: 'Accès bloc libre pour la journée',
    },
  },
  {
    id: 'diario-ninos',
    name: { es: 'Pase diario niños', en: 'Kids day pass', fr: 'Pass journalier enfants' },
    price: 'S/ 15',
    note: {
      es: 'Menores de 12 años',
      en: 'Under 12 years old',
      fr: 'Moins de 12 ans',
    },
  },
  {
    id: '10-pases',
    name: { es: 'Membresía 10 pases', en: '10-pass membership', fr: 'Abonnement 10 passes' },
    price: 'S/ 100',
    note: { es: 'Válida por 1 mes', en: 'Valid for 1 month', fr: 'Valable 1 mois' },
  },
  {
    id: 'mensual',
    name: { es: 'Membresía mensual', en: 'Monthly membership', fr: 'Abonnement mensuel' },
    price: 'S/ 150',
    note: { es: 'Acceso ilimitado', en: 'Unlimited access', fr: 'Accès illimité' },
  },
  {
    id: 'clases',
    name: {
      es: 'Clases mensuales / guiadas',
      en: 'Monthly / guided classes',
      fr: 'Cours mensuels / guidés',
    },
    price: 'S/ 150',
    from: true,
    note: {
      es: 'Según frecuencia y nivel',
      en: 'Depending on frequency and level',
      fr: 'Selon la fréquence et le niveau',
    },
  },
];

export const gymRental = [
  {
    name: { es: 'Zapatos de escalada', en: 'Climbing shoes', fr: 'Chaussons d’escalade' },
    price: 'S/ 8',
  },
  { name: { es: 'Arnés', en: 'Harness', fr: 'Baudrier' }, price: 'S/ 20' },
  { name: { es: 'Casco', en: 'Helmet', fr: 'Casque' }, price: 'S/ 20' },
] satisfies Array<{ name: LocalizedText; price: string }>;

export const gymPrograms: GymProgram[] = [
  {
    icon: 'kids',
    title: { es: 'Muro Kids y Familia', en: 'Kids’ Wall and Family', fr: 'Mur Kids et Famille' },
    text: {
      es: 'Sesiones para niños y familias con juegos, seguridad y progresión a su ritmo.',
      en: 'Sessions for kids and families with games, safety and progression at their own pace.',
      fr: 'Séances pour enfants et familles avec jeux, sécurité et progression à leur rythme.',
    },
  },
  {
    icon: 'women',
    title: { es: 'Día de Chicas', en: 'Girls’ Day', fr: 'Journée des filles' },
    text: {
      es: 'Un espacio para mujeres que escalan o quieren empezar, con comunidad y buena energía.',
      en: 'A space for women who climb or want to start, with community and good energy.',
      fr: 'Un espace pour les femmes qui grimpent ou veulent commencer, avec communauté et bonne énergie.',
    },
  },
  {
    icon: 'workshop',
    title: { es: 'Talleres técnicos', en: 'Technical workshops', fr: 'Ateliers techniques' },
    text: {
      es: 'Técnica de pies, lectura de rutas, seguridad y entrenamiento para progresar.',
      en: 'Footwork, route reading, safety and training to progress.',
      fr: 'Technique de pieds, lecture de voies, sécurité et entraînement pour progresser.',
    },
  },
];
