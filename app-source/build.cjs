const { readFileSync, writeFileSync } = require('node:fs');
const { createHash } = require('node:crypto');
const { buildSync } = require('esbuild');
buildSync({
  entryPoints: ['app-source/src/index.tsx'],
  bundle: true,
  outfile: 'public/app/app.js',
  platform: 'browser',
  target: ['chrome100', 'safari15.4'],
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  minify: true,
  legalComments: 'eof',
});

// Keep relative URLs for Pages project paths and independent static hosting.
const html = readFileSync('app-source/index.html', 'utf8').replace(
  /\.\/(app\.js|style\.css)/g,
  (url, file) => {
    const digest = createHash('sha256').update(readFileSync('public/app/' + file)).digest('hex');
    return url + '?v=' + digest.slice(0, 12);
  }
);
writeFileSync('public/app/index.html', html);
