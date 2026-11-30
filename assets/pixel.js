/* Meta Pixel con consentimiento: carga sólo si la persona acepta. Elección guardada en localStorage (ap_cookies). */
(function () {
  var PIXEL_ID = '1704220337793911';
  var KEY = 'ap_cookies';

  function loadPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === 'si') { loadPixel(); return; }
  if (choice === 'no') return;

  function showBar() {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Aviso de cookies');
    bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#111114;color:#f2f1ec;border:1px solid #2a2a30;border-radius:12px;padding:14px 16px;font:14px/1.45 system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    bar.innerHTML = '<span style="flex:1 1 260px">Usamos el pixel de Meta para medir nuestros anuncios. ¿Lo activamos? <a href="/privacidad/#cookies" style="color:#c8f135">Más info</a></span>' +
      '<button type="button" data-v="no" style="background:transparent;color:#f2f1ec;border:1px solid #444;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit">No</button>' +
      '<button type="button" data-v="si" style="background:#c8f135;color:#060608;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit;font-weight:600">Aceptar</button>';
    bar.addEventListener('click', function (ev) {
      var v = ev.target && ev.target.getAttribute('data-v');
      if (!v) return;
      try { localStorage.setItem(KEY, v); } catch (e) {}
      bar.remove();
      if (v === 'si') loadPixel();
    });
    document.body.appendChild(bar);
  }
  if (document.body) showBar(); else document.addEventListener('DOMContentLoaded', showBar);
})();
