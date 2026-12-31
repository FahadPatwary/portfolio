// Makes how-fahad-works-moving.svg from the finished drawing.
// The shapes are not changed. They are only grouped into the four layers and
// the three pieces of yellow dashed line, so the layers can settle into place once.
// Run again if the drawing changes: node scripts/make-moving-drawing.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../src/assets/drawings/', import.meta.url);
const svg = readFileSync(new URL('how-fahad-works.svg', dir), 'utf8');
const open = svg.match(/^<svg[^>]*>/)[0];
const paths = svg.match(/<path[^>]*\/>/g);
if (paths.length !== 162) throw new Error(`Expected 162 shapes, found ${paths.length}. Check the groups below.`);

// Drawn from the bottom layer up, so each layer covers the one under it.
const groups = [
  ['layer test', 0, 58],
  ['line three', 58, 59],
  ['layer build', 59, 81],
  ['line two', 81, 82],
  ['layer design', 82, 107],
  ['line one', 107, 108],
  ['layer listen', 108, 162],
];
const css = `
@media (prefers-reduced-motion: no-preference) {
  .layer { animation: settle .55s cubic-bezier(.2,.7,.2,1) both }
  .design { animation-delay: .17s }
  .build { animation-delay: .34s }
  .test { animation-delay: .51s }
  .line { animation: draw .28s linear both }
  .one { animation-delay: .36s }
  .two { animation-delay: .64s }
  .three { animation-delay: .92s }
}
@keyframes settle { from { opacity: 0; transform: translateY(-36px) } }
@keyframes draw { from { clip-path: inset(0 -4px 100% -4px) } to { clip-path: inset(0 -4px 0 -4px) } }
`;
const body = groups.map(([name, a, b]) => `<g class='${name}'>${paths.slice(a, b).join('')}</g>`).join('\n');
writeFileSync(new URL('how-fahad-works-moving.svg', dir), `${open}<style>${css}</style>\n${body}\n</svg>\n`);
