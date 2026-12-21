import { existsSync, readFileSync } from 'node:fs';
const required = ['index.html','eliminar-cuenta.html','css/site.css','js/site.js','assets/galerink-logo.png','assets/galerink-logo-white.png','assets/favicon.ico','assets/hero-event.webp','assets/attendees.webp','assets/admin.webp','assets/viewer.webp','assets/detail.webp','assets/workflow-camera.webp','assets/workflow-qr.webp','assets/workflow-dashboard.webp'];
const missing=required.filter(p=>!existsSync(p));
if(missing.length){console.error('Faltan archivos requeridos:\n'+missing.join('\n'));process.exit(1);}
for(const p of ['index.html','eliminar-cuenta.html']){
 const html=readFileSync(p,'utf8');
 if(!html.includes('<html')||!html.includes('<title>')) throw new Error('Documento HTML inválido: '+p);
 if(/propuesta visual de landing|generado por ia/i.test(html)) throw new Error('Texto provisional visible: '+p);
}
console.log('Estructura y recursos mínimos OK');

const hero = readFileSync('index.html', 'utf8');
if (hero.includes('client.apprazi.com')) throw new Error('El Hero productivo no debe apuntar a Apprazi');
const accessLinks = [...hero.matchAll(/href="https:\/\/app\.galerink\.com\/signin"/g)];
if (accessLinks.length !== 7) throw new Error('Verificar los siete enlaces de acceso al piloto');
if (!hero.includes('href="/eliminar-cuenta"')) throw new Error('Falta enlace de eliminación de cuenta');
if (/Prueba gratis|15 días gratis/i.test(hero)) throw new Error('El acceso público aún está cerrado');
const trialButtons = [...hero.matchAll(/data-pilot-cta="[^"]+">([^<]+)<\/a>/g)];
if (trialButtons.length !== 6 || trialButtons.some(([, label]) => label !== 'Probar gratis') || !hero.includes('Piloto con acceso por invitación')) {
  throw new Error('Revisar los seis botones de prueba y el aviso de invitación');
}
console.log('Enlaces productivos y acceso por invitación OK');

const routes = ['privacidad', 'terminos-y-condiciones', 'rgpd', 'contacto', 'eliminar-cuenta'];
const footer = hero.match(/<footer>[^]*?<\/footer>/)?.[0];
for (const route of routes) {
  const html = readFileSync(route + '.html', 'utf8');
  if (!footer?.includes('href="/' + route + '"') || !html.includes(footer)) {
    throw new Error('Revisar navegación de ' + route);
  }
  if (!html.includes('<title>') || !html.includes('name="description"')) {
    throw new Error('Faltan metadatos en ' + route);
  }
}
if (!existsSync('js/contact.js')) throw new Error('Falta el formulario de contacto');
