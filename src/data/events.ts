import type { LocalizedText } from './types';

export type EventCategory = 'upcoming' | 'community' | 'workshops' | 'rock';
export type EventStatus = 'open' | 'soon';

export interface CommunityEvent {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  dateLabel: LocalizedText;
  location: LocalizedText;
  category: EventCategory;
  status: EventStatus;
  price: LocalizedText;
  priceIsFree: boolean;
  featured?: boolean;
  image: string;
  /**
   * Fechas ISO (YYYY-MM-DD) para el calendario.
   * Se dejan vacías mientras la organización no confirme la fecha.
   * Al completarlas, el calendario de /eventos las muestra automáticamente.
   */
  startDate?: string;
  endDate?: string;
}

/** Año que muestra el calendario de actividades. */
export const eventsCalendarYear = 2027;

export const communityEvents: CommunityEvent[] = [
  {
    slug: 'temporada-2027',
    title: {
      es: 'Temporada de escalada 2027',
      en: '2027 climbing season',
      fr: 'Saison d’escalade 2027',
    },
    description: {
      es: 'Estamos preparando el calendario de salidas, talleres y encuentros para la próxima temporada. Déjanos tu interés y te avisamos primero.',
      en: 'We are preparing next season’s trips, workshops and meetups. Leave your interest and we will let you know first.',
      fr: 'Nous préparons les sorties, ateliers et rencontres de la prochaine saison. Laissez-nous votre intérêt et nous vous préviendrons en premier.',
    },
    dateLabel: { es: '2027 · fecha por confirmar', en: '2027 · date to be confirmed', fr: '2027 · date à confirmer' },
    location: { es: 'Urubamba, Valle Sagrado', en: 'Urubamba, Sacred Valley', fr: 'Urubamba, Vallée Sacrée' },
    category: 'upcoming',
    status: 'soon',
    price: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    priceIsFree: false,
    featured: true,
    image: '/media/gimnasio/gym-wall.jpg',
  },
  {
    slug: 'maraton-tepuy',
    title: { es: 'Maratón de Escalada Tepuy', en: 'Tepuy Climbing Marathon', fr: 'Marathon d’Escalade Tepuy' },
    description: {
      es: 'Un día de bloques, retos y comunidad en el gimnasio. Categorías para todos los niveles y premios para la comunidad.',
      en: 'A day of boulders, challenges and community at the gym. Categories for all levels and community prizes.',
      fr: 'Une journée de blocs, de défis et de communauté à la salle. Des catégories pour tous les niveaux et des prix communautaires.',
    },
    dateLabel: { es: 'Fecha por confirmar', en: 'Date to be confirmed', fr: 'Date à confirmer' },
    location: { es: 'Gimnasio Tepuy, Urubamba', en: 'Tepuy Gym, Urubamba', fr: 'Salle Tepuy, Urubamba' },
    category: 'community',
    status: 'soon',
    price: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    priceIsFree: false,
    image: '/media/gimnasio/gym-boulder.jpg',
  },
  {
    slug: 'dia-de-chicas',
    title: { es: 'Día de Chicas', en: 'Girls’ Day', fr: 'Journée des Filles' },
    description: {
      es: 'Sesión abierta para mujeres que escalan o quieren empezar. Comunidad, técnica y buena energía.',
      en: 'Open session for women who climb or want to start. Community, technique and good energy.',
      fr: 'Séance ouverte aux femmes qui grimpent ou veulent commencer. Communauté, technique et bonne énergie.',
    },
    dateLabel: { es: 'Actividad semanal', en: 'Weekly activity', fr: 'Activité hebdomadaire' },
    location: { es: 'Gimnasio Tepuy, Urubamba', en: 'Tepuy Gym, Urubamba', fr: 'Salle Tepuy, Urubamba' },
    category: 'community',
    status: 'open',
    price: { es: 'Entrada libre', en: 'Free entry', fr: 'Entrée libre' },
    priceIsFree: true,
    image: '/media/gimnasio/gym-community.jpg',
  },
  {
    slug: 'muro-kids',
    title: { es: 'Muro Kids y Familia', en: 'Kids’ Wall and Family', fr: 'Mur Kids et Famille' },
    description: {
      es: 'Tarde de escalada para niños y familias con acompañamiento y juegos. Una primera experiencia segura en la pared.',
      en: 'Climbing afternoon for kids and families with supervision and games. A safe first experience on the wall.',
      fr: 'Après-midi d’escalade pour enfants et familles avec accompagnement et jeux. Une première expérience sécurisée sur le mur.',
    },
    dateLabel: { es: 'Actividad semanal', en: 'Weekly activity', fr: 'Activité hebdomadaire' },
    location: { es: 'Gimnasio Tepuy, Urubamba', en: 'Tepuy Gym, Urubamba', fr: 'Salle Tepuy, Urubamba' },
    category: 'community',
    status: 'open',
    price: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    priceIsFree: false,
    image: '/media/gimnasio/gym-kids.jpg',
  },
  {
    slug: 'taller-tecnica',
    title: { es: 'Taller de técnica y seguridad', en: 'Technique and safety workshop', fr: 'Atelier technique et sécurité' },
    description: {
      es: 'Trabajo de técnica de pies, lectura de rutas y manejo de cuerdas con instructores locales.',
      en: 'Footwork, route reading and rope handling with local instructors.',
      fr: 'Technique de pieds, lecture de voies et gestion des cordes avec des instructeurs locaux.',
    },
    dateLabel: { es: 'Fecha por confirmar', en: 'Date to be confirmed', fr: 'Date à confirmer' },
    location: { es: 'Gimnasio Tepuy, Urubamba', en: 'Tepuy Gym, Urubamba', fr: 'Salle Tepuy, Urubamba' },
    category: 'workshops',
    status: 'soon',
    price: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    priceIsFree: false,
    image: '/images/experiences/pachar/pachar-3.webp',
  },
  {
    slug: 'salida-pachar',
    title: { es: 'Salida a roca: Pachar', en: 'Rock trip: Pachar', fr: 'Sortie rocher : Pachar' },
    description: {
      es: 'Jornada guiada de escalada deportiva en Pachar. Ideal para tu primera experiencia en roca.',
      en: 'Guided sport climbing day in Pachar. Ideal for your first rock experience.',
      fr: 'Journée guidée d’escalade sportive à Pachar. Idéale pour votre première expérience sur rocher.',
    },
    dateLabel: { es: 'Fecha por confirmar', en: 'Date to be confirmed', fr: 'Date à confirmer' },
    location: { es: 'Pachar, Urubamba', en: 'Pachar, Urubamba', fr: 'Pachar, Urubamba' },
    category: 'rock',
    status: 'soon',
    price: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    priceIsFree: false,
    image: '/images/experiences/pachar/pachar-1.webp',
  },
];
