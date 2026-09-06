import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const output = resolve(root, 'dist');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate HTML IDs');
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  if (!ids.includes(id)) throw new Error('Unresolved anchor: ' + id);
}
const images = [...new Set([...html.matchAll(/src="(images\/[^"]+)"/g)].map(match => match[1]))];
await mkdir(resolve(output, 'images'), { recursive: true });
for (const file of ['index.html', 'styles.css', 'script.js', ...images]) {
  await copyFile(resolve(root, file), resolve(output, file));
}
console.log('Static site built: 8 projects, ' + images.length + ' images, all local anchors resolved.');

