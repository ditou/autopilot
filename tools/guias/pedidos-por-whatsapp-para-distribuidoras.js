module.exports = {
  slug: 'pedidos-por-whatsapp-para-distribuidoras',
  short: 'Pedidos por WhatsApp en distribuidoras',
  title: 'Tomar pedidos por WhatsApp en distribuidoras | Autopilot',
  desc: 'Cómo tomar pedidos mayoristas por WhatsApp en tu distribuidora: listas de precios, stock real, cuenta corriente, mínimos, reparto por zona y automatización.',
  label: 'Guía · Distribuidoras',
  h1: 'Cómo tomar pedidos por WhatsApp en una distribuidora sin frenar el depósito',
  lead: 'Para tomar pedidos por WhatsApp en una distribuidora sin trabar el depósito necesitás aplicar las reglas reales del negocio desde el primer mensaje: la lista de precios de cada cliente, el stock disponible, el mínimo de compra, su cuenta corriente y el día de reparto de su zona. Ordenar esos datos en WhatsApp Business frena el desorden inicial, y cuando el volumen crece, un agente con IA conectado a tu sistema arma la nota de pedido solo y deriva al vendedor únicamente los casos especiales.',
  date: '2026-12-07',
  updated: '2026-12-15',
  sections: [
    {
      h2: 'Por qué tomar pedidos mayoristas por WhatsApp es distinto a un comercio',
      body: `<p>Si manejás una distribuidora de bebidas en San Martín, un mayorista de golosinas en Zona Oeste o una distribuidora de limpieza que abastece kioscos y autoservicios, sabés que tu WhatsApp funciona distinto al de un local a la calle. Si vendés al público en un comercio chico o en gastronomía, mirá nuestra guía sobre <a href="/guias/tomar-pedidos-por-whatsapp/">cómo tomar pedidos por WhatsApp</a> para mostrador y delivery.</p>
<p>En una distribuidora tus clientes son dueños de almacenes, kioscos, fiambrerías o bares que escriben mientras atienden gente, pasan quince artículos mezclados y dan por hecho que vos sabés qué lista pagan, cuándo pasa el camión por su cuadra y cuánto deben en cuenta corriente.</p>
<p>Además, los pedidos mayoristas por WhatsApp caen todos juntos en las mismas horas: la tarde anterior al reparto o antes de cerrar la carga del camión. Si un vendedor o administración tiene que escuchar audios, chequear stock, buscar la lista correcta y cargar la nota a mano para cuarenta comercios seguidos, el cuello de botella aparece todos los días.</p>`
    },
    {
      h2: 'Los seis cuellos de botella en los pedidos mayoristas por WhatsApp',
      body: `<p>Cuando la toma de pedidos depende de leer chats rápido y acordarse de memoria las condiciones de cada comercio, se repiten seis problemas:</p>
<h3>1. Listas de precios distintas por cliente o categoría</h3>
<p>Tenés lista minorista para el comercio chico, mayorista para el autoservicio que lleva volumen y precios especiales para revendedores. Si alguien responde apurado con la lista equivocada o con un PDF viejo, perdés margen o terminás discutiendo la factura cuando el chofer baja la mercadería.</p>
<h3>2. Stock real que cambia durante el día</h3>
<p>A las nueve quedaban treinta fardos de gaseosa y a las once ya se reservaron todos. Si quien contesta WhatsApp mira una planilla vieja o no chequea el depósito, confirma mercadería que no hay y después toca llamar al kiosquero para reemplazar marcas o mandar el camión incompleto.</p>
<h3>3. Mínimos de compra y bultos cerrados</h3>
<p>Muchos clientes piden tres unidades de un producto que sale solo por caja de doce, o pasan un pedido de $60.000 cuando tu mínimo de envío es $150.000. Explicar esas reglas chat por chat consume tiempo y atrasa el armado.</p>
<h3>4. Cuenta corriente y límites de crédito</h3>
<p>Es uno de los frenos más caros. Se toma el pedido, el depósito arma los bultos y recién al facturar salta que el comercio tiene facturas vencidas o superó su tope de cuenta corriente. La mercadería queda parada y administración tiene que llamar sobre la hora.</p>
<h3>5. Días de reparto por zona y horarios de corte</h3>
<p>Si repartís martes y viernes en Zona Oeste y miércoles en Zona Sur, con corte a las 15:00 del día anterior, un pedido tardío genera confusión. El almacenero cree que el camión pasa mañana porque nadie le avisó que quedó para la vuelta siguiente.</p>
<h3>6. Pedidos repetidos y audios desde el mostrador</h3>
<p>El cliente mayorista rara vez llena un formulario. Manda un audio largo con ruido de heladeras dictando marcas abreviadas, o escribe "mandame lo mismo de la semana pasada, sacale las galletitas y agregame dos packs de agua". Buscar la factura anterior y pasar todo en limpio come horas.</p>`
    },
    {
      h2: 'Paso a paso para ordenar pedidos por WhatsApp sin contratar nada',
      body: `<p>Antes de pagar una herramienta, ordená el canal con WhatsApp Business y una planilla prolija. Con estos seis pasos bajás los errores de armado y facturación:</p>
<ol>
<li><strong>Codificá cada cliente en el contacto:</strong> guardá los números con categoría y zona, por ejemplo "Almacén Don Julio [MAY-ZO]" o "Kiosco La Esquina [MIN-ZS]". Así cualquiera sabe en dos segundos qué lista corresponde y qué día pasa el camión.</li>
<li><strong>Mantené una planilla madre de precios y faltantes:</strong> centralizá las listas (minorista, mayorista y especial) en un solo archivo con una columna de stock disponible o agotado que administración actualiza a primera hora.</li>
<li><strong>Armá respuestas rápidas con la barra (/):</strong>
  <ul class="list">
    <li><strong>/reparto</strong> con los días de entrega por zona y el horario de corte.</li>
    <li><strong>/minimo</strong> aclarando monto mínimo de envío y artículos por bulto cerrado.</li>
    <li><strong>/lista-may</strong> y <strong>/lista-min</strong> con los precios vigentes de cada categoría.</li>
    <li><strong>/corte</strong> avisando que el pedido entró tarde y pasa al reparto siguiente.</li>
  </ul>
</li>
<li><strong>Chequeá cuenta corriente antes de pasar al depósito:</strong> ningún pedido baja a armado sin confirmar si el cliente está habilitado, si tiene saldo vencido o si paga contra entrega.</li>
<li><strong>Mandá siempre un resumen escrito:</strong> después de un audio o un "lo mismo de la semana pasada", devolvé artículos, bultos, total estimado y fecha de reparto. Recién con el ok del cliente se cierra la nota.</li>
<li><strong>Sacá cada pedido del chat apenas se confirma:</strong> volcá la compra a tu sistema de gestión o a una planilla compartida con cliente, zona, detalle y condición de pago. Nunca dejes pedidos sueltos en el celular de un vendedor.</li>
</ol>`
    },
    {
      h2: 'Cómo funciona un agente con IA conectado a tu sistema de gestión',
      body: `<p>Cuando tenés decenas o cientos de comercios activos pidiendo todas las semanas, ordenar a mano deja de alcanzar. Un bot viejo con menús numéricos tampoco sirve en este rubro: ningún dueño de almacén va a apretar "opción 1, después opción 4" para pedir veinte artículos.</p>
<p>Un <a href="/agente-whatsapp/">agente de WhatsApp</a> preparado para <a href="/rubros/distribuidoras/">distribuidoras y mayoristas</a> conversa como un vendedor ordenado y trabaja conectado a tus datos reales. En la práctica, el recorrido de un pedido funciona así:</p>
<ul class="list">
<li><strong>Identifica al cliente y su lista:</strong> reconoce el número que escribe, sabe si es cliente minorista, mayorista o de una categoría especial y responde siempre con los precios que le corresponden a esa cuenta.</li>
<li><strong>Entiende texto, audios y pedidos repetidos:</strong> transcribe audios enviados desde el mostrador, interpreta abreviaturas comunes y puede tomar un "lo mismo de la semana pasada" usando el historial para proponer el pedido base con los cambios que pida el cliente.</li>
<li><strong>Consulta stock real y reglas comerciales:</strong> verifica disponibilidad en tu sistema antes de confirmar, avisa si un artículo está en falta y controla mínimos de compra y bultos cerrados antes de cerrar el carrito.</li>
<li><strong>Valida cuenta corriente y día de reparto:</strong> informa cuándo pasa el camión por la zona del cliente según el horario de corte y, si la cuenta tiene saldo vencido o supera el límite de crédito configurado, frena la confirmación automática y avisa a administración.</li>
<li><strong>Deja la nota de pedido cargada:</strong> una vez que el cliente aprueba el resumen, la orden queda registrada en tu sistema mediante una <a href="/servicios/integracion-de-sistemas/">integración con tu sistema de gestión</a>, lista para preparar y facturar sin doble carga manual.</li>
<li><strong>Deriva a un vendedor cuando hace falta:</strong> si el cliente pide una bonificación especial por volumen, quiere abrir cuenta corriente nueva, discute una factura o hace un reclamo por mercadería rota, el agente deriva la conversación a una persona de tu equipo con todo el contexto.</li>
</ul>
<p>Si querés ver en vivo cómo conversa un agente automático antes de pensarlo para tu operación, podés probar nuestra <a href="/demo-bot-prospectos">demo interactiva del agente de WhatsApp</a>.</p>`
    },
    {
      h2: 'A mano vs. agente de WhatsApp en una distribuidora',
      body: `<p>La diferencia entre atender el canal a mano y automatizar la toma de pedidos mayoristas se nota sobre todo en las horas previas al cierre del reparto:</p>
<table class="table">
  <thead>
    <tr>
      <th>Proceso</th>
      <th>A mano con WhatsApp Business</th>
      <th>Con agente de WhatsApp conectado</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Lista de precios</strong></td>
      <td>Se busca a mano qué categoría tiene el cliente y se revisa la planilla.</td>
      <td>Identifica al cliente y cotiza con su lista asignada al instante.</td>
    </tr>
    <tr>
      <td><strong>Stock y faltantes</strong></td>
      <td>Se consulta al depósito o al sistema por cada duda, con demoras.</td>
      <td>Consulta stock real y avisa faltantes antes de confirmar el pedido.</td>
    </tr>
    <tr>
      <td><strong>Mínimos y cuenta corriente</strong></td>
      <td>A veces se descubre el bloqueo recién al facturar.</td>
      <td>Controla mínimo, bultos y reglas de crédito antes de cargar la nota.</td>
    </tr>
    <tr>
      <td><strong>Audios y pedidos repetidos</strong></td>
      <td>Un vendedor escucha el audio y busca la factura anterior a mano.</td>
      <td>Interpreta audios y arma el borrador a partir del pedido habitual.</td>
    </tr>
    <tr>
      <td><strong>Carga en el sistema</strong></td>
      <td>Administración copia ítem por ítem al ERP o planilla.</td>
      <td>Deja la nota de pedido cargada y deriva solo los casos especiales.</td>
    </tr>
  </tbody>
</table>`
    },
    {
      h2: 'Cuándo conviene automatizar y cuándo todavía no',
      body: `<p>Automatizar la toma de pedidos por WhatsApp en una distribuidora rinde cuando los vendedores pasan más tiempo transcribiendo audios y copiando códigos que abriendo cuentas nuevas, o cuando el depósito se frena porque llegan pedidos con precios viejos, mercadería sin stock o clientes bloqueados por saldo.</p>
<p>En Autopilot los planes del agente de WhatsApp están en dólares por mes: <strong>Inicial (USD 99/mes)</strong> para un local que contesta consultas, precios y catálogo, escucha audios y lee fotos y pasa los datos a una persona; <strong>Negocio (USD 179/mes — promo USD 119 los primeros 3 meses para los primeros 10 clientes)</strong> que suma pedidos y cobros con Mercado Pago, turnos con Google Calendar, seguimiento y reseñas; y <strong>Pro (USD 399/mes)</strong> pensado para operaciones con varias sucursales, CRM e integraciones. Con pago anual pagás 10 meses y usás 12, y podés probarlo 7 días gratis con soporte por WhatsApp. La integración específica con el sistema de gestión de tu distribuidora se cotiza aparte según la herramienta que uses.</p>
<p>Ahora bien, hay casos donde <strong>no conviene automatizar todavía</strong> y es mejor seguir con WhatsApp Business ordenado a mano:</p>
<ul class="list">
<li><strong>Cartera chica de clientes:</strong> si recibís pocos pedidos por semana y un vendedor o vos mismo contestan todo sin atrasarse, el orden manual con respuestas rápidas alcanza.</li>
<li><strong>Sin precios ni stock cargados en ningún lado:</strong> si todavía definís cada precio a ojo o tenés que caminar al galpón para ver si quedan cajas, primero ordená tus listas en una planilla o sistema. Un agente necesita datos confiables para responder bien.</li>
<li><strong>Ventas que se negocian de cero en cada operación:</strong> si cada pedido implica regatear precios, plazos y condiciones distintas en cada charla, el canal sigue siendo trabajo de un vendedor humano y no de toma automática.</li>
</ul>`
    }
  ],
  faq: [
    [
      '¿El agente puede manejar distintas listas de precios según el cliente?',
      'Sí. Al identificar al comercio por su número o código de cliente, el agente aplica la lista que le corresponde (minorista, mayorista o categoría especial) sin mostrarle precios de otras listas.'
    ],
    [
      '¿Qué pasa si un cliente manda un audio largo o pide lo mismo de la semana pasada?',
      'El agente entiende audios enviados por WhatsApp y puede tomar como base el pedido habitual del cliente, aplicar los cambios que pida y devolver un resumen escrito con cantidades y totales para que confirme antes de cargar la nota.'
    ],
    [
      '¿Cómo se conecta con el sistema de gestión o ERP que ya usamos en la distribuidora?',
      'Se integra mediante conectores o API con tu sistema actual para consultar precios, stock y estado de cuenta, y dejar la nota de pedido cargada. Esa integración a medida se evalúa y cotiza aparte según el software que uses.'
    ],
    [
      '¿Qué hace el agente si un cliente tiene cuenta corriente vencida o no llega al mínimo de compra?',
      'Si no alcanza el mínimo de compra o pide unidades sueltas de un artículo que sale por bulto cerrado, le avisa en el momento para que ajuste el pedido. Si la cuenta corriente está excedida o vencida, frena la carga automática y deriva el chat a tu equipo de administración o ventas.'
    ],
    [
      '¿WhatsApp cobra aparte por cada mensaje cuando se automatizan los pedidos mayoristas?',
      'La API oficial de WhatsApp de Meta tiene tarifas por conversación según la categoría del mensaje, aunque las respuestas iniciadas por el cliente suelen tener costos bajos o bonificados. Como esos valores dependen del proveedor y de los cuadros vigentes de Meta, conviene verificarlos antes de activar la línea.'
    ]
  ]
};
