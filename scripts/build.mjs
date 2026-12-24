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
const reel = await readFile(resolve(root, 'project-reel.js'), 'utf8');
const reelImages = [...new Set([...reel.matchAll(/images\/[\w.-]+\.png/g)].map(match => match[0]))];
const allImages = [...new Set([...images, ...reelImages])];
for (const file of ['index.html', 'styles.css', 'immersive.css', 'hero-scene.css', 'site-theme.css', 'project-reel.css', 'script.js', 'hero-scene.js', 'project-reel.js', ...allImages]) {
  await copyFile(resolve(root, file), resolve(output, file));
}
const projectCount = [...reel.matchAll(/^\s*\{ title: /gm)].length;
console.log('Static site built: ' + projectCount + ' projects, ' + allImages.length + ' images, all local anchors resolved.');

