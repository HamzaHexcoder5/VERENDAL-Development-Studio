/* Regenerate src/components/ui/world-map-dots.js — the dotted landmass of the
   About hero's world map.

   Run from the client folder:  node scripts/generate-world-map.mjs
   (requires the dev dependency `dotted-map`, which is only ever used here —
   nothing in the app imports it at runtime.)

   What it produces:
   1. Every land dot of dotted-map's 100-row diagonal grid, projected once
      into the map's own 800x400 equirectangular space and emitted as a
      single round-capped <path>. Each dot is "M x y L x y" — a real
      zero-length segment — because Chrome neither paints nor includes in
      getBBox a subpath that only MOVES, so a bare "M x y" renders nothing.
   2. The hub + market marker coordinates, each snapped to the nearest dot
      the path above actually emits (dotted-map's getPin snaps geographically
      but its returned pixel can miss an emitted dot by a few px — Sydney was
      4px off its dot, which left the marker floating in the ocean). The
      printed values are what About.jsx must use for MAP_HUB / MAP_MARKETS. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import DottedMap from 'dotted-map';

const here = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(here, '..');
const outFile = path.join(clientRoot, 'src', 'components', 'ui', 'world-map-dots.js');

const map = new DottedMap({ height: 100, grid: 'diagonal' });
const KX = 800 / 198;
const KY = 400 / 100;

const pts = map.getPoints();
const round = (n) => Math.round(n * 10) / 10;
let d = '';
for (const p of pts) {
  const x = round(p.x * KX);
  const y = round(p.y * KY);
  d += `M${x} ${y}L${x} ${y}`;
}

const out = `/* world-map-dots — generated from the \`dotted-map\` package.
   ${pts.length} land dots projected once
   into the map's own 800x400 equirectangular space and emitted as a single
   round-capped <path> (each dot a zero-length "M x y L x y" segment, which is
   the form Chrome actually paints), so the app ships the landmass without the
   runtime dependency and every dot shares one coordinate system with the arcs.
   Regenerate with scripts/generate-world-map.mjs if the base map changes. */
export const WORLD_MAP_VIEW_BOX = '0 0 800 400';
export const WORLD_MAP_DOTS = '${d}';
`;

fs.writeFileSync(outFile, out);
console.log('dots', pts.length, 'path chars', d.length, 'file bytes', out.length);

// Each market is pinned at the geographic CENTRE of its country (not its
// best-known coastal city), so the marker lands in the middle of the landmass
// instead of on the country's corner. The hub stays on Sialkot itself.
const pins = {
  sialkot: [32.4945, 74.5229],
  canada: [56.1304, -106.3468],
  usa: [39.8283, -98.5795],
  uk: [54.0, -2.0],
  europe: [50.0, 13.0],
  australia: [-25.2744, 133.7751],
  uae: [24.2, 54.6],
  saudi: [23.8859, 45.0792],
  singapore: [1.3521, 103.8198],
  southafrica: [-30.5595, 22.9375],
  brazil: [-14.235, -51.9253],
};
const dots = pts.map((p) => ({ x: round(p.x * KX), y: round(p.y * KY) }));
for (const [k, [lat, lng]] of Object.entries(pins)) {
  const p = map.getPin({ lat, lng });
  const px = round(p.x * KX);
  const py = round(p.y * KY);
  let best = null;
  let bd = Infinity;
  for (const dot of dots) {
    const dd = (dot.x - px) ** 2 + (dot.y - py) ** 2;
    if (dd < bd) { bd = dd; best = dot; }
  }
  console.log(
    k.padEnd(10),
    '->',
    best.x,
    best.y,
    '(snap',
    p.lat.toFixed(2),
    p.lng.toFixed(2) + ',',
    Math.sqrt(bd).toFixed(2),
    'px to nearest emitted dot)',
  );
}
