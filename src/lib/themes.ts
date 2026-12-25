/* The six Vekt themes, in the product's own order. The ONE place theme names, chassis finishes and faces
   live; their colour tokens live in src/styles/global.css (:root = Deep Ocean, the default;
   :root[data-vekt-theme="<slug>"] for the rest). The visitor's choice is stored under STORAGE_KEY and
   applied before first paint by the head script in src/layouts/Base.astro. */
export interface VektTheme {
  slug: string;
  name: string;      // the theme, the primary label
  finish: string;    // the chassis finish, sentence case (captions, alt text)
  face: string;      // the actual plugin window in this theme
  themeColor: string; // the page ground, for <meta name="theme-color">
}

export const themes: VektTheme[] = [
  { slug: 'steel-industrial',   name: 'Steel Industrial',   finish: 'Brushed gunmetal',  face: '/img/vekt-steel-industrial.jpg',   themeColor: '#111416' },
  { slug: 'ultraviolet',        name: 'Ultraviolet',        finish: 'Brushed onyx',      face: '/img/vekt-ultraviolet.jpg',        themeColor: '#090514' },
  { slug: 'deep-ocean',         name: 'Deep Ocean',         finish: 'Midnight leather',  face: '/img/vekt-deep-ocean.jpg',         themeColor: '#050b10' },
  { slug: 'art-deco',           name: 'Art Deco',           finish: 'Forest green wood', face: '/img/vekt-art-deco.jpg',           themeColor: '#07110e' },
  { slug: 'cyber-jade-circuit', name: 'Cyber Jade Circuit', finish: 'Veined quartz',     face: '/img/vekt-cyber-jade-circuit.jpg', themeColor: '#04100b' },
  { slug: 'black-white',        name: 'Black & White',      finish: 'Graphite leather',  face: '/img/vekt-black-white.jpg',        themeColor: '#0b0c0e' },
];

export const DEFAULT_THEME = 'steel-industrial';
export const STORAGE_KEY = 'alkaloid.vekt-theme';
