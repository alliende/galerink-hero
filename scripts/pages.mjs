import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export const pages = ['index', 'descargar', 'eliminar-cuenta', 'privacidad', 'terminos-y-condiciones', 'rgpd', 'contacto'];
export const footer = readFileSync('partials/footer.html', 'utf8').trim();

const header = readFileSync('partials/header.html', 'utf8').trim();
const navigation = {
  index: readFileSync('partials/navigation.html', 'utf8').trim(),
  descargar: '<a class="nav-return" href="https://app.galerink.com/signin">Iniciar sesión</a>',
};
const back = '<a class="nav-return" href="/">Volver al sitio</a>';

export function renderPage(name) {
  const html = readFileSync(name + '.html', 'utf8');
  assert.equal(html.match(/<!-- footer -->/g)?.length, 1, name + ': se requiere un marcador de footer');
  assert.doesNotMatch(html, /<footer\b/i, name + ': usar el footer compartido');
  assert.equal(html.match(/<!-- header -->/g)?.length, 1, name + ': se requiere un marcador de header');
  const top = header.replace('<!-- navigation -->', () => navigation[name] ?? back);
  return html.replace('<!-- header -->', () => top).replace('<!-- footer -->', () => footer);
}
