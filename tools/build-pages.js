const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), SITE = 'https://autopilot.com.ar';
const WA = 'https://wa.me/5491157676283?text=' + encodeURIComponent('Hola, quiero ver si puedo automatizar un proceso con Autopilot.');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => s.replace(/<[^>]+>/g, '');

const SERVICIOS = [
  ['/turnos-por-whatsapp/', 'Turnos por WhatsApp'],
  ['/servicios/lectura-de-documentos-con-ia/', 'Lectura de documentos con IA'],
  ['/servicios/integracion-de-sistemas/', 'Integración de sistemas'],
  ['/servicios/automatizacion-whatsapp/', 'Automatización de WhatsApp'],
];
const RUBROS = [
  ['/rubros/laboratorios/', 'Laboratorios'],
  ['/rubros/distribuidoras/', 'Distribuidoras'],
];

const card = (n, t, p) => `<div class="card"><span class="num">${n}</span><h3>${t}</h3><p>${p}</p></div>`;
const linkCard = (href, t, p) => `<a class="card" href="${href}"><h3>${t} →</h3><p>${p}</p></a>`;
const list = items => `<ul class="list">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

function page(p) {
  const url = SITE + p.path;
  const crumbs = [['/', 'Inicio'], ...(p.crumb ? [p.crumb] : []), [p.path, p.short]];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([h, n], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + h })) },
    p.schema,
  ];
  if (p.faq) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) });
  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.desc)}" />
  <link rel="canonical" href="${url}" />
  <meta name="theme-color" content="#060608" />
  <meta property="og:locale" content="es_AR" />
  <meta property="og:type" content="${p.ogType || 'website'}" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="Autopilot" />
  <meta property="og:image" content="${SITE}/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preload" href="/assets/fonts/syne-latin-8vIH7w4q.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/assets/fonts/dmsans-latin-rP2Yp2yw.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/fonts.css" />
  <link rel="stylesheet" href="/assets/site.css?v=1119" />
${ld.map(o => `  <script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
${p.styles ? `  <style>${p.styles}</style>\n` : ''}<script src="/assets/pixel.js" defer></script>
</head>
<body>
  <nav>
    <div class="nav-inner">
      <a href="/" class="nav-logo">Autopilot<span>.</span></a>
      <ul class="nav-links">
        <li><a href="/servicios/lectura-de-documentos-con-ia/">Documentos</a></li>
        <li><a href="/servicios/integracion-de-sistemas/">Integraciones</a></li>
        <li><a href="/servicios/automatizacion-whatsapp/">WhatsApp</a></li>
        <li><a href="/casos/laboratorio-biorossi/">Caso Biorossi</a></li>
      </ul>
      <a class="nav-cta" href="${p.waText ? waLink(p.waText) : '/#contacto'}"${p.waText ? ' target="_blank" rel="noopener noreferrer"' : ''}>${p.waText ? 'Escribinos por WhatsApp' : 'Pedir diagnóstico'}</a>
    </div>
  </nav>

  <main${p.guia ? ' class="guia"' : ''}>
    <div class="wrap crumbs">${crumbs.map(([h, n], i) => i < crumbs.length - 1 ? `<a href="${h}">${n}</a> / ` : `<span>${n}</span>`).join('')}</div>
    <header class="hero">
      <div class="wrap">
        <p class="label">${p.label}</p>
        <h1>${p.h1}</h1>
        <p class="lead">${p.lead}</p>
${p.guia ? `        <p class="guia-meta">Por Fernando Alonso · Actualizado el ${p.guia.split('-').reverse().join('/')}</p>
` : ''}        <div class="actions">
${p.waText ? `          <a class="btn" href="${waLink(p.waText)}" target="_blank" rel="noopener noreferrer">${p.ctaLabel}</a>${p.trialUrl ? `
          <a class="btn-ghost" href="${p.trialUrl}">Probalo 7 días gratis</a>` : ''}` : `          <a class="btn" href="/#contacto">Pedir diagnóstico gratis</a>
          <a class="btn-ghost" href="${WA}" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>`}
        </div>
      </div>
    </header>

${p.sections.map(s => `    <section>
      <div class="wrap">
        <h2>${s.h2}</h2>
        ${s.body}
      </div>
    </section>`).join('\n\n')}
${p.faq ? `
    <section class="faq">
      <div class="wrap">
        <h2>Preguntas frecuentes</h2>
        ${p.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n        ')}
      </div>
    </section>` : ''}

    <section class="cta">
      <div class="wrap">
        <div class="cta-box">
          <h2>${p.ctaTitle || 'Contanos qué querés automatizar'}</h2>
          <p>${p.ctaDesc || 'El diagnóstico es gratis. Te decimos si vale la pena, qué alcance tendría, en cuánto tiempo y cuánto cuesta.'}</p>
          <div class="actions">
${p.demoUrl ? `            <a class="btn" href="${p.demoUrl}">${p.demoLabel || 'Armá tu demo'}</a>
            <a class="btn-ghost" href="${waLink(p.waText || 'Hola, quiero ver una demo de Autopilot.')}" target="_blank" rel="noopener noreferrer">${p.ctaLabel || 'Escribinos por WhatsApp'}</a>` : p.waText ? `            <a class="btn" href="${waLink(p.waText)}" target="_blank" rel="noopener noreferrer">${p.ctaLabel}</a>${p.trialUrl ? `
            <a class="btn-ghost" href="${p.trialUrl}">Probalo 7 días gratis</a>` : ''}` : `            <a class="btn" href="/#contacto">Pedir diagnóstico</a>
            <a class="btn-ghost" href="${WA}" target="_blank" rel="noopener noreferrer">WhatsApp: +54 9 11 5767-6283</a>`}
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="footer-inner">
      <div>
        <a href="/" class="footer-logo">Autopilot<span>.</span></a>
        <p class="footer-copy">© 2026 Autopilot · Buenos Aires, Argentina</p>
      </div>
      <div class="footer-cols">
        <div><p>Servicios</p>${SERVICIOS.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}</div>
        <div><p>Rubros</p>${RUBROS.map(([h, n]) => `<a href="${h}">${n}</a>`).join('')}<a href="/casos/laboratorio-biorossi/">Caso Biorossi</a></div>
        <div><p>Autopilot</p><a href="/guias/">Guías</a><a href="/alternativas/">Alternativas</a><a href="/fernando-alonso/">Quién está atrás</a><a href="/#contacto">Contacto</a><a href="https://www.linkedin.com/in/fernando-alonso-75b9a086/" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/autopilot.com.ar/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.tiktok.com/@autopilot.com.ar" target="_blank" rel="noopener noreferrer">TikTok</a></div>
      </div>
    </div>
  </footer>
${p.script ? `  <script>${p.script}</script>\n` : ''}<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "fd53afc6c049408fbe246e5b3c0d1258"}'></script>
</body>
</html>
`;
  const out = path.join(ROOT, p.path, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const eol = fs.existsSync(out) && fs.readFileSync(out, 'utf8').includes('\r\n') ? '\r\n' : '\n';
  fs.writeFileSync(out, html.replace(/\r?\n/g, eol));
  return p.path;
}

const provider = { '@id': SITE + '/#org' };
const service = (name, desc, extra = {}) => ({ '@context': 'https://schema.org', '@type': 'Service', name, description: desc, provider: { '@type': 'ProfessionalService', name: 'Autopilot', url: SITE + '/', ...provider }, areaServed: { '@type': 'Country', name: 'Argentina' }, ...extra });

const pages = [
  {
    path: '/servicios/lectura-de-documentos-con-ia/', short: 'Lectura de documentos con IA', crumb: null,
    title: 'Lectura de documentos con IA: facturas y órdenes | Autopilot',
    desc: 'Sistema que lee facturas, órdenes y formularios con IA, valida los datos contra tus sistemas y los carga solo. A medida y en producción. Diagnóstico gratis.',
    label: 'Servicio · Documentos',
    h1: 'Lectura de documentos con IA para tu empresa',
    lead: 'Facturas, órdenes médicas, remitos y formularios llegan por mail, WhatsApp o foto. El sistema los lee, valida cada dato contra tus sistemas y lo carga donde corresponde.',
    schema: service('Lectura de documentos con IA', 'Extracción de datos de facturas, órdenes y formularios con IA, validación contra los sistemas de la empresa y carga automática.', { serviceType: 'Procesamiento de documentos con IA' }),
    sections: [
      { h2: 'Qué documentos lee', body: `<div class="grid">${[
        card('01', 'Facturas de proveedores', 'PDF o foto. Se extraen CUIT, número, fecha, ítems e importes y se cruzan con el proveedor y la orden de compra.'),
        card('02', 'Órdenes médicas', 'Se identifica cada estudio pedido y se busca su código en el sistema del laboratorio.'),
        card('03', 'Remitos y órdenes de compra', 'Lo que llega se compara con lo que se pidió, y las diferencias quedan marcadas para revisar.'),
        card('04', 'Formularios y planillas', 'Formularios escaneados, planillas que manda un cliente o datos que hoy alguien tipea a mano.'),
      ].join('')}</div>` },
      { h2: 'Cómo funciona', body: `<p>La IA lee el documento. El resto del sistema decide qué hacer con lo que leyó, con reglas escritas para tu proceso.</p>${list([
        '<strong>Entrada.</strong> El documento llega por el canal que ya usan: mail, WhatsApp, una carpeta compartida o un formulario.',
        '<strong>Lectura.</strong> La IA extrae los datos aunque el formato cambie de un proveedor a otro.',
        '<strong>Validación.</strong> Cada dato se controla contra tus sistemas: proveedores, órdenes de compra, códigos, precios.',
        '<strong>Carga.</strong> Lo que cierra se carga solo en el ERP o el sistema que corresponda. Lo que no cierra va a una persona con el campo dudoso marcado.',
      ])}<p>Cada paso queda registrado, así podés ver qué se cargó, cuándo y por qué.</p>` },
      { h2: 'En producción', body: `<p>En el <a href="/casos/laboratorio-biorossi/">Laboratorio Biorossi</a> el sistema lee las órdenes médicas que mandan los pacientes y cruza cada estudio con los códigos de GLYMS, su sistema de gestión, con búsqueda exacta, por alias, aproximada y semántica.</p><p>Para ver cómo queda con facturas de proveedores, mirá la <a href="/demo-facturas">demo de lectura de facturas</a>.</p>` },
    ],
    faq: [
      ['¿Qué pasa si la foto o el PDF vienen mal?', 'El sistema marca los campos que no pudo leer con seguridad y los manda a revisión. Nada dudoso se carga solo.'],
      ['¿Se integra con mi ERP?', 'Si tu ERP tiene API, base de datos accesible o importación por archivo, sí. Lo confirmamos en el diagnóstico antes de presupuestar.'],
      ['¿Sirve si cada proveedor manda un formato distinto?', 'Sí. La lectura con IA trabaja sobre el contenido del documento, así que no hace falta armar una plantilla por proveedor.'],
      ['¿Dónde quedan los datos?', 'En tus sistemas. En el diseño definimos con vos dónde se procesa cada documento y quién accede a qué.'],
    ],
  },
  {
    path: '/servicios/integracion-de-sistemas/', short: 'Integración de sistemas', crumb: null,
    title: 'Integración de sistemas: ERP, CRM y planillas | Autopilot',
    desc: 'Conectamos tu ERP, CRM, planillas y sistemas propios para que el dato se cargue una sola vez. Integraciones a medida en Argentina. Diagnóstico gratis.',
    label: 'Servicio · Integraciones',
    h1: 'Integración de sistemas para que el dato se cargue una sola vez',
    lead: 'CRM, ERP, planillas, sistemas propios y APIs conectados entre sí. Tu equipo deja de copiar datos de una pantalla a otra.',
    schema: service('Integración de sistemas', 'Integración a medida de ERP, CRM, planillas, bases de datos y sistemas propios mediante APIs y automatizaciones.', { serviceType: 'Integración de sistemas' }),
    sections: [
      { h2: 'Cuándo conviene integrar', body: list([
        'Alguien pasa a mano los pedidos del CRM al sistema de facturación.',
        'La misma información vive en tres planillas y ninguna coincide.',
        'Para contestar una consulta hay que abrir dos o tres sistemas.',
        'Un proceso depende de que una persona se acuerde de exportar e importar un archivo.',
      ]) },
      { h2: 'Qué conectamos', body: `<div class="grid">${[
        card('01', 'ERP y facturación', 'Pedidos, facturas, cobranzas y stock que se actualizan solos.'),
        card('02', 'CRM y ventas', 'Prospectos y clientes que llegan calificados y con su historial.'),
        card('03', 'Planillas y bases de datos', 'Google Sheets, Excel o bases SQL como fuente o destino de datos.'),
        card('04', 'Sistemas propios', 'Si tu sistema es viejo o hecho a medida, trabajamos con su base, sus exportaciones o lo que tenga disponible.'),
      ].join('')}</div>` },
      { h2: 'Cómo lo hacemos', body: `${list([
        '<strong>Relevamiento.</strong> Vemos qué sistemas usan, por dónde entra cada dato y dónde se traba.',
        '<strong>Diseño técnico.</strong> Definimos qué se conecta con qué, las reglas y qué pasa cuando algo falla. Te pasamos alcance, plazo y costo cerrados.',
        '<strong>Implementación y operación.</strong> Código propio para tu caso, registro de cada paso, alertas y documentación. El sistema queda a tu nombre.',
      ])}<p>Un ejemplo en producción: en el <a href="/casos/laboratorio-biorossi/">Laboratorio Biorossi</a> la atención por Chatwoot está integrada con GLYMS, el sistema del laboratorio.</p>` },
    ],
    faq: [
      ['¿Hace falta cambiar de sistema?', 'No necesariamente. Casi siempre el valor está en conectar mejor lo que ya usás.'],
      ['Mi sistema no tiene API, ¿se puede?', 'En muchos casos sí, trabajando con la base de datos, exportaciones automáticas o archivos. Lo evaluamos en el diagnóstico.'],
      ['¿Qué pasa si una integración falla?', 'Queda registrado, se reintenta cuando corresponde y te llega una alerta. Ningún dato se pierde en silencio.'],
    ],
  },
  {
    path: '/servicios/automatizacion-whatsapp/', short: 'Automatización de WhatsApp', crumb: null,
    title: 'Automatización de WhatsApp para empresas | Autopilot',
    desc: 'WhatsApp, mail y web conectados a tu operación: respuestas con datos reales, lectura de documentos y derivación a la persona correcta. Diagnóstico gratis.',
    label: 'Servicio · Canales',
    h1: 'Automatización de WhatsApp conectada a tu operación',
    lead: 'Las consultas que llegan por WhatsApp, mail o la web se responden con datos reales de tus sistemas. Lo que necesita una persona le llega a la persona correcta, con el contexto armado.',
    schema: service('Automatización de WhatsApp para empresas', 'Atención por WhatsApp, mail y web conectada a los sistemas de la empresa, con lectura de documentos y derivación a personas.', { serviceType: 'Automatización de atención por WhatsApp' }),
    sections: [
      { h2: 'Un bot contesta. Un sistema resuelve.', body: `<p>Un bot suelto responde preguntas con textos armados. Lo que construimos está conectado a tu stock, tus precios, tu agenda o tu sistema de gestión, y aplica las reglas de tu negocio antes de responder.</p><p>El canal es la puerta de entrada. El trabajo lo hace el sistema que está atrás.</p>` },
      { h2: 'Qué puede resolver', body: `<div class="grid">${[
        card('01', 'Consultas con datos reales', 'Stock, precios, estado de un pedido, preparación de un estudio o cobertura de una obra social, sacados de tus sistemas.'),
        card('02', 'Documentos por WhatsApp', 'El cliente manda una orden, un comprobante o una factura y el sistema la lee y la procesa.'),
        card('03', 'Cobranzas y recordatorios', 'Seguimiento de deuda con reglas, registro de promesas de pago y aviso a una persona cuando hace falta.'),
        card('04', 'Derivación con contexto', 'Cuando la consulta la tiene que tomar alguien del equipo, le llega con la nota lista y a la persona que corresponde.'),
      ].join('')}</div>` },
      { h2: 'Cómo se ve', body: `<p>En el <a href="/casos/laboratorio-biorossi/">Laboratorio Biorossi</a> un orquestador sobre Chatwoot resuelve el flujo de cada paciente (consultas, obras sociales, particular, domicilio), aplica la configuración de cada sede y deriva con todo el contexto.</p><p>También podés probar la <a href="/demo-bot-cobranzas">demo de cobranzas</a> y la <a href="/demo-bot-prospectos">demo de captura de prospectos</a>.</p>` },
      { h2: 'Turnos, pedidos y comparativas', body: list([
        '<a href="/turnos-por-whatsapp/">Turnos por WhatsApp con seña y recordatorios</a>',
        '<a href="/guias/tomar-pedidos-por-whatsapp/">Cómo tomar pedidos por WhatsApp</a>',
        '<a href="/alternativas/">Autopilot frente a Cliengo, Botmaker, Treble y Wati</a>',
      ]) },
    ],
    faq: [
      ['¿Necesito la API oficial de WhatsApp Business?', 'Para automatizar con volumen, sí. La licencia y el costo de los mensajes se cotizan aparte y te ayudamos a darla de alta.'],
      ['¿Reemplaza a mi equipo de atención?', 'No. Se encarga de lo repetitivo y le pasa a tu equipo las conversaciones que necesitan una persona, ya ordenadas.'],
      ['¿Qué pasa si el sistema no sabe la respuesta?', 'Deriva a una persona con el resumen de la conversación. Preferimos derivar antes que inventar una respuesta.'],
      ['¿Funciona también con mail y la web?', 'Sí. El mismo sistema puede atender WhatsApp, mail y el chat de tu web con las mismas reglas.'],
    ],
  },
  {
    path: '/rubros/laboratorios/', short: 'Laboratorios', crumb: null,
    demoUrl: 'https://app.autopilot.com.ar/laboratorios-probar.html?utm_source=web&utm_content=rubro', demoLabel: 'Armá la demo con tu laboratorio', ctaTitle: 'Probalo con los datos de tu laboratorio', ctaDesc: 'Poné la web de tu labo y en 1 o 2 minutos tenés un asistente de prueba con tus sedes y horarios. Mandale una orden como si fueras un paciente. Sin registrarte.',
    title: 'WhatsApp para laboratorios: lectura de órdenes con IA | Autopilot',
    desc: 'Sistema de atención para laboratorios: lectura de órdenes médicas con IA, cruce con los códigos de tu sistema, reglas por sede y derivación. Caso real.',
    label: 'Rubro · Laboratorios y salud',
    h1: 'Automatización para laboratorios de análisis clínicos',
    lead: 'Órdenes médicas que llegan por WhatsApp, consultas por obra social y preparación, varias sedes con reglas distintas. Armamos el sistema que ordena todo eso detrás de tu call center.',
    schema: service('Automatización para laboratorios de análisis clínicos', 'Sistema de atención para laboratorios con lectura de órdenes médicas con IA, cruce con códigos del sistema de gestión, reglas por sede y derivación a agentes.', { audience: { '@type': 'BusinessAudience', name: 'Laboratorios de análisis clínicos' } }),
    sections: [
      { h2: 'Lo que el sistema resuelve', body: `<div class="grid">${[
        card('01', 'Lectura de la orden', 'El paciente manda la foto de la orden y la IA identifica cada estudio pedido.'),
        card('02', 'Cruce con tus códigos', 'Cada estudio se busca en el sistema del laboratorio con búsqueda exacta, por alias, aproximada y semántica.'),
        card('03', 'Reglas por sede', 'Horarios, estudios disponibles y condiciones de cada sede aplicados automáticamente.'),
        card('04', 'Nota lista para el agente', 'Cuando hace falta una persona, recibe la consulta resuelta en lo posible y con todo el contexto.'),
      ].join('')}</div>` },
      { h2: 'Así le llega la orden a tu equipo', body: `<figure style="margin:8px 0 0;display:flex;gap:28px;flex-wrap:wrap;align-items:flex-start"><img src="/assets/ficha-labo-demo.png" width="340" height="868" loading="lazy" style="max-width:100%;height:auto;border-radius:16px;border:1px solid rgba(255,255,255,.12)" alt="Ficha del paciente que arma el asistente: nombre, DNI, obra social, estudios de la orden y nota interna lista para cargar"><figcaption style="flex:1 1 260px"><p>El paciente manda la foto de la orden por WhatsApp. El asistente la lee, pide lo que falta (carnet de la obra social, datos) y le deja a tu equipo la ficha completa con los estudios y una nota lista para cargar en tu sistema.</p><p><small>Captura de la demo, con datos inventados.</small></p><p><a href="https://app.autopilot.com.ar/laboratorios-ejemplo?utm_source=web&utm_content=ficha">Probá la demo y mirá cómo se arma →</a></p></figcaption></figure>` },
      { h2: 'Caso real: Laboratorio Biorossi', body: `<blockquote style="margin:20px 0;padding:16px 20px;border-left:3px solid var(--accent);border-radius:0 12px 12px 0;background:rgba(127,127,127,.08);font-size:1.05rem">«Los pacientes mandan la orden por WhatsApp y al equipo ya le llega la ficha armada, con los estudios y la obra social. Hoy atendemos unas 6.500 conversaciones por mes sin agrandar el call center.»<cite style="display:block;font-style:normal;margin-top:8px;font-size:.9rem;opacity:.75">Matías · Laboratorio Biorossi</cite></blockquote><p>Biorossi es un laboratorio de análisis clínicos de zona sur del Gran Buenos Aires con varias sedes. Diseñamos el sistema completo detrás de su call center, integrado con GLYMS y Chatwoot, y hoy está en producción: atiende unas <strong>6.500 conversaciones y 36.000 mensajes por mes</strong>.</p><p><a class="btn-ghost" href="/casos/laboratorio-biorossi/">Ver el caso completo →</a></p>` },
      { h2: 'Resultados de análisis por WhatsApp', body: `<p>La pregunta que más se repite es "¿ya está mi resultado?". El agente la contesta solo: consulta el estado en tu sistema y, cuando el resultado está listo, manda el enlace seguro del portal del laboratorio. Los valores nunca viajan escritos en el chat.</p><p>Si el paciente necesita que alguien le explique algo, la conversación pasa a una persona del equipo.</p>` },
      { h2: 'Cientos de consultas por día, ordenadas', body: `<p>Un laboratorio con varias sedes recibe cientos de mensajes por día: órdenes, preparación, obras sociales, horarios y resultados. El agente resuelve lo repetitivo y deja en la bandeja del equipo sólo lo que necesita una persona, con la orden ya leída y la sede identificada. También puede dar los <a href="/turnos-por-whatsapp/">turnos de extracción por WhatsApp</a>.</p>` },
      { h2: 'Por dónde empezar', body: `<p>No hace falta automatizar todo de una vez. Se puede arrancar por la lectura de órdenes, que suele ser donde más tiempo se va, y después sumar las reglas por sede y la derivación.</p><p>En el diagnóstico vemos cómo atienden hoy, qué sistema usan y qué conviene hacer primero.</p>` },
      { h2: 'Datos de salud: cómo los cuidamos', body: `<p>Las órdenes médicas y los datos de los pacientes son datos sensibles según la Ley 25.326 de Protección de Datos Personales. Así trabajamos con ellos:</p>${list([
        'El laboratorio es el responsable de su base. Autopilot trata los datos sólo por cuenta del laboratorio y para atender al paciente, como prevé el artículo 25 de la ley para los servicios prestados por cuenta de terceros.',
        'La información de cada laboratorio está separada de la de los demás clientes.',
        'Tu equipo entra con usuario y contraseña y ve sólo las charlas de tu laboratorio.',
        'No usamos los datos de los pacientes para publicidad ni los compartimos con terceros fuera de lo necesario para prestar el servicio.',
        'Firmamos con el laboratorio un acuerdo de confidencialidad y tratamiento de datos. Al terminar el servicio, devolvemos o borramos la información.',
      ])}<p>Más detalle en la <a href="/privacidad/">política de privacidad</a>.</p>` },
      { h2: 'Cuánto cuesta', body: `<p>Desde <strong>USD 150 por mes</strong>, según el volumen de consultas, sin permanencia: ~500 conversaciones USD 150; ~1.000, USD 250; ~2.000, USD 450; ~4.000, USD 800. Incluye todo lo del plan Negocio, la <a href="/guias/lectura-de-ordenes-medicas-con-ia/">lectura de la foto o el PDF de la orden médica</a>, la bandeja para tu equipo con la ficha del paciente y lo dejamos andando nosotros. <strong>30 días con tu WhatsApp real sin costo de puesta en marcha</strong>: si no te ahorra trabajo, el primer mes no lo pagás. La integración con el sistema del laboratorio (GLYMS, NEXTLAB u otro) se cotiza aparte.</p>` },
      { h2: 'Guías para profundizar', body: list([
        '<a href="/guias/lectura-de-ordenes-medicas-con-ia/">Lectura de órdenes médicas con IA: cómo funciona</a>',
      ]) },
    ],
    faq: [
      ['¿Funciona con mi sistema de laboratorio?', 'En Biorossi está integrado con GLYMS. Si usás otro sistema, vemos en el diagnóstico cómo conectarlo.'],
      ['¿Qué pasa con los datos de los pacientes?', 'Se usan para resolver la consulta y quedan en los sistemas del laboratorio. En el diseño definimos con vos quién accede a cada dato.'],
      ['¿Los pacientes tienen que instalar algo?', 'No. Escriben por el canal que ya usan, normalmente WhatsApp.'],
    ],
    ctaTitle: 'Contanos cómo atiende hoy tu laboratorio',
    waText: 'Hola, tengo un laboratorio y quiero ver cómo automatizar WhatsApp y las órdenes médicas.', ctaLabel: 'Escribinos por WhatsApp',
  },
  {
    path: '/rubros/distribuidoras/', short: 'Distribuidoras', crumb: null,
    title: 'Automatización para distribuidoras | Autopilot',
    desc: 'Carga de facturas de proveedores al ERP con IA, pedidos por WhatsApp con stock y precios reales, cobranzas e integraciones. Diagnóstico gratis.',
    label: 'Rubro · Distribuidoras',
    h1: 'Automatización para distribuidoras',
    lead: 'Facturas de proveedores, pedidos por WhatsApp, stock y precios que cambian todas las semanas. Conectamos todo eso para que tu equipo deje de cargar a mano.',
    schema: service('Automatización para distribuidoras', 'Lectura de facturas de proveedores con IA, pedidos y consultas por WhatsApp con datos reales, cobranzas e integración de sistemas para distribuidoras.', { audience: { '@type': 'BusinessAudience', name: 'Distribuidoras' } }),
    sections: [
      { h2: 'Dónde se va el tiempo', body: list([
        'Cargar a mano cada factura de proveedor en el ERP y controlarla contra la orden de compra.',
        'Contestar por WhatsApp la misma consulta de stock o precio decenas de veces por día.',
        'Perseguir cobranzas con una planilla y recordatorios manuales.',
        'Pasar pedidos de un sistema a otro porque no se hablan.',
      ]) },
      { h2: 'Qué automatizamos', body: `<div class="grid">${[
        linkCard('/servicios/lectura-de-documentos-con-ia/', 'Facturas de proveedores al ERP', 'La IA lee la factura, se valida contra proveedor y orden de compra y se carga sin tipeo.'),
        linkCard('/servicios/automatizacion-whatsapp/', 'Pedidos y consultas por WhatsApp', 'Respuestas con el stock y los precios reales, y pedidos que entran directo al sistema.'),
        linkCard('/servicios/automatizacion-whatsapp/', 'Cobranzas con reglas', 'Seguimiento de deuda, promesas de pago registradas y aviso a una persona cuando hace falta.'),
        linkCard('/servicios/integracion-de-sistemas/', 'ERP, CRM y planillas conectados', 'El dato se carga una vez y llega a donde tiene que llegar.'),
      ].join('')}</div>` },
      { h2: 'Miralo funcionando', body: `<p>En la <a href="/demo-facturas">demo de lectura de facturas</a> ves cómo una factura en PDF pasa al ERP con validación. En la <a href="/demo-bot-cobranzas">demo de cobranzas</a>, cómo se hace el seguimiento de deuda.</p>` },
      { h2: 'Guías para profundizar', body: list([
        '<a href="/guias/pedidos-por-whatsapp-para-distribuidoras/">Cómo tomar pedidos mayoristas por WhatsApp</a>',
        '<a href="/guias/cargar-facturas-de-proveedores-al-erp/">Cómo cargar facturas de proveedores al ERP con IA</a>',
        '<a href="/guias/cobranzas-por-whatsapp/">Cómo automatizar la cobranza por WhatsApp</a>',
      ]) },
    ],
    faq: [
      ['Uso un ERP chico o planillas, ¿sirve igual?', 'Sí. Hay un nivel puntual pensado para automatizar un solo proceso, y se integra con lo que ya usás.'],
      ['¿Por dónde conviene empezar?', 'Por la tarea con más volumen y más errores, que suele ser la carga de facturas o las consultas por WhatsApp. Lo definimos en el diagnóstico.'],
    ],
    ctaTitle: 'Contanos qué se carga a mano en tu distribuidora',
  },
  {
    path: '/casos/laboratorio-biorossi/', short: 'Caso Biorossi', crumb: null, ogType: 'article', demoUrl: 'https://app.autopilot.com.ar/laboratorios-probar.html?utm_source=web&utm_content=caso', demoLabel: 'Armá la demo con tu laboratorio', ctaTitle: '¿Tenés un laboratorio? Probalo con tus datos', ctaDesc: 'Poné la web de tu labo y en 1 o 2 minutos tenés un asistente de prueba con tus sedes y horarios. Sin registrarte.',
    title: 'Caso Laboratorio Biorossi: atención con IA | Autopilot',
    desc: 'Cómo construimos el sistema detrás del call center de Laboratorio Biorossi: lectura de órdenes médicas con IA, cruce con GLYMS, reglas por sede y Chatwoot.',
    label: 'Caso real · En producción',
    h1: 'Laboratorio Biorossi: el sistema detrás del call center',
    lead: 'Biorossi es un laboratorio de análisis clínicos de zona sur del Gran Buenos Aires con varias sedes. Diseñamos y operamos el sistema que atiende a sus pacientes, lee las órdenes médicas y deja cada consulta lista para el equipo: unas 6.500 conversaciones y 36.000 mensajes por mes.',
    schema: { '@context': 'https://schema.org', '@type': 'Article', headline: 'Laboratorio Biorossi: el sistema detrás del call center', inLanguage: 'es-AR', author: { '@type': 'Person', name: 'Fernando Alonso', url: 'https://www.linkedin.com/in/fernando-alonso-75b9a086/' }, publisher: { '@type': 'Organization', name: 'Autopilot', logo: { '@type': 'ImageObject', url: SITE + '/logo.png' } }, image: SITE + '/og-image.png', datePublished: '2026-10-24', about: { '@type': 'MedicalBusiness', name: 'Laboratorio Biorossi', url: 'https://biorossi.com.ar/' } },
    sections: [
      { h2: 'En números', body: `<blockquote style="margin:20px 0;padding:16px 20px;border-left:3px solid var(--accent);border-radius:0 12px 12px 0;background:rgba(127,127,127,.08);font-size:1.05rem">«Los pacientes mandan la orden por WhatsApp y al equipo ya le llega la ficha armada, con los estudios y la obra social. Hoy atendemos unas 6.500 conversaciones por mes sin agrandar el call center.»<cite style="display:block;font-style:normal;margin-top:8px;font-size:.9rem;opacity:.75">Matías · Laboratorio Biorossi</cite></blockquote><div class="grid">${[
        card('Por mes', '6.500 conversaciones', 'Pacientes que escriben para consultar, sacar turno o mandar su orden.'),
        card('Por mes', '36.000 mensajes', 'Leídos, respondidos o derivados con contexto a la persona correcta.'),
        card('Integración', 'GLYMS + Chatwoot', 'El sistema del laboratorio y la bandeja del equipo, conectados.'),
      ].join('')}</div>` },
      { h2: 'El desafío', body: `<p>Los pacientes escriben por el canal que usan y mandan la foto de su orden. Cada estudio de esa orden hay que identificarlo y encontrar su código en GLYMS, el sistema de gestión del laboratorio. Además, cada sede tiene su configuración, y las consultas cambian según sea obra social, particular o domicilio.</p><p>Todo eso pasaba por el call center.</p>` },
      { h2: 'Lo que construimos', body: list([
        '<strong>Lectura de órdenes con IA.</strong> El sistema lee la orden e identifica cada estudio pedido.',
        '<strong>Cruce con GLYMS.</strong> Cada estudio se busca contra los códigos del laboratorio con cuatro niveles: coincidencia exacta, por alias, aproximada y semántica.',
        '<strong>Orquestador sobre Chatwoot.</strong> Resuelve el flujo de cada conversación: consultas, obras sociales, particular y domicilio.',
        '<strong>Reglas por sede.</strong> Se aplica la configuración de cada sede sin que el agente tenga que recordarla.',
        '<strong>Derivación con contexto.</strong> El agente recibe la nota lista y la consulta llega a la persona correcta.',
      ]) },
      { h2: 'Así le llega cada orden al equipo', body: `<figure style="margin:8px 0 0;display:flex;gap:28px;flex-wrap:wrap;align-items:flex-start"><img src="/assets/ficha-labo-demo.png" width="340" height="868" loading="lazy" style="max-width:100%;height:auto;border-radius:16px;border:1px solid rgba(255,255,255,.12)" alt="Ficha del paciente que arma el asistente: nombre, DNI, obra social, estudios de la orden y nota interna lista para cargar"><figcaption style="flex:1 1 260px"><p>Así se ve del lado del equipo cada charla en la que un paciente manda su orden: datos, cobertura, estudios detectados y la nota interna lista para cargar.</p><p><small>Captura de la demo, con datos inventados.</small></p><p><a href="https://app.autopilot.com.ar/laboratorios-ejemplo?utm_source=web&utm_content=ficha">Probá la demo y mirá cómo se arma →</a></p></figcaption></figure>` },
      { h2: 'Cómo lo trabajamos', body: `<p>Arrancamos con un relevamiento junto al equipo del laboratorio para entender cómo atendían y dónde se trababan. Después diseñamos la arquitectura, la integramos con los sistemas que ya usaban y la pusimos en producción.</p><p>Hoy el sistema corre en producción. Lo monitoreamos todos los días y lo seguimos mejorando con lo que aparece en las conversaciones reales.</p>` },
      { h2: 'Tecnología', body: `<div class="grid">${[
        card('Lectura', 'IA para documentos', 'Extracción de los estudios desde la foto de la orden médica.'),
        card('Integración', 'GLYMS', 'Códigos de estudios y datos del laboratorio.'),
        card('Atención', 'Chatwoot', 'Bandeja de conversaciones del equipo, con el orquestador por encima.'),
      ].join('')}</div><p style="margin-top:20px">Sitio del laboratorio: <a href="https://biorossi.com.ar/" target="_blank" rel="noopener">biorossi.com.ar</a></p>` },
      { h2: '¿Tenés un laboratorio o un call center parecido?', body: `<p>Mirá cómo lo planteamos para el rubro en <a href="/rubros/laboratorios/">automatización para laboratorios</a>, o contanos tu caso y lo vemos en el diagnóstico.</p>` },
    ],
    faq: null,
    ctaTitle: 'Contanos cómo atiende hoy tu equipo',
  },
  {
    path: '/fernando-alonso/', short: 'Fernando Alonso', crumb: null, ogType: 'profile',
    title: 'Fernando Alonso, fundador de Autopilot | Autopilot',
    desc: 'Nueve años como COO ordenando una empresa desde adentro: de 30 a 90 instalaciones por mes. Hoy armo agentes de IA para que tu empresa haga lo mismo.',
    label: 'Quién está atrás',
    h1: 'Fernando Alonso: ordené una empresa desde adentro antes de automatizar la tuya',
    lead: 'Durante nueve años fui el que tenía que responder por qué un pedido se demoró, por qué un dato estaba cargado dos veces o por qué un cliente esperó dos semanas al técnico. Hoy armo los sistemas que hacen ese trabajo solos, para que en tu empresa esas preguntas no aparezcan.',
    schema: { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { '@type': 'Person', '@id': SITE + '/fernando-alonso/#fernando', name: 'Fernando Alonso', jobTitle: 'Ingeniero en Sistemas, fundador de Autopilot', image: SITE + '/assets/fernando-alonso.webp', url: SITE + '/fernando-alonso/', worksFor: { '@type': 'Organization', name: 'Autopilot', url: SITE + '/' }, hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Ingeniero en Sistemas' }, knowsAbout: ['Automatización de procesos', 'Agentes de IA para WhatsApp', 'Lectura de documentos con IA', 'Integración de sistemas', 'Implementación de ERP y CRM', 'Operaciones'], address: { '@type': 'PostalAddress', addressLocality: 'Buenos Aires', addressCountry: 'AR' }, sameAs: ['https://www.linkedin.com/in/fernando-alonso-75b9a086/'] } },
    sections: [
      { h2: 'La operación, vista desde adentro', body: `<p>En 2016 entré como COO a Alert Seguridad Electrónica, una empresa de instalaciones y servicio técnico de Buenos Aires. Hacían 30 instalaciones por mes y querían crecer.</p><p>El freno casi nunca era la falta de gente. Era todo lo que pasaba entre que un cliente pedía algo y alguien lo resolvía: datos que se copiaban de una planilla a otra, pedidos que vivían en un chat, seguimientos que dependían de que alguien se acordara.</p><p>Así que antes de contratar, ordenamos. Rediseñamos los circuitos internos, implementamos un ERP (Bykom Admin), un CRM y un sistema de tickets sobre PowerApps y Office 365, y armamos tableros para decidir con números en lugar de intuición.</p>` },
      { h2: 'Lo que cambió', body: `<div class="grid">${[
        card('Instalaciones', 'De 30 a 90 por mes', 'La capacidad se triplicó ordenando procesos antes de sumar gente.'),
        card('Servicio técnico', 'De 15 a 5 días', 'El tiempo de respuesta bajó con el sistema de tickets y el circuito nuevo.'),
        card('Compras', '25 % menos', 'Armamos la función de compras desde cero y renegociamos con proveedores.'),
        card('Equipo', 'De 16 a 25 personas', 'Con tres sistemas nuevos que todo el equipo usa todos los días.'),
      ].join('')}</div>` },
      { h2: 'Cuatro cosas que aprendí (y que hoy aplico en cada proyecto)', body: list([
        '<strong>Un sistema que el equipo no usa no existe.</strong> Por eso cada implementación arranca con un piloto acompañado, mirando las conversaciones reales los primeros días.',
        '<strong>Primero se ordena el proceso, después se automatiza.</strong> Automatizar un desorden sólo lo hace más rápido.',
        '<strong>El dato se carga una sola vez.</strong> Si alguien lo está tipeando de nuevo, hay una integración que falta.',
        '<strong>Lo raro lo resuelve una persona.</strong> El agente hace lo repetitivo y le pasa a tu equipo lo que necesita criterio, con todo el contexto.',
      ]) },
      { h2: 'Por qué Autopilot', body: `<p>Lo que en Alert llevó años de procesos y sistemas, hoy la IA lo vuelve posible para cualquier empresa: un agente que entiende lo que escribe la gente, lee una orden médica o una factura, consulta tu sistema y deja todo cargado.</p><p>Eso ya corre en producción. El <a href="/casos/laboratorio-biorossi/">sistema detrás del call center de un laboratorio</a> atiende unas 6.500 conversaciones y 36.000 mensajes por mes. Lo diseñé, lo puse en marcha y lo sigo mirando todos los días.</p><p>Cuando trabajás con Autopilot, hablás conmigo. No hay un vendedor en el medio ni un call center.</p>` },
      { h2: 'Formación', body: `<p>Soy ingeniero en sistemas. Esa base técnica es la que me permite diseñar la arquitectura de cada proyecto y no sólo la estrategia: entiendo cómo hablan los sistemas entre sí y dónde se rompen.</p><p>Mi perfil completo está en <a href="https://www.linkedin.com/in/fernando-alonso-75b9a086/" target="_blank" rel="noopener">LinkedIn</a>.</p>` },
    ],
    faq: null,
    ctaTitle: 'Contame qué se sigue haciendo a mano en tu empresa',
  },
];

const waLink = text => 'https://wa.me/5491157676283?text=' + encodeURIComponent(text);
const plans = [
  {
    name: 'Inicial', price: 99,
    audience: 'Para contestar consultas, escuchar audios, leer fotos y pasar a una persona.',
    items: [
      'Contesta consultas, precios y catálogo',
      'Escucha audios y lee fotos',
      'Toma los datos y pasa a una persona',
      '2.000 respuestas (~500 conversaciones)',
      '200 min de audio y 300 fotos',
      '1 número · 1 agente · 2 usuarios',
    ],
  },
  {
    name: 'Negocio', price: 179, featured: true,
    promo: 'Promo lanzamiento: USD 119/mes los primeros 3 meses para los primeros 10 clientes.',
    audience: 'Para dar turnos, tomar pedidos, cobrar con Mercado Pago y hacer seguimiento.',
    items: [
      'Todo lo de Inicial',
      'Turnos con recordatorio y Google Calendar',
      'Pedidos y cobros con Mercado Pago',
      'Seguimiento al que no cerró',
      'Reseñas de Google, resumen diario y resultados',
      '4.000 respuestas (~1.000 conversaciones)',
      '500 min de audio y 1.000 fotos',
      '3 números · 3 agentes · 5 usuarios',
    ],
  },
  {
    name: 'Pro', price: 399,
    audience: 'Para varias sucursales, CRM e integraciones.',
    items: [
      'Todo lo de Negocio',
      'CRM e integraciones',
      'Varias sucursales',
      '12.000 respuestas (~3.000 conversaciones)',
      '1.500 min de audio y 3.000 fotos',
      '10 números · 10 agentes · 15 usuarios',
    ],
  },
];
const saludPlans = [
  ['~500 conversaciones', 150, '2.000 respuestas', '500 min de audio', '1.500 fotos'],
  ['~1.000 conversaciones', 250, '4.000 respuestas', '1.000 min de audio', '3.000 fotos'],
  ['~2.000 conversaciones', 450, '8.000 respuestas', '2.000 min de audio', '6.000 fotos'],
  ['~4.000 conversaciones', 800, '16.000 respuestas', '4.000 min de audio', '12.000 fotos'],
];

pages.push(
  {
    path: '/precios/', short: 'Precios', title: 'Precios del agente de WhatsApp en USD | Autopilot',
    desc: 'Inicial USD 99, Negocio USD 179 (promo USD 119 los primeros 3 meses) y Pro USD 399 por mes. Salud y Laboratorios desde USD 150. 7 días gratis y 2 meses gratis con pago anual.',
    label: 'Planes del agente de WhatsApp', h1: 'Elegí el plan para tu negocio',
    lead: 'Precios en USD, sin permanencia y con 7 días de prueba gratis. Con pago anual pagás 10 meses y usás 12.',
    schema: service('Planes del agente de WhatsApp', 'Abonos mensuales o anuales en USD para negocios y para Salud y Laboratorios.', {
      offers: [
        ...plans.map(p => ({ '@type': 'Offer', name: p.name, price: String(p.price), priceCurrency: 'USD' })),
        ...saludPlans.map(([vol, price]) => ({ '@type': 'Offer', name: `Salud y Laboratorios (${vol})`, price: String(price), priceCurrency: 'USD' })),
      ],
    }),
    waText: 'Hola, quiero ver el agente de WhatsApp', ctaLabel: 'Consultar por WhatsApp',
    trialUrl: 'https://app.autopilot.com.ar/registro.html?utm_source=web&amp;utm_content=precios',
    styles: '.billing{display:flex;gap:12px;flex-wrap:wrap;margin:24px 0}.billing button{cursor:pointer;font:inherit;background:transparent}.billing button[aria-pressed="true"]{border-color:var(--accent);color:var(--accent)}.pricing-grid{align-items:stretch;grid-template-columns:1fr 1.12fr 1fr}.plan{display:flex;flex-direction:column}.plan-featured{border:2px solid var(--accent);padding:32px 24px}.card .plan-price{font-family:Syne,sans-serif;font-size:2rem;color:var(--white);margin:20px 0 6px}.plan-featured .plan-price{font-size:2.3rem}.plan-price small{font:400 1rem "DM Sans",sans-serif}.card .plan-promo{background:var(--lima2);color:var(--lima-ink);border-radius:10px;padding:8px 12px;font-size:.86rem;font-weight:600;margin:10px 0 4px}.card .plan-saving{color:var(--accent);font-weight:600;margin:8px 0}.plan-list{list-style:none;margin:18px 0 22px;padding:0;flex:1}.plan-list li{position:relative;padding:6px 0 6px 22px;font-size:.92rem;color:var(--ink2);border-bottom:1px solid var(--line)}.plan-list li:last-child{border-bottom:0}.plan-list li::before{content:"✓";position:absolute;left:0;top:6px;color:var(--verde);font-weight:700}.plan .btn{margin-top:auto;justify-content:center}.card .plan-note{font-size:.8rem;margin-top:12px;color:var(--gray)}.plan-featured .num{font-size:.9rem;color:var(--verde);font-weight:700}.salud-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0}.salud-cupos{margin:12px 0;padding:0;list-style:none;font-size:15px;opacity:.75}.salud-cupos li{padding:4px 0}.salud-card{border:1px solid var(--line);border-radius:18px;padding:22px;background:#fff}.salud-card .plan-price{font-family:Syne,sans-serif;font-size:1.75rem;color:var(--white);margin:6px 0 4px}.salud-badge{background:var(--lima2);color:var(--lima-ink);border-radius:12px;padding:12px 16px;font-weight:600;margin:18px 0;max-width:66ch}.extras-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}@media(max-width:900px){.pricing-grid,.salud-grid,.extras-grid{grid-template-columns:1fr}}',
    sections: [
      { h2: 'Mensual o anual', body: `<p>Con el pago anual tenés 2 meses gratis: pagás 10 meses y usás 12. Todos los planes tienen <strong>7 días de prueba gratis</strong>.</p><div class="billing" role="group" aria-label="Período de facturación"><button type="button" class="btn-ghost" data-billing="monthly" aria-pressed="true">Mensual</button><button type="button" class="btn-ghost" data-billing="annual" aria-pressed="false">Anual · 2 meses gratis</button></div><p><a href="/turnos-por-whatsapp/">Turnos con Google Calendar</a> y cobros con Mercado Pago incluidos desde el plan Negocio.</p><div class="grid pricing-grid">${plans.map(p => `<article class="card plan${p.featured ? ' plan-featured' : ''}">${p.featured ? '<span class="num">El más elegido</span>' : ''}<h3>${p.name}</h3><p>${p.audience}</p><div aria-live="polite" aria-atomic="true"><p class="plan-price" data-monthly="${p.price}">USD ${p.price}<small> / mes</small></p>${p.promo ? `<p class="plan-promo">${p.promo}</p>` : ''}<p class="plan-saving" hidden>Pagás 10 meses y usás 12: ahorrás USD ${p.price * 2} por año.</p></div><ul class="plan-list">${p.items.map(i => `<li>${i}</li>`).join('')}</ul><a class="btn" data-plan="${p.name}" href="${waLink('Hola, quiero elegir el plan ' + p.name + ' con pago mensual')}" target="_blank" rel="noopener noreferrer">Elegir ${p.name}</a><p class="plan-note">Sin permanencia. Cancelás cuando quieras.</p></article>`).join('')}</div>` },
      { h2: 'Salud y Laboratorios', body: `<p>Para consultorios, centros médicos y laboratorios de análisis clínicos. Incluye <strong>todo lo del plan Negocio</strong> + <strong>lectura de la foto o el PDF de la orden médica</strong> + <strong>lo dejamos andando nosotros</strong>.</p><p class="salud-badge">30 días con tu WhatsApp real sin costo de puesta en marcha: si no te ahorra trabajo, el primer mes no lo pagás.</p><div class="salud-grid">${saludPlans.map(([vol, price, ...cupos]) => `<article class="salud-card"><span class="num">${vol} / mes</span><p class="plan-price">USD ${price}<small> / mes</small></p><ul class="salud-cupos">${cupos.map(x => `<li>${x}</li>`).join('')}</ul><p><a href="${waLink('Hola, quiero consultar por el plan Salud y Laboratorios de USD ' + price + ' por mes (' + vol + ')')}" target="_blank" rel="noopener noreferrer">Consultar este plan →</a></p></article>`).join('')}</div><p><a href="/rubros/laboratorios/">Ver cómo funciona en laboratorios →</a> · <a href="https://app.autopilot.com.ar/laboratorios-probar.html?utm_source=web&utm_content=precios">Armá la demo con tu laboratorio →</a></p>` },
      { h2: 'Extras y recargas', body: `<p>Si necesitás sumar capacidad sin cambiar de plan, agregás sólo lo que usás:</p><div class="extras-grid"><div class="card"><h3>Adicionales mensuales</h3><ul class="plan-list"><li><strong>Otra sucursal</strong> (1 número + 1 agente): <strong>USD 40 / mes</strong></li><li><strong>Usuario adicional:</strong> <strong>USD 5 / mes</strong></li><li><strong>Responde con voz:</strong> <strong>USD 20 / mes</strong></li></ul></div><div class="card"><h3>Recargas</h3><ul class="plan-list"><li><strong>1.000 respuestas:</strong> <strong>USD 25</strong></li><li><strong>5.000 respuestas:</strong> <strong>USD 110</strong></li><li><strong>Salud y Laboratorios (2.000 respuestas):</strong> <strong>USD 100</strong></li><li><strong>500 min de audio + 1.000 fotos:</strong> <strong>USD 29</strong></li><li><strong>Voz (6.000 créditos):</strong> <strong>USD 12</strong></li></ul></div></div>` },
      { h2: 'La conexión con tu sistema', body: '<p>La integración con el sistema del negocio se cotiza aparte en todos los planes, incluidos Pro y Salud y Laboratorios. Definimos el alcance antes de empezar.</p><p><a href="/agente-whatsapp/">Mirá qué hace el agente de WhatsApp →</a></p>' },
      { h2: '¿Tenés un taller o hacés obras?', body: '<p><a href="/obras/">Obras y rentabilidad, USD 69 por mes →</a></p>' },
    ],
    script: `document.querySelectorAll('[data-billing]').forEach(button => button.addEventListener('click', () => {
      const annual = button.dataset.billing === 'annual';
      document.querySelectorAll('[data-billing]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelectorAll('[data-monthly]').forEach(item => {
        const monthly = Number(item.dataset.monthly);
        const amount = annual ? (monthly * 10).toLocaleString('es-AR') : String(monthly);
        item.innerHTML = 'USD ' + amount + '<small> / ' + (annual ? 'año' : 'mes') + '</small>';
      });
      document.querySelectorAll('.plan-saving').forEach(item => { item.hidden = !annual; });
      document.querySelectorAll('[data-plan]').forEach(item => {
        item.href = 'https://wa.me/5491157676283?text=' + encodeURIComponent('Hola, quiero elegir el plan ' + item.dataset.plan + ' con pago ' + (annual ? 'anual' : 'mensual'));
      });
    }));`,
    ctaTitle: 'Vemos qué plan te sirve', ctaDesc: 'Contanos cómo atendés hoy y qué querés que quede resuelto dentro del sistema.',
  }
);

// Turnos por WhatsApp + alternativas (09/12, auditoría AEO: nadie nos encontraba en estas búsquedas)
pages.push({
  path: '/turnos-por-whatsapp/', short: 'Turnos por WhatsApp', crumb: null,
  title: 'Turnos por WhatsApp con un agente que agenda solo | Autopilot',
  desc: 'Agente de WhatsApp que da turnos: ofrece horarios libres, confirma, cobra la seña con Mercado Pago, manda recordatorios y reprograma. Para consultorios, estética, talleres y laboratorios.',
  label: 'Turnos por WhatsApp',
  h1: 'Turnos por WhatsApp sin que nadie tenga que contestar',
  lead: 'Tu cliente escribe "¿tenés algo el jueves a la tarde?" y el agente le ofrece los horarios libres, le reserva el que elige y, si trabajás con seña, le manda el link de pago. Todo en el mismo chat de WhatsApp.',
  schema: service('Turnos por WhatsApp', 'Agente de WhatsApp con IA que agenda turnos, cobra señas con Mercado Pago, envía recordatorios y permite reprogramar o cancelar.', { offers: { '@type': 'Offer', name: 'Plan Negocio', price: '179', priceCurrency: 'USD' } }),
  sections: [
    { h2: 'Cómo funciona', body: `<div class="grid">${[
      card('01', 'Entiende lo que pide', 'Lee mensajes como "este jueves después de las 18" o "lo antes posible" y busca desde ese día en adelante.'),
      card('02', 'Ofrece horarios reales', 'Consulta tu agenda (franjas, profesionales y servicios) y sólo propone lo que está libre.'),
      card('03', 'Confirma y cobra la seña', 'Cuando el cliente dice que sí, reserva el turno. Si pedís seña, le manda el link de Mercado Pago.'),
      card('04', 'Recuerda y reprograma', 'Manda el recordatorio antes del turno. Si el cliente no puede ir, lo cambia o lo cancela por el mismo chat.'),
    ].join('')}</div>` },
    { h2: 'Para qué negocios sirve', body: list([
      '<strong>Consultorios y clínicas:</strong> turnos por profesional y por práctica, con los datos que necesitás antes de la consulta.',
      '<strong>Centros de estética y peluquerías:</strong> cada servicio con su duración, seña para no perder turnos por ausencias.',
      '<strong>Talleres y servicios técnicos:</strong> franjas de recepción por día y aviso cuando el cupo se llena.',
      '<strong>Laboratorios:</strong> turnos de extracción por sede, junto con la <a href="/rubros/laboratorios/">lectura de órdenes médicas</a>.',
      '<strong>Inmobiliarias:</strong> visitas a propiedades y tasaciones, con la dirección y el horario confirmados.',
    ]) },
    { h2: 'Qué se conecta', body: `<p>El agente usa la <strong>agenda del panel</strong> y se sincroniza con <strong>Google Calendar</strong> sin costo extra dentro del plan Negocio. Las señas se cobran con <strong>Mercado Pago</strong>. Cuando una consulta necesita una persona, pasa a tu equipo con la conversación completa en una bandeja compartida.</p>` },
    { h2: 'Cuánto cuesta', body: `<p>Los turnos vienen en el plan <strong>Negocio, USD 179 por mes</strong> (promo de lanzamiento: <strong>USD 119 los primeros 3 meses</strong> para los primeros 10 clientes), con recordatorios, sincronización con Google Calendar y cobro de señas con Mercado Pago incluidos. Sin permanencia, 2 meses gratis pagando el año y <strong>7 días de prueba gratis</strong> con la agenda incluida (<a href="/precios/">ver planes</a>). Si tenés un consultorio, centro médico o laboratorio y además necesitás leer órdenes médicas, mirá Salud y Laboratorios desde USD 150 por mes. Antes de prenderlo armamos con vos los servicios, horarios y reglas de tu agenda.</p>` },
    { h2: 'Para seguir leyendo', body: list([
      '<a href="/guias/cuanto-cuesta-un-bot-de-whatsapp/">Cuánto cuesta un bot de WhatsApp</a>',
      '<a href="/guias/whatsapp-business-o-agente-con-ia/">WhatsApp Business o agente con IA: cuál te conviene</a>',
      '<a href="/alternativas/">Autopilot frente a otras plataformas de chatbots</a>',
    ]) },
  ],
  faq: [
    ['¿El cliente tiene que bajar una app?', 'No. Pide el turno por WhatsApp, como ya lo hace hoy.'],
    ['¿Qué pasa si dos personas piden el mismo horario?', 'El agente vuelve a verificar el horario justo antes de confirmar. Si se ocupó, ofrece el siguiente libre.'],
    ['¿Puedo seguir dando turnos a mano?', 'Sí. Los turnos que cargás vos en la agenda también cuentan, y el agente no ofrece esos horarios.'],
    ['¿Sirve si tengo varios profesionales?', 'Sí. Cada profesional tiene su agenda y sus servicios, y el agente ofrece sólo lo que cada uno hace.'],
  ],
  ctaTitle: 'Contanos cómo das turnos hoy',
  waText: 'Hola, quiero dar turnos por WhatsApp con el agente.', ctaLabel: 'Escribinos por WhatsApp',
  trialUrl: 'https://app.autopilot.com.ar/registro.html?rubro=salud&amp;utm_source=google&amp;utm_medium=cpc&amp;utm_campaign=turnos',
});

// Alternativas: sin precios de terceros (cambian seguido y las fuentes no coinciden). Comparación por forma de trabajo.
const ALT = [
  { slug: 'cliengo', name: 'Cliengo', site: 'cliengo.com', es: 'una plataforma argentina de chatbots para web y WhatsApp, muy usada para captar y calificar consultas de ventas' },
  { slug: 'botmaker', name: 'Botmaker', site: 'botmaker.com', es: 'una plataforma para que equipos de atención y marketing armen y operen bots de WhatsApp a escala' },
  { slug: 'treble', name: 'Treble', site: 'treble.ai', es: 'una plataforma de WhatsApp para empresas medianas y grandes, enfocada en campañas, encuestas y conversaciones a escala' },
  { slug: 'wati', name: 'Wati', site: 'wati.io', es: 'una plataforma internacional de WhatsApp Business API con bandeja compartida, campañas y un constructor de bots' },
];
const altRows = [
  ['Quién arma el bot', 'Tu equipo, con el constructor de la plataforma y su ayuda inicial', 'Nosotros, a partir de cómo atendés hoy'],
  ['Precio', 'Plan mensual y, en general, costos por conversación o mensaje según el plan (ver su web)', 'Abono fijo en USD desde 99 por mes; la integración con tu sistema se cotiza aparte'],
  ['Turnos y señas', 'Según el plan o con integraciones externas', 'Turnero propio con Google Calendar y seña con Mercado Pago (plan Negocio)'],
  ['Conexión con tu sistema', 'Con APIs o integraciones que arma tu equipo', 'La hacemos nosotros: ERP, sistema de laboratorio, planillas'],
  ['Soporte', 'Mesa de ayuda de la plataforma', 'Hablás con quien armó tu agente, por WhatsApp'],
];
const altTable = (name) => `<div class="table-wrap"><table class="table"><thead><tr><th></th><th>${name} (forma de trabajo habitual)</th><th>Autopilot</th></tr></thead><tbody>${altRows.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>`;
for (const a of ALT) pages.push({
  path: `/alternativas/${a.slug}/`, short: `Alternativa a ${a.name}`, crumb: ['/alternativas/', 'Alternativas'],
  title: `Alternativa a ${a.name} para empresas argentinas | Autopilot`,
  desc: `¿Buscás una alternativa a ${a.name}? Comparamos cómo trabaja cada uno: quién arma el bot, cómo se cobra, turnos, cobros con Mercado Pago y conexión con tu sistema.`,
  label: 'Alternativas', h1: `Alternativa a ${a.name}: cuándo te conviene cada uno`,
  lead: `${a.name} es ${a.es}. Autopilot trabaja distinto: te armamos el agente de WhatsApp a medida y lo conectamos con tu sistema. Acá va la comparación honesta.`,
  schema: { '@context': 'https://schema.org', '@type': 'WebPage', name: `Alternativa a ${a.name}`, about: [{ '@type': 'SoftwareApplication', name: a.name, url: 'https://' + a.site }, { '@type': 'Service', name: 'Agente de WhatsApp de Autopilot', provider }] },
  sections: [
    { h2: 'La diferencia en una tabla', body: altTable(a.name) + `<p class="small">Los planes y precios de ${a.name} cambian; revisalos en <a href="https://${a.site}" rel="nofollow noopener" target="_blank">${a.site}</a>. Comparación actualizada a diciembre de 2026.</p>` },
    { h2: `Cuándo te conviene ${a.name}`, body: `<p>Si tenés a alguien en tu equipo con tiempo para armar flujos, probar y ajustar el bot, y querés manejar todo vos desde una plataforma, ${a.name} es una buena opción.</p>` },
    { h2: 'Cuándo te conviene Autopilot', body: list([
      'No tenés quién arme y mantenga el bot, y preferís que lo haga alguien que entiende tu negocio.',
      'Necesitás que el agente consulte tu sistema: stock, precios, estudios, estado de pedidos.',
      'Querés turnos con seña o cobros con Mercado Pago dentro del mismo chat.',
      'Querés un abono fijo en USD y saber de antemano cuánto vas a pagar.',
    ]) },
    { h2: 'Un caso real', body: `<p>Para una red de laboratorios armamos el agente que lee órdenes médicas, cruza cada estudio con su sistema y deriva al call center cuando hace falta. Hoy atiende unas <strong>6.500 conversaciones y 36.000 mensajes por mes</strong>. <a href="/casos/laboratorio-biorossi/">Ver el caso →</a></p>` },
  ],
  faq: [
    [`¿Puedo pasarme de ${a.name} a Autopilot sin cambiar de número?`, 'En la mayoría de los casos sí: el número de WhatsApp se migra al nuevo proveedor. Lo vemos en el diagnóstico antes de tocar nada.'],
    ['¿Cuánto tarda en estar funcionando?', 'Depende de cuánto haya que conectar. Un agente que contesta consultas y da turnos sale en días; la integración con tu sistema lleva más.'],
  ],
  ctaTitle: `¿Estás evaluando ${a.name}? Charlemos antes`,
  waText: `Hola, estoy comparando Autopilot con ${a.name}.`, ctaLabel: 'Escribinos por WhatsApp',
});
pages.push({
  path: '/alternativas/', short: 'Alternativas', crumb: null,
  title: 'Alternativas a Cliengo, Botmaker, Treble y Wati en Argentina | Autopilot',
  desc: 'Comparación entre plataformas de chatbots de WhatsApp (Cliengo, Botmaker, Treble, Wati) y un agente armado a medida. Cuándo conviene cada opción.',
  label: 'Alternativas', h1: 'Plataforma de chatbots o agente armado a medida',
  lead: 'Las plataformas te dan las herramientas para que tu equipo arme el bot. Nosotros lo armamos y lo conectamos con tu sistema. Las dos cosas sirven; depende de quién tenga tiempo de hacerlo.',
  schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Alternativas a plataformas de chatbots de WhatsApp' },
  sections: [
    { h2: 'Comparaciones', body: `<div class="grid">${ALT.map(a => linkCard(`/alternativas/${a.slug}/`, `Alternativa a ${a.name}`, a.es.charAt(0).toUpperCase() + a.es.slice(1) + '.')).join('')}</div>` },
    { h2: 'En resumen', body: altTable('Plataformas de chatbots') },
  ],
  ctaTitle: 'Contanos qué estás evaluando',
  waText: 'Hola, estoy comparando opciones de bot de WhatsApp.', ctaLabel: 'Escribinos por WhatsApp',
});

// Guías (tools/guias/*.js): una página por archivo + índice /guias/.
const GUIAS_DIR = path.join(ROOT, 'tools/guias');
const guias = fs.readdirSync(GUIAS_DIR).filter(f => f.endsWith('.js')).sort().map(f => require(path.join(GUIAS_DIR, f)));
const author = { '@type': 'Person', name: 'Fernando Alonso', url: SITE + '/fernando-alonso/' };
for (const g of guias) {
  const url = SITE + '/guias/' + g.slug + '/';
  pages.push({
    path: '/guias/' + g.slug + '/', short: g.short, crumb: ['/guias/', 'Guías'], guia: g.updated || g.date,
    title: g.title, desc: g.desc, label: g.label, h1: g.h1, lead: g.lead,
    schema: { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, datePublished: g.date, dateModified: g.updated || g.date, author, publisher: provider, mainEntityOfPage: url, inLanguage: 'es-AR' },
    sections: g.sections.map(x => ({ ...x, body: x.body.replace(/<table class="table">([\s\S]*?)<\/table>/g, '<div class="table-wrap"><table class="table">$1</table></div>') })),
    faq: g.faq,
  });
}
pages.push({
  path: '/guias/', short: 'Guías', crumb: null,
  title: 'Guías de automatización para pymes | Autopilot',
  desc: 'Guías prácticas para dueños de pymes: cuánto cuesta un bot de WhatsApp, cómo tomar pedidos sin perder mensajes y cómo saber cuánto te deja cada obra.',
  label: 'Guías', h1: 'Guías para ordenar tu negocio',
  lead: 'Lo que nos preguntan los dueños antes de automatizar, explicado con números y ejemplos de acá.',
  schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Guías de Autopilot', url: SITE + '/guias/', hasPart: guias.map(g => ({ '@type': 'Article', headline: g.h1, url: SITE + '/guias/' + g.slug + '/' })) },
  sections: [{ h2: 'Todas las guías', body: `<div class="grid">${guias.map(g => linkCard('/guias/' + g.slug + '/', g.short, strip(g.lead))).join('')}</div>` }],
  faq: null,
});

console.log(pages.map(page));

// Conserva las entradas existentes y agrega las páginas que todavía no están.
const sitemapPath = path.join(ROOT, 'sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath, 'utf8');
const eol = sitemap.includes('\r\n') ? '\r\n' : '\n';
const missing = pages.filter(p => !sitemap.includes(`<loc>${SITE + p.path}</loc>`));
if (missing.length) {
  const entries = missing.map(p => `  <url><loc>${SITE + p.path}</loc><lastmod>2026-11-16</lastmod><priority>0.8</priority></url>`).join(eol);
  sitemap = sitemap.replace('</urlset>', entries + eol + '</urlset>');
  fs.writeFileSync(sitemapPath, sitemap);
}
