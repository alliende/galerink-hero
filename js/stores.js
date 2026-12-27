// Activar solo después de verificar la ficha pública en el mercado de destino.
export const config = {
  android: null,
  ios: null,
  whatsapp: '56979467589',
  message: 'Hola, necesito ayuda para comenzar a utilizar Galerink',
};

export function storePlan(urls, os) {
  const platforms = os === 'android' ? ['android', 'ios'] : ['ios', 'android'];
  const stores = platforms.filter(platform => urls[platform]);
  const available = stores.length === 2 ? 'both' : stores[0] ?? 'none';
  const compatible = stores.length > 0 && (os === 'other' || stores.includes(os));
  return { available, compatible, stores };
}
