/** Editorial photographs in /images/editorial, saved at each of the widths below. Sources and licences: ATTRIBUTIONS.md */
export const photos = {
  'hero-architecture': { width: 1800, height: 2548, alt: 'White modernist building against a pale sky' },
  'hero-sketch': { width: 1800, height: 1200, alt: 'Hand sketching website wireframes on paper' },
  hospital: { width: 1800, height: 1960, alt: 'Glass and brick tower of a modern hospital' },
  campus: { width: 1800, height: 1440, alt: 'Central library of the Freie Universität Berlin, a German university' },
  lecture: { width: 1800, height: 1200, alt: 'Rows of wooden seats in a lecture hall' },
  pharmacy: { width: 1800, height: 1200, alt: 'Pharmacist taking medicine from a shelf' },
  workspace: { width: 1800, height: 1200, alt: 'Bright studio workspace with chairs and a reading lamp' },
  residence: { width: 1800, height: 1200, alt: 'Contemporary house clad in timber and stone' },
  journal: { width: 1800, height: 1352, alt: 'Fountain pen writing in a notebook' },
  markets: { width: 1800, height: 1200, alt: 'Candlestick chart on a screen' },
  gym: { width: 1800, height: 1348, alt: 'Dark gym with benches and weights' },
  clinic: { width: 1800, height: 1203, alt: 'Clean, bright clinic treatment room' },
  facade: { width: 1800, height: 1200, alt: 'Looking up between two glass office facades' },
  projector: { width: 1800, height: 1200, alt: 'Film projector throwing light through haze' },
  laptop: { width: 1800, height: 1199, alt: 'Laptop with code on a white desk' },
  code: { width: 1800, height: 1202, alt: 'Source code on a dark screen' },
  interface: { width: 1800, height: 2250, alt: 'Interface components on a large display, framed by plants' },
  swatches: { width: 1800, height: 2250, alt: 'Colour swatches beside a drawing tablet' },
  editing: { width: 1800, height: 1208, alt: 'Video timeline open on an editing workstation' },
} as const;

export type PhotoName = keyof typeof photos;

const widths = [640, 960, 1440];

const file = (name: PhotoName, width: number) => `/images/editorial/${name}-${width}.webp`;

export const photoSource = (name: PhotoName) => ({
  src: file(name, 960),
  srcSet: widths.map((width) => `${file(name, width)} ${width}w`).join(', '),
});
