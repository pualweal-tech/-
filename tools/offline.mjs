// Pack Vite's production output for an offline presentation on a computer
// without Node or a web server. The regular website keeps lazy HTTP loading.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';

const assets = 'dist/assets/yj/';
const read = file => readFileSync(file, 'utf8');
const byType = { '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };
function inline(file) {
  return 'data:' + byType[extname(file)] + ';base64,' + readFileSync(assets + file).toString('base64');
}
const photos = {};
const licenses = [];
for (const name of readdirSync(assets)) {
  if (name.endsWith('.webp')) photos[name] = inline(name);
  if (name.endsWith('.txt')) licenses.push(read(assets + name));
}
const page = read('dist/index.html');
const script = /<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/;
const style = /<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/;
if (!script.test(page) || !style.test(page)) throw new Error('Check the production entry tags before packing.');
const js = read('dist/' + page.match(script)[1]).replace(/<\/script/gi, '<\\/script');
const css = read('dist/' + page.match(style)[1]).replace(/\.\.\/assets\/yj\/([\w.-]+)/g, (_, file) => inline(file));
const result = page
  .replace(/<link rel="preload"[^>]+>/g, '')
  .replace('./assets/yj/mark.svg', () => inline('mark.svg'))
  .replace(style, () => '<style>' + css + '</style>')
  .replace(script, () => '<script type="application/json" id="yujian-photos">' + JSON.stringify(photos) + '</script>\n' +
    '<script type="module">' + js + '</script>\n' +
    '<script type="text/plain" id="font-licenses">' + licenses.join('\n') + '</script>');
const output = 'dist/屿间-离线预览.html';
writeFileSync(output, result);
console.log(output, Math.round(Buffer.byteLength(result) / 1024) + ' KiB');
