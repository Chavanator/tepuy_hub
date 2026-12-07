import type { LocalizedText } from './types';

export interface HostelOption {
  id: 'private' | 'shared' | 'camping';
  title: LocalizedText;
  text: LocalizedText;
  price: LocalizedText;
  note: LocalizedText;
  cta: LocalizedText;
  image: string;
  query: string;
}

export const hostelOptions: HostelOption[] = [
  {
    id: 'private',
    title: { es: 'Habitaciones privadas', en: 'Private rooms', fr: 'Chambres privées' },
    text: {
      es: 'Baño privado, vista a la montaña y Wi-Fi. Un espacio tranquilo para descansar después de la escalada.',
      en: 'Private bathroom, mountain view and Wi-Fi. A quiet space to rest after climbing.',
      fr: 'Salle de bain privée, vue sur la montagne et Wi-Fi. Un espace calme pour se reposer après l’escalade.',
    },
    price: { es: 'Desde S/ 140 / noche', en: 'From S/ 140 / night', fr: 'À partir de S/ 140 / nuit' },
    note: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    cta: { es: 'Reservar habitación', en: 'Book a room', fr: 'Réserver une chambre' },
    image: '/images/experiences/hostal/hostal-1.webp',
    query: 'service=accommodation&accommodationType=private',
  },
  {
    id: 'shared',
    title: { es: 'Dormitorios compartidos', en: 'Shared dorms', fr: 'Dortoirs partagés' },
    text: {
      es: 'Camas amplias y lockers individuales para tu equipo de escalada, en un ambiente relajado.',
      en: 'Spacious beds and individual lockers for your climbing gear in a relaxed atmosphere.',
      fr: 'Lits spacieux et casiers individuels pour votre matériel d’escalade, dans une ambiance détendue.',
    },
    price: { es: 'Consultar disponibilidad', en: 'Check availability', fr: 'Vérifier la disponibilité' },
    note: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    cta: { es: 'Consultar cama', en: 'Check a bed', fr: 'Demander un lit' },
    image: '/images/experiences/hostal/hostal-2.webp',
    query: 'service=accommodation&accommodationType=shared',
  },
  {
    id: 'camping',
    title: { es: 'Zona de camping', en: 'Camping area', fr: 'Espace camping' },
    text: {
      es: 'Área verde en Urubamba con duchas calientes, cocina compartida y opción de carpa propia o alquiler.',
      en: 'Green area in Urubamba with hot showers, shared kitchen and the option of your own tent or rental.',
      fr: 'Espace vert à Urubamba avec douches chaudes, cuisine partagée et option de tente personnelle ou location.',
    },
    price: { es: 'Consultar por persona', en: 'Ask per person', fr: 'Demander par personne' },
    note: { es: 'Tarifa referencial', en: 'Reference rate', fr: 'Tarif indicatif' },
    cta: { es: 'Reservar camping', en: 'Book camping', fr: 'Réserver le camping' },
    image: '/images/home/hero-1.webp',
    query: 'service=camping',
  },
];

export const hostelAmenities: Array<{ icon: string; label: LocalizedText }> = [
  { icon: 'wifi', label: { es: 'Wi-Fi', en: 'Wi-Fi', fr: 'Wi-Fi' } },
  { icon: 'kitchen', label: { es: 'Cocina compartida', en: 'Shared kitchen', fr: 'Cuisine partagée' } },
  {
    icon: 'gear',
    label: { es: 'Guarda-equipo de escalada', en: 'Climbing gear storage', fr: 'Stockage du matériel d’escalade' },
  },
  {
    icon: 'wall',
    label: { es: 'Acceso al muro de escalada', en: 'Access to the climbing wall', fr: 'Accès au mur d’escalade' },
  },
  {
    icon: 'fire',
    label: { es: 'Fogata comunitaria', en: 'Community bonfire', fr: 'Feu de camp communautaire' },
  },
];
