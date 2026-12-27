import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export const pages = ['index', 'descargar', 'eliminar-cuenta', 'privacidad', 'terminos-y-condiciones', 'rgpd', 'contacto'];
export const footer = readFileSync('partials/footer.html', 'utf8').trim();

export function renderPage(name) {
  const html = readFileSync(name + '.html', 'utf8');
  assert.equal(html.match(/<!-- footer -->/g)?.length, 1, name + ': se requiere un marcador de footer');
  assert.doesNotMatch(html, /<footer\b/i, name + ': usar el footer compartido');
  return html.replace('<!-- footer -->', () => footer);
}
