import assert from 'node:assert/strict';

// Admitir únicamente fichas HTTPS canónicas, sin credenciales ni redirecciones.
export function validateStores(config) {
  for (const platform of ['android', 'ios']) {
    const value = config[platform];
    if (value === null) continue;
    const error = 'Ficha inválida para ' + platform + '. Usar la URL oficial o null.';
    assert.ok(typeof value === 'string' && URL.canParse(value), error);
    const url = new URL(value);
    assert.ok(url.protocol === 'https:' && !url.username && !url.password && !url.port && !url.hash, error);
    if (platform === 'android') {
      assert.equal(url.hostname, 'play.google.com', error);
      assert.equal(url.pathname, '/store/apps/details', error);
      assert.deepEqual([...url.searchParams.keys()], ['id'], error);
      assert.match(url.searchParams.get('id'), /^[a-z]\w*(?:\.[a-z]\w*)+$/i, error);
    } else {
      assert.equal(url.hostname, 'apps.apple.com', error);
      assert.equal(url.search, '', error);
      assert.match(url.pathname, /^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?id[1-9]\d*\/?$/i, error);
    }
  }
}
