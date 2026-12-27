(() => {
  const token = document.querySelector('script[data-mixpanel-token]')?.dataset.mixpanelToken;
  const mixpanel = window.mixpanel;
  if (!token || !mixpanel) return;

  const download = document.body.classList.contains('download');
  const params = new URLSearchParams(window.location.search);
  const visit = { surface: 'hero' };
  // Solo códigos de campaña conocidos. Nunca enviar la URL, el texto de ayuda ni datos del destinatario.
  const allowed = {
    utm_source: ['hero', 'hero_qr', 'desktop_qr', 'ig', 'chatgpt.com', 'instagram', 'whatsapp', 'email', 'brevo', 'plg', 'qr', 'facebook'],
    utm_medium: ['workflow', 'footer', 'qr_card', 'email', 'social', 'qr', 'onboarding', 'organic', 'referral'],
    utm_campaign: ['onboarding', 'plg', 'download', 'descargar', 'hero_qa', 'hero_prod_qa_pr7', 'launch'],
  };
  for (const name of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const value = params.get(name)?.trim();
    if (allowed[name].includes(value)) visit[name] = value;
  }

  try {
    mixpanel.init(token, {
      autocapture: false,
      track_pageview: false,
      track_marketing: false,
      skip_first_touch_marketing: true,
      store_google: false,
      save_referrer: false,
      persistence: 'localStorage',
      cross_subdomain_cookie: false,
      property_blacklist: ['$current_url', '$referrer', '$referring_domain', '$initial_referrer', '$initial_referring_domain'],
      ip: false,
    });
  } catch {
    return;
  }

  function track(event, properties) {
    try {
      mixpanel.track(event, properties, {
        transport: 'sendBeacon',
        send_immediately: true,
      });
    } catch {
      // Tracking is optional and must never interrupt navigation.
    }
  }

  if (download) {
    const { os, device, available } = document.body.dataset;
    Object.assign(visit, {
      operating_system: os,
      device_category: device,
      store_availability: available,
      source: visit.utm_source || (params.has('utm_source') ? 'other' : 'direct_or_unknown'),
    });
    track('hero_download_viewed', visit);
    const qr = document.querySelector('.download-qr');
    if (qr && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;
        observer.disconnect();
        track('hero_download_qr_viewed', visit);
      }, { threshold: 0.5 });
      observer.observe(qr);
    }
  } else {
    track('hero_viewed', visit);
  }

  function trackClick(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    if (download) {
      const link = event.target.closest('a[href]');
      if (link?.dataset.store) {
        track('hero_download_store_clicked', { ...visit, store: link.dataset.store });
      } else if (link?.dataset.support) {
        track('hero_download_support_clicked', { ...visit, support_channel: link.dataset.support });
      }
      return;
    }
    const cta = event.target.closest('[data-pilot-cta], [data-trial-cta]');
    if (cta) {
      const pilot = cta.hasAttribute('data-pilot-cta');
      track(pilot ? 'hero_pilot_clicked' : 'hero_trial_clicked', { ...visit, cta_location: pilot ? cta.dataset.pilotCta : cta.dataset.trialCta });
    }
  }

  document.addEventListener('click', trackClick);
  document.addEventListener('auxclick', trackClick);
})();
