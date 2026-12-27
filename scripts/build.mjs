import { config } from '../js/stores.js';
import { validateStores } from './validate-stores.mjs';
import { pages, renderPage } from './pages.mjs';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

validateStores(config);

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });

for (const page of pages) {
  writeFileSync('dist/' + page + '.html', renderPage(page));
}

for (const path of ['css', 'js', 'assets', '_redirects', 'robots.txt']) {
  if (existsSync(path)) cpSync(path, 'dist/' + path, { recursive: true });
}

const token = process.env.MIXPANEL_PROJECT_TOKEN?.trim();
if (token) {
  if (!/^[a-f0-9]{32}$/i.test(token)) {
    throw new Error('MIXPANEL_PROJECT_TOKEN debe ser un token de tracking válido de Mixpanel.');
  }

  cpSync('node_modules/mixpanel-browser/dist/mixpanel.umd.js', 'dist/js/mixpanel.js');
  for (const file of ['dist/index.html', 'dist/descargar.html']) {
    const page = readFileSync(file, 'utf8');
    writeFileSync(file, page.replace('<!-- hero-analytics -->', [
      '<script src="/js/mixpanel.js" defer></script>',
      `<script src="/js/hero-analytics.js" data-mixpanel-token="${token}" type="module"></script>`,
    ].join('\n')));
  }
}

console.log('Sitio estático generado en dist/');

