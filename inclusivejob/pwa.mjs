if ('serviceWorker' in navigator && !window.Capacitor?.isNativePlatform?.()) {
  addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('./sw.js', import.meta.url))
      .catch(error => console.warn('Офлайн-режим не запущен:', error.message));
  });
}
