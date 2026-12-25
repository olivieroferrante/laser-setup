import { build } from 'esbuild'; import fs from 'fs';
fs.mkdirSync('dist', { recursive: true });
await build({ entryPoints: { lab: 'src/main.js' }, bundle: true, minify: true, format: 'iife', target: ['safari15.4', 'chrome100'], outdir: 'dist', loader: { '.woff2': 'dataurl' }, legalComments: 'none', logLevel: 'warning' });
fs.copyFileSync('src/index.html', 'dist/index.html');
fs.writeFileSync('dist/icon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1f262d"/><path d="M4 44H36L52 12" fill="none" stroke="#ff3b30" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 54L48 34" stroke="#eceee9" stroke-width="6" stroke-linecap="round"/><circle cx="36" cy="44" r="5" fill="#fff"/></svg>');
console.log(Object.fromEntries(fs.readdirSync('dist').map(f => [f, (fs.statSync('dist/' + f).size / 1024).toFixed(0) + ' KB'])));
