import { config } from '../js/stores.js';
import { validateStores } from './validate-stores.mjs';
import { pages, footer, renderPage } from "./pages.mjs";
import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

validateStores(config);

const read = (path) => readFileSync(path, "utf8");
const hero = renderPage("index");
const routes = pages.filter((name) => !["index", "descargar"].includes(name));
const signin = "https://app.galerink.com/signin";

for (const file of [
  "assets/boda.webp",
  "assets/second.webp",
  "assets/eventos.webp",
  "assets/og-galerink.png",
  "js/contact.js",
  "js/site.js",
  "js/hero-analytics.js",
  "css/landing.css",
]) {
  assert.ok(existsSync(file), "Falta " + file);
}

for (const [, id] of footer.matchAll(/href="\/#([^"]+)"/g)) {
  assert.ok(hero.includes('id="' + id + '"'), "Destino de footer inexistente: " + id);
}
for (const route of pages) {
  const html = renderPage(route);
  assert.match(html, /<html\b/);
  assert.match(html, /<title>/);
  assert.match(html, /name="description"/);
  assert.doesNotMatch(html, /propuesta visual de landing|generado por ia|Latinoamérica/i);
  assert.equal(html.match(/<header class="site-head"/g)?.length, 1);
  assert.ok(html.includes('href="/css/tokens.css"'));
  assert.ok(html.includes('href="/css/header.css"'));
  assert.ok(html.includes('src="/assets/landing/logo.png"'));
  if (route !== "index") {
    assert.ok(html.includes(route === "descargar" ? '>Iniciar sesión</a>' : '>Volver al sitio</a>'));
  }
  assert.equal(html.match(/<footer\b/g)?.length, 1);
  assert.ok(html.includes(footer));
  assert.ok(html.includes('href="/css/footer.css"'));
  for (const path of routes) {
    assert.ok(footer.includes('href="/' + path + '"'), route + " sin enlace a " + path);
  }
  for (const [, asset] of html.matchAll(/(?:src|poster|href)="\/?((?:assets|css|js)\/[^"]+)"/g)) {
    assert.ok(existsSync(asset), "Falta " + asset);
  }
}

assert.doesNotMatch(
  hero,
  /client\.apprazi\.com|app\.galerink\.com\/signup|sticky-cta|cl-toggle|15 días gratis/i,
);
assert.ok(hero.includes("<!-- hero-analytics -->"));
assert.ok(read("descargar.html").includes("<!-- hero-analytics -->"));
for (const medium of ["qr_card", "footer", "workflow"]) {
  assert.ok(hero.includes('href="/descargar?utm_source=hero&amp;utm_medium=' + medium + '"'));
}
assert.doesNotMatch(read("descargar.html"), /href="https:\/\/(apps\.apple|play\.google)\.com/);

const buttons = [...hero.matchAll(/<a\s[^>]*data-pilot-cta="([^"]+)"[^>]*>/g)];
assert.deepEqual(
  buttons.map((m) => m[1]),
  ["header", "hero", "pricing", "closing"],
);
for (const [tag, location] of buttons) {
  assert.ok(tag.includes("href" + '="' + signin + '"'), "Destino incorrecto en " + location);
}
assert.equal(hero.match(/>Probar gratis</g)?.length, 4);
assert.doesNotMatch(
  hero,
  /email-hero|js-signup|type="email"/,
  "El hero debe enlazar directamente sin pedir correo",
);
assert.equal(hero.match(/data-fmt="(?:45|169|916)"/g)?.length, 4);
assert.ok(hero.includes('id="live-phone"'));
assert.ok(hero.includes("mailto:hola@galerink.com?subject=Ayuda"));
console.log("Recursos, navegación, acceso, galería y contacto OK");
