// Run from the project root with Node. No server or dependency install needed.
import { readFileSync, writeFileSync } from 'node:fs';
const read = (f) => readFileSync(f, 'utf8');
const types = { jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2' };
const files = [
  'cottesloe.jpg',
  'city-beach.jpg',
  'scarborough.jpg',
  'manrope.woff2',
  'marea-icon.svg',
  'marea.svg',
  'pool-house.jpg',
  'garden-house.jpg',
  'alfresco-house.jpg',
];
const inline = (s) =>
  files.reduce(
    (s, f) =>
      s.replaceAll(
        f,
        'data:' + types[f.split('.').pop()] + ';base64,' + readFileSync(f).toString('base64'),
      ),
    s,
  );
let html = read('index.html')
  .replace(/<link [^>]*href="style.css"[^>]*>/, () => '<style>' + read('style.css') + '</style>')
  .replace(/<script defer src="[^"]+"><\/script>/g, '');
const scripts = ['app.js', 'model.js']
  .map((f) => '<script>' + read(f).replace(/<\/script/gi, '<\\/script') + '</script>')
  .join('\n');
const notices = ['Manrope-LICENSE.txt', 'Three-LICENSE.txt'].map((f) => read(f)).join('\n');
html =
  inline(html.replace('</body>', () => scripts + '\n</body>')) +
  '\n<!--\n' +
  notices.replaceAll('--', '—') +
  '\n-->';
if (!html.includes('<style>') || html.includes('src="app.js"') || !html.includes('data:font/woff2'))
  throw Error('Missing embedded assets');
writeFileSync(process.argv[2] || 'MareaHomes.html', html);
