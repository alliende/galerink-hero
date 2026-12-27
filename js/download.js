import { config, storePlan } from './stores.js';

const ua = navigator.userAgent;
const ipad = /iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const os = ipad || /iPhone|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : 'other';
const tablet = ipad || (os === 'android' && !/Mobile/i.test(ua));
const mobile = os !== 'other' || /Mobile/i.test(ua) || navigator.userAgentData?.mobile;
const { available, compatible, stores: order } = storePlan(config, os);
const both = available === 'both';
const names = { ios: 'iPhone', android: 'Android' };
const stores = document.querySelector('.stores');
const help = document.querySelector('[data-support="whatsapp"]');
const lead = document.querySelector('.download .lead');
Object.assign(document.body.dataset, {
  os, device: tablet ? 'tablet' : mobile ? 'mobile' : 'desktop', available,
});

help.href = 'https://wa.me/' + config.whatsapp + '?text=' + encodeURIComponent(config.message);
help.hidden = false;
if (compatible) {
  document.querySelector('h1').innerHTML = 'Descarga<br /><em>Galerink.</em>';
  help.textContent = 'Ayuda por WhatsApp';
} else {
  help.className = 'gk-btn gk-btn--accent gk-btn--lg';
  document.querySelector('.download-actions').prepend(help.parentElement);
}

if (available === 'none') {
  lead.textContent = 'La app para Android y iPhone aún no está publicada. Escríbenos y te ayudamos a empezar.';
} else {
  showStores();
}

function showStores() {
  lead.textContent = both
    ? 'Conecta tu cámara y comparte las fotos del evento mientras sigues fotografiando.'
    : compatible
      ? 'Disponible para ' + names[available] + '. La versión para ' + (config.ios ? 'Android' : 'iPhone') + ' aún no está publicada.'
      : 'La app para ' + names[os] + ' aún no está publicada. Podemos ayudarte a empezar.';

  const badges = {
    ios: stores.querySelector('[data-store="app_store"]'),
    android: stores.querySelector('[data-store="google_play"]'),
  };
  if (os !== 'other') stores.classList.add('personalized');
  for (const platform of order) {
    const badge = badges[platform];
    badge.href = config[platform];
    badge.hidden = false;
    if (os !== 'other') {
      const label = document.createElement('span');
      label.textContent = (platform === os ? 'Para tu ' : both ? 'También para ' : 'Disponible para ') + names[platform];
      stores.append(label);
    }
    stores.append(badge);
  }
  stores.hidden = false;
}
