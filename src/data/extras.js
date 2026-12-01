import { images } from "./images.js";
import loneliness from "../assets/video/loneliness.mp4?url";
import lonelinessPoster from "../assets/video/loneliness-poster.jpg?url";
import creepy from "../assets/video/creepy-christmas.mp4?url";
import creepyPoster from "../assets/video/creepy-christmas-poster.jpg?url";
import dodgeball from "../assets/video/dodgeball.mp4?url";
import dodgeballPoster from "../assets/video/dodgeball-poster.jpg?url";
import rigFacial from "../assets/video/rig-facial.mp4?url";
import rigFacialPoster from "../assets/video/rig-facial-poster.jpg?url";

// Collage de "Por gusto": un muro en columnas donde todas las tarjetas miden lo mismo de ancho.
// El orden se lee por columnas (3 en escritorio) y cada columna abre con una categoría distinta
// (foto, stop motion, ilustración) para que ninguna domine la primera pantalla.
// rot: giro de la foto. up: desplazamiento vertical para que no queden alineadas.
// clip: fragmento corto de video (en vez de img).
export const extras = [
  {
    img: images.extraCartel,
    title: { es: "Recreación de cartel", en: "Poster recreation" },
    note: { es: "Photoshop", en: "Photoshop" },
    alt: {
      es: "Recreación de un cartel de cine: una mujer de rojo con un hacha al hombro hace el gesto de silencio frente a una pared roja.",
      en: "Recreation of a movie poster: a woman in red with an axe on her shoulder makes a hush gesture in front of a red wall.",
    },
    rot: "-2deg",
    up: "0px",
  },
  {
    clip: { src: dodgeball, poster: dodgeballPoster },
    title: { es: "Animación: dodgeball", en: "Animation: dodgeball" },
    note: { es: "Fragmento · rig de terceros", en: "Excerpt · third-party rig" },
    alt: {
      es: "Fragmento de un ejercicio de animación: un robot lanza una pelota en una cancha.",
      en: "Excerpt from an animation exercise: a robot throws a ball on a court.",
    },
    rot: "-1deg",
    up: "14px",
  },
  {
    img: images.extraVampiro,
    title: { es: "Personaje vampiro", en: "Vampire character" },
    note: { es: "Ilustración digital", en: "Digital illustration" },
    alt: {
      es: "Ilustración digital de un personaje vampiro de pelo negro, ojos rojos y sonrisa de colmillos con manchas de sangre.",
      en: "Digital illustration of a vampire character with black hair, red eyes and a fanged grin with blood splatters.",
    },
    rot: "1.5deg",
    up: "10px",
  },
  {
    img: images.extraMinimundo,
    title: { es: "Minimundo en stop motion", en: "Stop-motion miniature set" },
    note: { es: "Loneliness", en: "Loneliness" },
    alt: {
      es: "Miniatura en escala de grises de un cuarto, con un fantasma de origami y un personaje de plastilina con sombrero.",
      en: "Grayscale miniature room with an origami ghost and a clay character wearing a hat.",
    },
    rot: "1deg",
    up: "34px",
  },
  {
    img: images.extraSurreal,
    title: { es: "Fotomontaje surrealista", en: "Surreal photo composite" },
    note: { es: "Photoshop", en: "Photoshop" },
    alt: {
      es: "Fotomontaje surrealista de un gato con una lágrima, con un paisaje en llamas y agua encima.",
      en: "Surreal photo composite of a cat with a tear, overlaid with a burning landscape and water.",
    },
    rot: "1.5deg",
    up: "6px",
  },
  {
    clip: { src: rigFacial, poster: rigFacialPoster },
    title: { es: "Rig de personaje", en: "Character rig" },
    note: { es: "Maya · fragmento", en: "Maya · excerpt" },
    alt: {
      es: "Fragmento de una demostración de rigging facial: controles de ojos, boca y expresiones en un personaje 3D.",
      en: "Excerpt from a facial rigging demo: eye, mouth and expression controls on a 3D character.",
    },
    rot: "2deg",
    up: "28px",
  },
  {
    clip: { src: creepy, poster: creepyPoster },
    title: { es: "Creepy Christmas", en: "Creepy Christmas" },
    note: { es: "Stop motion · fragmento", en: "Stop motion · excerpt" },
    alt: {
      es: "Fragmento del corto de stop motion Creepy Christmas: un personaje de plastilina con un regalo en una sala navideña.",
      en: "Excerpt from the stop-motion short Creepy Christmas: a clay character carrying a gift in a Christmas living room.",
    },
    rot: "-1.5deg",
    up: "8px",
  },
  {
    img: images.extraNutria,
    title: { es: "Nutria con corbata", en: "Otter in a tie" },
    note: { es: "Ilustración digital", en: "Digital illustration" },
    alt: {
      es: "Ilustración digital de una nutria sonriente con cuello blanco y corbata roja sobre un fondo azul claro.",
      en: "Digital illustration of a smiling otter with a white collar and a red tie on a light blue background.",
    },
    rot: "-1.5deg",
    up: "40px",
  },
  {
    clip: { src: loneliness, poster: lonelinessPoster },
    title: { es: "Loneliness", en: "Loneliness" },
    note: { es: "Stop motion · fragmento", en: "Stop motion · excerpt" },
    alt: {
      es: "Fragmento del corto de stop motion Loneliness: el fantasma de origami junto al personaje en su cuarto.",
      en: "Excerpt from the stop-motion short Loneliness: the origami ghost next to the character in his room.",
    },
    rot: "-1.5deg",
    up: "12px",
  },
  {
    img: images.extraProducto,
    title: { es: "Fotografía de producto", en: "Product photography" },
    note: { es: "Photoshop", en: "Photoshop" },
    alt: {
      es: "Frasco de café soluble junto a una taza blanca humeante sobre fondo negro.",
      en: "A jar of instant coffee next to a steaming white mug on a black background.",
    },
    rot: "-1deg",
    up: "30px",
  },
];
