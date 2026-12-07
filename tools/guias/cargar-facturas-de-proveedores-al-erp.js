module.exports = {
  slug: 'cargar-facturas-de-proveedores-al-erp',
  short: 'Cargar facturas de proveedores al ERP',
  title: 'Cargar facturas de proveedores al ERP con IA | Autopilot',
  desc: 'Cómo cargar facturas de proveedores automáticamente en tu ERP con lectura de facturas con IA: validaciones, controles, qué queda humano y por dónde empezar.',
  label: 'Guía · Documentos e IA',
  h1: 'Cómo cargar facturas de proveedores automáticamente al ERP',
  lead: 'Para cargar facturas de proveedores automáticamente en un ERP sin tipear a mano, el flujo combina lectura de facturas con IA, validaciones contra tu padrón de proveedores y tus órdenes de compra, y una integración que impacta el comprobante en tu sistema. Los PDF y las fotos que llegan por mail o WhatsApp se leen y se controlan antes de entrar a la contabilidad. Solo las facturas con diferencias, datos dudosos o fuera de regla pasan a revisión de una persona.',
  date: '2026-12-07',
  sections: [
    {
      h2: 'Cómo funciona la lectura de facturas con IA de punta a punta',
      body: `<p>En muchas distribuidoras y pymes argentinas, las facturas de compra llegan por canales distintos: un proveedor manda el PDF por mail, otro lo pasa por WhatsApp y el fletero deja una copia en papel en el depósito. Después alguien de administración abre cada archivo, tipea los datos en el sistema y vuelve a revisar si algo no cierra.</p>
<p>Con <a href="/servicios/lectura-de-documentos-con-ia/">lectura de facturas con IA</a>, el circuito sigue cinco pasos desde que entra el comprobante hasta que queda registrado:</p>
<ol>
<li><strong>Recepción unificada:</strong> los PDF que llegan a la casilla de compras y las fotos que saca el depósito por WhatsApp entran al mismo flujo.</li>
<li><strong>Extracción de datos:</strong> la IA lee el CUIT del proveedor, tipo de comprobante (A, B o C, notas de crédito o débito), punto de venta, número, fecha de emisión y vencimiento, importe neto, alícuotas de IVA, percepciones e ítems con cantidad y precio unitario.</li>
<li><strong>Validación automática:</strong> el sistema cruza esos datos contra tu padrón de proveedores, revisa que el comprobante no esté duplicado, chequea que los importes sumen bien y compara contra la orden de compra o el remito.</li>
<li><strong>Carga en el ERP:</strong> si pasa los controles, los datos se envían a tu sistema de gestión (por ejemplo Tango, Bejerman, Odoo o un sistema propio) según el formato que admita.</li>
<li><strong>Bandeja de excepciones:</strong> si falta un dato, la foto salió borrosa o el precio difiere del pactado, la factura queda frenada para que la revise una persona.</li>
</ol>
<p>La ventaja frente a lectores viejos es que la IA no depende de plantillas fijas por proveedor. Aunque un proveedor cambie el diseño de su PDF o agregue columnas, el sistema interpreta los campos igual que alguien de administración.</p>`
    },
    {
      h2: 'Los errores típicos de cargar facturas a mano en una pyme o distribuidora',
      body: `<p>Cuando sube el volumen de compras, tipear comprobantes a mano termina costando plata y trabando el cierre contable. En <a href="/rubros/distribuidoras/">distribuidoras con muchos proveedores y reposición semanal</a>, suelen repetirse cuatro problemas concretos.</p>
<h3>1. Comprobantes duplicados o mal tipeados</h3>
<p>Un proveedor manda la factura por mail el martes y el jueves llega impresa con el camión. Si dos personas cargan compras o alguien invierte un dígito en el punto de venta (0004 en vez de 0005), el sistema no avisa que ya existía. El saldo del proveedor queda inflado y aparece el riesgo de pagar dos veces.</p>
<h3>2. Percepciones e IVA mal discriminados</h3>
<p>Una misma factura en Argentina puede traer IVA al 21%, artículos al 10,5%, conceptos exentos, percepción de Ingresos Brutos de CABA, percepción de ARBA y percepción de IVA. En el apuro es fácil cargar una percepción dentro del neto o equivocar la jurisdicción, y después el contador tiene que corregir comprobante por comprobante al armar el subdiario de IVA Compras.</p>
<h3>3. Diferencias de precio o cantidad que pasan de largo</h3>
<p>Si el proveedor subió un artículo de $10.000 a $11.500 sin avisar, o facturó 30 cajas cuando al depósito entraron 28, quien tipea facturas de corrido rara vez tiene tiempo de revisar línea por línea contra la orden de compra. La diferencia entra al costo y compras pierde la ventana para pedir nota de crédito.</p>
<h3>4. Facturas frenadas hasta el vencimiento</h3>
<p>Mientras los comprobantes quedan en un correo o en una pila de papeles, el stock valorizado se atrasa y tesorería no ve con tiempo qué tiene que pagar la semana siguiente. Cuando aparecen sobre la fecha, se pierden descuentos por pronto pago y se desordena la caja.</p>`
    },
    {
      h2: 'Qué controles conviene automatizar antes de impactar en el ERP',
      body: `<p>Leer un PDF rápido sirve de poco si entran datos erróneos a la contabilidad. Lo que vuelve confiable cargar facturas de proveedores automáticamente son las reglas de validación previas al ERP.</p>
<table class="table">
<thead>
<tr>
<th>Control</th>
<th>Qué verifica el sistema</th>
<th>Qué hace si hay un desvío</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Padrón de proveedores</strong></td>
<td>CUIT existente, activo y acorde al tipo de comprobante (A, B o C).</td>
<td>Frena la carga y avisa para revisar si es alta nueva o error fiscal.</td>
</tr>
<tr>
<td><strong>Duplicados</strong></td>
<td>Combinación de CUIT, tipo, punto de venta y número ya registrado.</td>
<td>Bloquea el ingreso y muestra la factura previa.</td>
</tr>
<tr>
<td><strong>Suma de importes</strong></td>
<td>Neto gravado + IVA por alícuota + percepciones + exento igual al total.</td>
<td>Deriva a revisión manual y señala la diferencia exacta.</td>
</tr>
<tr>
<td><strong>Cruce con orden de compra</strong></td>
<td>Cantidades y precios unitarios contra lo pedido o recibido, con tolerancia definida.</td>
<td>Si supera la tolerancia o aparece un flete no pactado, deriva a compras.</td>
</tr>
<tr>
<td><strong>Fechas y período</strong></td>
<td>Fecha dentro del período contable abierto y vencimiento coherente.</td>
<td>Deja la factura en espera para confirmar en qué mes imputarla.</td>
</tr>
</tbody>
</table>
<p>Una vez validada la factura, entra la capa de <a href="/servicios/integracion-de-sistemas/">integración de sistemas</a>. Sistemas como Tango, Bejerman, Odoo o un software propio reciben comprobantes por vías distintas: API, importación de archivos o base intermedia. La conexión se arma a medida según cómo trabaja tu ERP y tu plan de cuentas.</p>`
    },
    {
      h2: 'Qué se mantiene humano y cuándo NO conviene automatizar',
      body: `<p>Automatizar la carga de comprobantes no implica sacar a administración ni dejar que el sistema pague solo. La IA absorbe la lectura y los controles repetitivos; las decisiones que tocan plata quedan en tu equipo.</p>
<h3>Qué conviene dejar siempre en manos de una persona</h3>
<ul class="list">
<li><strong>Desvíos contra la orden de compra:</strong> si un proveedor facturó más caro o mandó menos mercadería, compras decide si reclama nota de crédito, frena el pago o acepta la diferencia.</li>
<li><strong>Proveedores nuevos:</strong> antes de ingresar el primer comprobante de un CUIT nuevo, administración verifica los datos fiscales, la condición frente al IVA y el CBU.</li>
<li><strong>Fotos borrosas o datos dudosos:</strong> un papel arrugado, una foto con poca luz o un sello arriba del número siempre pasan a revisión humana.</li>
<li><strong>Aprobación de pagos:</strong> registrar la factura en el ERP es un paso operativo; autorizar la transferencia sigue siendo decisión del dueño o de finanzas.</li>
</ul>
<h3>Cuándo NO conviene automatizar</h3>
<p>Hay tres casos donde conviene seguir cargando a mano:</p>
<ul class="list">
<li><strong>Bajo volumen:</strong> si recibís veinte o treinta facturas por mes, alguien de administración las carga en un rato y no justifica una integración a medida.</li>
<li><strong>Sin orden interno en compras:</strong> si no tenés padrón de proveedores limpio ni registro de qué se pidió y a qué precio, primero ordená el circuito y después automatizá.</li>
<li><strong>Sistema completamente cerrado:</strong> si tu programa viejo no tiene API ni importador de archivos y no planeás cambiarlo, te conviene empezar solo por exportar a una planilla para controlar más rápido.</li>
</ul>`
    },
    {
      h2: 'Por dónde empezar para cargar facturas de proveedores automáticamente',
      body: `<p>No hace falta cambiar de ERP ni frenar la operación diaria para arrancar. Un orden práctico de cinco pasos evita retrabajo:</p>
<ol>
<li><strong>Centralizá la entrada:</strong> usá una sola casilla de correo para proveedores (por ejemplo facturas@ de tu dominio) y un canal definido de WhatsApp para fotos del depósito.</li>
<li><strong>Medí tu volumen real:</strong> agarrá un mes típico y mirá cuántas facturas entran, cuántos proveedores concentran el grueso y qué proporción llega en PDF digital frente a fotos en papel.</li>
<li><strong>Probá la lectura con tus comprobantes:</strong> antes de tocar el ERP, verificá cómo interpreta la IA tus facturas reales con sus percepciones y formatos. Podés probarlo directo en nuestra <a href="/demo-facturas">demo de lectura de facturas</a>.</li>
<li><strong>Definí reglas con administración y tu contador:</strong> acordá qué campos son obligatorios, qué tolerancia de precio aceptás sin frenar el comprobante y cómo se imputan IVA y percepciones.</li>
<li><strong>Conectá por etapas:</strong> empezá generando un borrador revisable o un archivo listo para importar. Cuando el equipo ve que los números cierran todos los días, pasás a carga directa para las facturas limpias y dejás en bandeja manual solo las excepciones.</li>
</ol>`
    },
    {
      h2: 'Carga manual vs. lectura con IA: qué cambia en el día a día',
      body: `<p>Dejar de tipear comprobantes uno por uno cambia sobre todo el orden administrativo y la velocidad para detectar errores de facturación:</p>
<table class="table">
<thead>
<tr>
<th>Etapa</th>
<th>Carga manual en el ERP</th>
<th>Lectura con IA y validación</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Recepción</strong></td>
<td>Facturas repartidas entre mails, WhatsApp y carpetas.</td>
<td>Todo entra a un solo canal, sea PDF o foto.</td>
</tr>
<tr>
<td><strong>Cabecera e impuestos</strong></td>
<td>Se tipea CUIT, número, IVA y percepciones a mano.</td>
<td>La IA extrae los campos y chequea que la suma cierre.</td>
</tr>
<tr>
<td><strong>Ítems y precios</strong></td>
<td>Por falta de tiempo suele cargarse solo el total.</td>
<td>Lee línea por línea y cruza contra la orden de compra.</td>
</tr>
<tr>
<td><strong>Duplicados</strong></td>
<td>Aparecen tarde o al conciliar cuenta corriente.</td>
<td>Se bloquean antes de entrar al sistema.</td>
</tr>
<tr>
<td><strong>Trabajo del equipo</strong></td>
<td>Horas copiando datos de una pantalla a otra.</td>
<td>Revisa solo casos dudosos y diferencias reales.</td>
</tr>
</tbody>
</table>
<p>Si tu equipo dedica buena parte de la semana a tipear facturas de compra, probar la lectura sobre tus propios comprobantes es la forma más directa de ver qué parte conviene automatizar y qué controles necesita tu operación.</p>`
    }
  ],
  faq: [
    [
      '¿La IA puede leer fotos sacadas con el celular o solo PDF electrónicos?',
      'Puede leer tanto PDF digitales como facturas escaneadas o fotos sacadas con el celular en el depósito. Si una foto llega borrosa o cortada, el sistema la marca como dudosa y la deriva a una persona en vez de adivinar.'
    ],
    [
      '¿Sirve para Tango, Bejerman, Odoo o un sistema hecho a medida?',
      'La lectura de facturas con IA es independiente del ERP. La conexión con sistemas como Tango, Bejerman, Odoo o desarrollos propios se arma a medida según lo que admita cada sistema, sea por API, importador de archivos o tabla intermedia.'
    ],
    [
      '¿Qué pasa si la IA interpreta mal un importe o una percepción?',
      'Antes de enviar datos al ERP, el sistema controla que neto, IVA por alícuota, percepciones y exento sumen el total del comprobante, y valida CUIT y número. Si algo no cierra, frena la carga y avisa para revisión manual.'
    ],
    [
      '¿También detecta percepciones de Ingresos Brutos e IVA en varias alícuotas?',
      'Sí. Se configura para separar cada alícuota de IVA (21%, 10,5%, 27%) y las percepciones que figuren en la factura, respetando la estructura de tu administración y estudio contable.'
    ],
    [
      '¿Hace falta cambiar de ERP para cargar facturas de proveedores automáticamente?',
      'No. Mantenés el sistema de gestión que ya usás y sumás adelante la capa de lectura y validación. Incluso se puede empezar generando un archivo para importar antes de conectar la carga directa.'
    ]
  ]
};
