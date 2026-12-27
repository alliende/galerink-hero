import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { storePlan } from '../js/stores.js';
import { validateStores } from './validate-stores.mjs';

// Datos aislados del sitio y sin solicitudes de red.
const android = 'https://play.google.com/store/apps/details?id=org.example.test';
const ios = 'https://apps.apple.com/cl/app/test/id123456789';
for (const [state, urls, expected] of [
  ['none', { android: null, ios: null }, []],
  ['android', { android, ios: null }, ['android']],
  ['ios', { android: null, ios }, ['ios']],
  ['both', { android, ios }, ['ios', 'android']],
]) {
  test('Disponibilidad de tiendas: ' + state, () => {
    validateStores(urls);
    for (const os of ['android', 'ios', 'other']) {
      const plan = storePlan(urls, os);
      assert.equal(plan.available, state);
      assert.deepEqual(plan.stores, os === 'android' ? [...expected].reverse() : expected);
      assert.equal(plan.compatible, os === 'other' ? expected.length > 0 : expected.includes(os));
    }
  });
}

test('Rechaza destinos ajenos a las fichas oficiales', () => {
  for (const value of ['', 'texto', ios, android.replace('https:', 'http:'),
    android.replace('.com/', '.com.example.org/'), android + '&id=otro',
    'https://play.google.com/store/apps/details', 'https://play.google.com/']) {
    assert.throws(() => validateStores({ android: value, ios: null }));
  }
  for (const value of [android, ios.replace('/id', '/no-id'), ios + '?redirect=x',
    ios.replace('apps.apple.com', 'apps.apple.com@example.org')]) {
    assert.throws(() => validateStores({ android: null, ios: value }));
  }
});

const analytics = readFileSync('js/hero-analytics.js', 'utf8');
for (const download of [true, false]) {
  test('Solo UTM conocidas en ' + (download ? 'descarga' : 'portada'), () => {
    const events = [];
    const window = {
      location: { search: '?utm_source=instagram&utm_medium=social&utm_campaign=test%40example.org' },
      mixpanel: {
        init() {},
        track(name, properties) { events.push({ name, properties }); },
      },
    };
    const document = {
      body: { classList: { contains: () => download }, dataset: {} },
      querySelector: selector => selector.startsWith('script') ? { dataset: { mixpanelToken: 'test' } } : null,
      addEventListener() {},
    };
    runInNewContext(analytics, { document, window, URLSearchParams });
    assert.equal(events.length, 1);
    assert.equal(events[0].name, download ? 'hero_download_viewed' : 'hero_viewed');
    assert.equal(events[0].properties.utm_source, 'instagram');
    assert.equal(events[0].properties.utm_medium, 'social');
    assert.equal(events[0].properties.utm_campaign, undefined);
  });
}
