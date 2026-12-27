import { existsSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = (path) => readFileSync(path, "utf8");
const hero = read("index.html");
const routes = ["privacidad", "terminos-y-condiciones", "rgpd", "contacto", "eliminar-cuenta"];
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

const pageFooter = (html) => html.match(/<footer>[^]*?<\/footer>/)?.[0];
const secondaryFooter = pageFooter(read("contacto.html"));
for (const route of ["index", "descargar", ...routes]) {
  const html = read(route + ".html");
  assert.match(html, /<html\b/);
  assert.match(html, /<title>/);
  assert.match(html, /name="description"/);
  assert.doesNotMatch(html, /propuesta visual de landing|generado por ia|Latinoamérica/i);
  const footer = pageFooter(html);
  if (route !== "index") assert.equal(footer, secondaryFooter);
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
assert.equal(hero.match(/href="\/descargar\?/g)?.length, 2);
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
