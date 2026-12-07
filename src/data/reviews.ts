/**
 * Snapshot de reseñas públicas de Google Maps (consultado el 30/11/2026).
 * Fuente: https://maps.app.goo.gl/TXJ13j46s3g2qdm47
 *
 * Se muestran fragmentos literales y atribuidos. Al actualizar el snapshot,
 * revisar también `rating` y `reviewCount` en la ficha de Google.
 */
export interface GoogleReview {
  author: string;
  initials: string;
  text: string;
}

export const googleReviews = {
  rating: 5.0,
  reviewCount: 31,
  url: 'https://maps.app.goo.gl/TXJ13j46s3g2qdm47',
  placeName: 'Tepuy Climbing lodge',
  reviews: [
    {
      author: 'Aisha FW',
      initials: 'AF',
      text: 'I had an absolutely fantastic time at Tepuy - a beautiful, large room with a bath looking out onto open fields and mountains of the sacred valley, a home-made breakfast and access to the bouldering gym. Francesco was an incredible instructor - kind, patient, knowledgable and allround a great person to have around on a climb!',
    },
    {
      author: 'Michael May',
      initials: 'MM',
      text: 'Great wall with connecting hotel! Owner is very nice, great view of the mountains!! Went late morning, I was the only one — it wasn’t too hot either with a nice light wind. Sexto paradero is the stop in Yanahuara if you are taking a collectivo.',
    },
    {
      author: 'Chris Wedding',
      initials: 'CW',
      text: 'My teenagers and I had a great time at this gym today! Open air. Protected from the sun. Mountain views. High climbs. Cool music playing. An area to work out (kettlebells, pull-ups). Super high quality shoe rentals. Thanks to the owners Panchito and Jesus for an awesome experience.',
    },
  ] satisfies GoogleReview[],
};
