(() => {
  // Activar cada plataforma solo después de validar su ficha pública.
  const config = {
    android: null,
    ios: null,
    whatsapp: '56979467589',
    message: 'Hola, necesito ayuda para comenzar a utilizar Galerink',
  };

  const ua = navigator.userAgent;
  const ipad = /iPad/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const os = ipad || /iPhone|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : 'other';
  const tablet = ipad || (os === 'android' && !/Mobile/i.test(ua));
  const mobile = os !== 'other' || /Mobile/i.test(ua) || navigator.userAgentData?.mobile;
  const both = config.ios && config.android;
  const available = both ? 'both' : config.ios ? 'ios' : config.android ? 'android' : 'none';
  const compatible = available !== 'none' && (os === 'other' || config[os]);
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
    return;
  }

  lead.textContent = both
    ? 'Conecta tu cámara y comparte las fotos del evento mientras sigues fotografiando.'
    : compatible
      ? 'Disponible para ' + names[available] + '. La versión para ' + (config.ios ? 'Android' : 'iPhone') + ' aún no está publicada.'
      : 'La app para ' + names[os] + ' aún no está publicada. Podemos ayudarte a empezar.';

  const badges = {
    ios: stores.querySelector('[data-store="app_store"]'),
    android: stores.querySelector('[data-store="google_play"]'),
  };
  for (const [platform, badge] of Object.entries(badges)) {
    if (!config[platform]) continue;
    badge.href = config[platform];
    badge.hidden = false;
  }
  if (os !== 'other') {
    if (compatible) stores.prepend(badges[os]);
    stores.classList.add('personalized');
    for (const badge of stores.querySelectorAll('a:not([hidden])')) {
      const platform = badge === badges.ios ? 'ios' : 'android';
      const label = document.createElement('span');
      label.textContent = (platform === os ? 'Para tu ' : both ? 'También para ' : 'Disponible para ') + names[platform];
      badge.before(label);
    }
  }
  stores.hidden = false;
})();
