self.addEventListener('install', function(e) {
  console.log('Service Worker instalado');
});

self.addEventListener('fetch', function(e) {
  console.log('Interceptando fetch', e.request.url);
});