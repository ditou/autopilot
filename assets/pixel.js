/* Meta Pixel + etiqueta de Google Ads. Desde 13/12 cargan siempre (aviso informativo) y se apagan si la persona elige «No». Elección en localStorage (ap_cookies). */
(function () {
  var PIXEL_ID = '1704220337793911';
  var KEY = 'ap_cookies';
  var IS_GRACIAS = location.pathname === '/gracias/' || location.pathname === '/gracias';
  // Google Ads: completar con el ID (AW-XXXXXXXXXX) y las etiquetas de conversión. Vacío = no carga nada.
  var ADS_ID = 'AW-18623801577';
  var CONV_WHATSAPP = 'oDeHCOKE3cgdEOnRwrBF'; // etiqueta de la conversión «Clic a WhatsApp»
  var CONV_FORM = 'oDeHCOKE3cgdEOnRwrBF';   // etiqueta de la conversión «Formulario enviado» (vista de /gracias/)

  function loadGtag() {
    if (!ADS_ID || window.gtag) return;
    var t = document.createElement('script'); t.async = true;
    t.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID;
    document.head.appendChild(t);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ADS_ID);
    if (CONV_FORM && IS_GRACIAS) window.gtag('event', 'conversion', { send_to: ADS_ID + '/' + CONV_FORM });
  }

  function trackConversions() {
    if (IS_GRACIAS && window.fbq) window.fbq('track', 'Lead');
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest && ev.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"],a[href*="registro.html"]');
      if (!a) return;
      if (window.fbq) window.fbq('track', 'Contact');
      if (window.gtag && CONV_WHATSAPP) window.gtag('event', 'conversion', { send_to: ADS_ID + '/' + CONV_WHATSAPP });
    }, true);
  }

  function loadAll() { loadPixel(); loadGtag(); trackConversions(); }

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
  if (choice === 'no') return;
  loadAll();
  if (choice === 'si') return;

  function showBar() {
    var bar = document.createElement('div');
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Aviso de cookies');
    bar.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#111114;color:#f2f1ec;border:1px solid #2a2a30;border-radius:12px;padding:14px 16px;font:14px/1.45 system-ui,sans-serif;display:flex;gap:12px;align-items:center;flex-wrap:wrap;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    bar.innerHTML = '<span style="flex:1 1 260px">Usamos cookies de Meta y Google para medir nuestros anuncios. <a href="/privacidad/#cookies" style="color:#c8f135">Más info</a></span>' +
      '<button type="button" data-v="no" style="background:transparent;color:#f2f1ec;border:1px solid #444;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit">No quiero</button>' +
      '<button type="button" data-v="si" style="background:#c8f135;color:#060608;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;font:inherit;font-weight:600">Entendido</button>';
    bar.addEventListener('click', function (ev) {
      var v = ev.target && ev.target.getAttribute('data-v');
      if (!v) return;
      try { localStorage.setItem(KEY, v); } catch (e) {}
      bar.remove();
      if (v === 'no') {
        if (window.fbq) window.fbq('consent', 'revoke');
        if (window.gtag) window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
      }
    });
    document.body.appendChild(bar);
  }
  if (document.body) showBar(); else document.addEventListener('DOMContentLoaded', showBar);
})();
