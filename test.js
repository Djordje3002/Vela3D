import { strict as assert } from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
import { Group, Box3 } from 'three';
import { landscape, house, yard } from './model.source.js';
const read = (name) => readFileSync(name, 'utf8');
const html = read('index.html'),
  css = read('style.css'),
  app = read('app.js');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(new Set(ids).size, ids.length);
for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (link.startsWith('#')) assert(ids.includes(link.slice(1)), link);
  else assert(existsSync(link), link);
}
for (const [, file] of css.matchAll(/url\(([a-z][\w.-]+)\)/g)) assert(existsSync(file), file);
for (const [, id] of app.matchAll(/\$\('([\w-]+)'\)/g))
  assert(ids.includes(id) || app.includes('id="' + id + '"'), id);
const site = new Group();
landscape(site);
assert(site.children.length > 0);
const signatures = new Set();
for (let a = 0; a < 3; a++)
  for (let b = 0; b < 3; b++)
    for (let c = 0; c < 3; c++)
      for (let d = 0; d < 3; d++) {
        const layer = new Group(),
          config = [a, b, c, d];
        house(layer, config);
        yard(layer, config);
        const bounds = new Box3().setFromObject(layer);
        assert(bounds.min.x >= -7.51 && bounds.max.x <= 7.51);
        assert(bounds.min.z >= -5.41 && bounds.max.z <= 5.41);
        assert(bounds.max.y > 3 && bounds.max.y < 7);
        let fingerprint = '';
        for (const part of layer.children) {
          const matrix = part.instanceMatrix.array,
            color = part.instanceColor.array;
          assert(matrix.every(Number.isFinite) && color.every(Number.isFinite));
          fingerprint += matrix.toString() + color.toString();
          part.dispose();
        }
        signatures.add(fingerprint);
      }
assert.equal(signatures.size, 81);
console.log(
  'Local references, section IDs, finite geometry, lot boundaries and 81 distinct design variants passed.',
);
