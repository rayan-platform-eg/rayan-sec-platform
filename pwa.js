/* pwa.js - install prompt helper for the Rayan platform (static host, no service worker) */
(function () {
  window.__pwa = window.__pwa || { available: false };
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.__pwa.prompt = e;
    window.__pwa.available = true;
  });
  window.addEventListener('appinstalled', function () {
    window.__pwa.available = false;
    window.__pwa.installed = true;
  });
})();
