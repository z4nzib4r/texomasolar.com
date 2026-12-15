import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

export function photo(name: string): ImageMetadata {
  const file = files[`../assets/photos/${name}.jpg`];
  if (!file) throw new Error(`No photo named "${name}" in src/assets/photos`);
  return file.default;
}

// `rows` is how many photos sit on each desktop row; it must add up to the number of photos.
export const projectGroups = [
  {
    name: 'Commercial rooftop',
    text: 'Large rooftop arrays, inverter racks and the cable management that keeps them serviceable.',
    rows: [3, 3, 3],
    photos: [
      ['rooftop-array', 'Solar array covering a large commercial roof'],
      ['rooftop-inverter-racks', 'String inverters mounted on orange steel racks on a rooftop'],
      ['rooftop-wall-risers', 'Six bundled cable risers climbing a white rooftop wall'],
      ['rooftop-inverters-close', 'Close view of rooftop inverters with bundled red and black wiring'],
      ['rooftop-inverter-run', 'Cable run between rows of panels and a bank of rooftop inverters'],
      ['rooftop-cable-tray', 'Cable trays leading to a group of rooftop inverters'],
      ['rooftop-conduit', 'Conduit bank and inverters along a rooftop edge'],
      ['rooftop-wall-drop', 'Cable drops on a rooftop wall feeding an inverter rack'],
      ['rooftop-tray-layout', 'Wire basket tray laid out across a roof before cabling'],
    ],
  },
  {
    name: 'Ground mount',
    text: 'Inverter racking, string wiring and conduit for arrays in the field.',
    rows: [2, 3],
    photos: [
      ['ground-inverter-line', 'Long row of string inverters being installed beside a solar field'],
      ['ground-mount-mountains', 'Ground mount solar rows with snow-covered mountains behind'],
      ['ground-string-inverter', 'Open string inverter wired beneath a ground mount array'],
      ['ground-inverter-racks', 'Rows of racked inverters on a graded site under a blue sky'],
      ['ground-conduit-risers', 'Cables entering a row of conduit risers beside a solar array'],
    ],
  },
  {
    name: 'Terminations and switchgear',
    text: 'Transformer, switchgear and inverter connections, phase-marked and dressed.',
    rows: [3, 4],
    photos: [
      ['transformer-secondary', 'Phase-taped cables landed on transformer terminals'],
      ['switchgear-terminations', 'Color-marked cables terminated in switchgear'],
      ['mv-elbows', 'Elbow connectors installed in a pad-mounted transformer'],
      ['inverter-terminations', 'Brown, orange and yellow conductors terminated in an inverter'],
      ['mv-transformer', 'Elbow connections and grounding inside a transformer cabinet'],
      ['switchgear-pull', 'Cables pulled into switchgear, ready for termination'],
      ['transformer-cabling', 'Cables routed up into an open transformer cabinet'],
    ],
  },
  {
    name: 'Pads and site work',
    text: 'Equipment pads from conduit rough-in and rebar through finished gear.',
    rows: [5],
    photos: [
      ['pad-rebar', 'Rebar grid and conduit stubs in a formed equipment pad'],
      ['equipment-pad', 'Finished equipment pad with switchgear and control cabinets'],
      ['pad-conduit-stubs', 'Conduit stubs set in soil inside a wooden form'],
      ['grounding-connection', 'Copper grounding conductor joined to a rod beneath rebar'],
      ['equipment-pad-wide', 'Equipment pad and weather masts beside a solar field'],
    ],
  },
] as const;
