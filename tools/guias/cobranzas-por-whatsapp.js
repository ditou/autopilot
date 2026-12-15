module.exports = {
  slug: 'cobranzas-por-whatsapp',
  short: 'Automatizar cobranzas por WhatsApp',
  title: 'Automatizar cobranzas por WhatsApp en tu pyme | Autopilot',
  desc: 'Cómo automatizar cobranzas por WhatsApp y cobrar a clientes morosos en tu pyme: recordatorios, link de pago, promesas, conciliación y API oficial.',
  label: 'Guía · WhatsApp',
  h1: 'Cómo automatizar cobranzas por WhatsApp sin dañar la relación con tus clientes',
  lead: 'Para automatizar cobranzas por WhatsApp en una pyme o distribuidora con cuenta corriente necesitás tres cosas: una secuencia de recordatorios antes y después del vencimiento con tono respetuoso, conciliación diaria para no reclamar lo que ya entró y la API oficial de WhatsApp para evitar bloqueos de tu número. Cuando el cliente responde con una promesa de pago o un reclamo, el flujo frena los avisos y deriva el caso a una persona.',
  date: '2026-12-07',
  updated: '2026-12-15',
  sections: [
    {
      h2: 'Por qué la cobranza en cuenta corriente se traba cuando se hace a mano',
      body: `<p>En una distribuidora de bebidas, un mayorista de ferretería o cualquier pyme que vende a 15 o 30 días, cobrar suele ser la tarea que nadie quiere agarrar. Los vendedores prefieren vender y evitan reclamar plata para no incomodar al comprador. Administración, mientras tanto, manda mensajes sueltos cuando se acuerda o cuando ya pasaron dos semanas del vencimiento.</p>
<p>Ese desorden termina generando cuatro problemas concretos en la caja y en el trato diario con tus clientes:</p>
<ul class="list">
<li><strong>Olvidos que se estiran:</strong> muchos comercios chicos no dejan de pagar por mala fe, sino porque tienen veinte proveedores y pagan primero al que les recordó a tiempo.</li>
<li><strong>Reclamos equivocados:</strong> si mandás un mensaje apurado sin revisar el banco, le terminás reclamando una factura de $240.000 a un cliente que transfirió ayer a la tarde.</li>
<li><strong>Promesas perdidas en el chat:</strong> el comprador responde "te transfiero el viernes a la mañana", el mensaje queda enterrado entre otros cincuenta chats y nadie verifica si cumplió.</li>
<li><strong>Tono inconsistente:</strong> según quién agarre el teléfono ese día, un aviso sale demasiado seco y el otro demasiado tibio.</li>
</ul>
<p>En <a href="/rubros/distribuidoras/">distribuidoras que trabajan con cuenta corriente</a>, ordenar este circuito es clave porque el capital de trabajo depende de cobrar a término sin perder clientes buenos.</p>`
    },
    {
      h2: 'Cómo cobrarle a los morosos por WhatsApp sin llamar uno por uno',
      body: `<p>Si tenés treinta o cien clientes con saldo vencido, sentarte a llamar uno por uno te consume toda la mañana y terminás pateando la tarea. Para cobrarle a los morosos por WhatsApp de forma ordenada, podés seguir este circuito paso a paso:</p>
<ol>
<li><strong>Armá la lista de deudores con monto y antigüedad:</strong> antes de mandar un solo mensaje, bajá de tu planilla o sistema el listado conciliado con el banco. Anotá nombre, teléfono, número de factura, importe exacto y días de atraso (por ejemplo: de 1 a 7 días, de 8 a 20 días y más de 20 días), porque no se le escribe igual al que se olvidó ayer que al que debe hace un mes.</li>
<li><strong>Mandá un primer recordatorio amable con link de pago de Mercado Pago:</strong> para vencimientos recientes, enviá un aviso corto y cordial con el detalle de la factura y un link de pago de Mercado Pago con el monto cargado. Cuanto menos pasos tenga que hacer el cliente desde el celular, más rápido te paga. Si el monto es alto, dejale también el alias para transferir.</li>
<li><strong>Enviá un segundo aviso pidiendo una fecha:</strong> si pasaron entre 5 y 7 días y no entró el pago ni hubo respuesta, mandá un segundo mensaje más directo preguntando para qué día puede programar el pago. Eso obliga a pasar del silencio a un compromiso concreto sin sonar agresivo.</li>
<li><strong>Registrá las promesas de pago:</strong> apenas el cliente responde "el jueves te transfiero", anotá esa fecha en la ficha del deudor y frená cualquier recordatorio automático hasta el viernes a la mañana. Si cumple, imputás el pago; si no entró la plata al día siguiente de la fecha pactada, recién ahí retomás el seguimiento.</li>
<li><strong>Pasá el caso a una persona cuando hace falta:</strong> si el cliente discute una factura, reclama mercadería fallada, debe varias boletas juntas o ya incumplió una promesa de pago, cortá los mensajes automáticos y derivá el chat a administración o al dueño para resolverlo por teléfono.</li>
</ol>
<p>Igual de importante es saber <strong>qué no hacer</strong> al cobrar por WhatsApp:</p>
<ul class="list">
<li><strong>No mandes mensajes amenazantes:</strong> los aprietes rompen la relación comercial y muchas veces hacen que el cliente deje de contestar.</li>
<li><strong>No escribas fuera de horario:</strong> evitá mandar cobranzas de noche, sábados a la tarde, domingos o feriados. Respetá el horario comercial de lunes a viernes.</li>
<li><strong>Nunca armes grupos de WhatsApp con morosos:</strong> ventilar deudas delante de otros clientes es un error grave de trato comercial y te puede traer problemas legales.</li>
</ul>
<p>Tené en cuenta cómo funciona el envío desde la API oficial: los recordatorios que inicia tu negocio (cuando el cliente no te escribió en las últimas 24 horas) salen como <strong>mensajes de plantilla de Meta</strong> aprobados en categoría utilidad. En Argentina cuestan unos USD 0,03 cada uno (tarifa aproximada de utilidad, vigente desde oct-2026), aunque el valor final depende del proveedor y conviene verificarlo en el cuadro vigente de Meta.</p>`
    },
    {
      h2: 'Cómo armar un recordatorio de pago por WhatsApp en cada etapa',
      body: `<p>Un buen recordatorio de pago por WhatsApp funciona cuando parece un aviso útil de administración y no un apriete. Siempre mandalo en horario comercial de lunes a viernes, identificá tu empresa, incluí el número de factura y el importe exacto, y cerrá con una pregunta simple.</p>
<p>Podés dividir la secuencia en cinco mensajes cortos según el estado de cada comprobante:</p>
<h3>1. Aviso preventivo (2 o 3 días antes del vencimiento)</h3>
<p>Sirve para que el cliente tenga la factura en el radar antes de que venza. El tono es de servicio:</p>
<p><strong>Ejemplo:</strong> "Hola Martín, te escribimos de Distribuidora Sur. Te recordamos que la factura 0004-00012840 por $185.000 vence el jueves 10. Si ya la tenés programada, desestimá este aviso. ¿Necesitás que te reenviemos el PDF?"</p>
<h3>2. Día del vencimiento</h3>
<p>Corto, claro y con el medio de pago listo para resolver en el momento:</p>
<p><strong>Ejemplo:</strong> "Hola Martín, hoy vence la factura 0004-00012840 por $185.000. Podés abonarla con este link de Mercado Pago [link] o por transferencia al alias distrisur.pagos (CUIT 30-00000000-0). Apenas transfieras, pasanos el comprobante por acá así lo imputamos."</p>
<h3>3. Primer aviso después del vencimiento (a los 3 o 5 días)</h3>
<p>Todavía sin confrontar. Dejá espacio por si hubo un error o si el pago se cruzó:</p>
<p><strong>Ejemplo:</strong> "Hola Martín, nos figura pendiente la factura 0004-00012840 por $185.000 que venció el jueves 10. ¿Pudiste realizar el pago o hubo algún inconveniente con la factura? Si ya transferiste, mandanos el comprobante y lo actualizamos."</p>
<h3>4. Seguimiento con mora más larga (a los 10 o 15 días)</h3>
<p>Más firme, pero siempre respetuoso, buscando una fecha concreta o pasar el tema a una persona:</p>
<p><strong>Ejemplo:</strong> "Hola Martín, seguimos con la factura 0004-00012840 por $185.000 vencida desde el jueves 10. Necesitamos confirmar una fecha de pago para mantener activa tu cuenta corriente. ¿Para qué día la podemos agendar o preferís que te llame Laura de administración?"</p>
<h3>5. Confirmación de pago recibido</h3>
<p>Muchos se saltean este mensaje y es el que más cuida el vínculo. Le da tranquilidad al cliente de que su pago quedó registrado:</p>
<p><strong>Ejemplo:</strong> "Recibimos tu pago de $185.000 por la factura 0004-00012840. Ya quedó imputado en tu cuenta corriente. Gracias por avisar."</p>`
    },
    {
      h2: 'Link de Mercado Pago, transferencia, promesas de pago y conciliación',
      body: `<p>Mandar recordatorios sirve de poco si pagar es engorroso o si después no sabés quién transfirió qué. Al automatizar cobranzas por WhatsApp tenés que resolver tres piezas juntas: el medio de pago, las promesas y la conciliación.</p>
<ol>
<li><strong>Link de pago o transferencia según el monto:</strong> para facturas chicas o medianas, el link de Mercado Pago ahorra trabajo porque lleva el importe exacto y te avisa cuando se acredita, sin depender de capturas de pantalla. Para pagos mayoristas grandes donde el cliente prefiere transferencia bancaria por costos de comisión, mandá siempre el alias, el CBU y el CUIT en texto copiable, y pedí que envíen el comprobante en el mismo chat.</li>
<li><strong>Registro de promesas de pago:</strong> si el cliente responde "el viernes cobro y te paso los $185.000", el sistema tiene que anotar esa fecha en su ficha y frenar los recordatorios automáticos hasta el viernes. Nada irrita más a un comprador que recibir otro aviso automático dos días después de haber pactado una fecha. Si llega el viernes a la tarde y el pago no entró, recién ahí se reactiva el seguimiento.</li>
<li><strong>Conciliación antes de cada tanda:</strong> antes de disparar los mensajes del día, los cobros acreditados en Mercado Pago y en el banco tienen que estar cargados en tu planilla o sistema de gestión. Si un pago entró ayer por transferencia desde la cuenta de un socio y nadie lo imputó, el bot le va a cobrar algo que ya saldó. Conviene fijar un horario fijo de conciliación a primera hora y enviar los recordatorios recién después.</li>
</ol>`
    },
    {
      h2: 'Cuándo escalar a una persona para cuidar la relación con el cliente',
      body: `<p>Automatizar la cobranza funciona bien para los recordatorios ordenados y las respuestas simples. El límite aparece apenas surge un problema comercial o una situación delicada: ahí el mensaje automático tiene que frenarse solo y avisarle a alguien de tu equipo.</p>
<table class="table">
  <thead>
    <tr>
      <th>Situación del cliente</th>
      <th>Qué hace el flujo automático</th>
      <th>Cuándo interviene una persona</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Pide reenvío de factura o alias</strong></td>
      <td>Envía el PDF, el link de Mercado Pago o los datos bancarios al instante.</td>
      <td>Solo si pide cambiar razón social o datos fiscales.</td>
    </tr>
    <tr>
      <td><strong>Avisa una fecha de pago</strong></td>
      <td>Registra la promesa, pausa recordatorios y agenda verificación.</td>
      <td>Si incumple la fecha pactada más de una vez.</td>
    </tr>
    <tr>
      <td><strong>Manda comprobante de transferencia</strong></td>
      <td>Acusa recibo y deja el comprobante vinculado al cliente para conciliar.</td>
      <td>Si el importe no coincide o la transferencia no impacta.</td>
    </tr>
    <tr>
      <td><strong>Reclama mercadería o factura mal hecha</strong></td>
      <td>Frena cualquier cobro automático y marca el caso como urgente.</td>
      <td>Siempre: administración o ventas revisa y emite nota de crédito si corresponde.</td>
    </tr>
    <tr>
      <td><strong>Deuda grande o varias facturas vencidas</strong></td>
      <td>No insiste con mensajes repetidos y deriva la conversación.</td>
      <td>Siempre: el dueño o encargado negocia un acuerdo de pago mano a mano.</td>
    </tr>
  </tbody>
</table>
<p>Dejar clara esa frontera protege tu cartera. El cliente percibe orden administrativo en los avisos de rutina y trato humano real cuando tiene un problema.</p>`
    },
    {
      h2: 'Riesgos de mandar masivos desde WhatsApp común y ventaja de la API oficial',
      body: `<p>Un error frecuente en pymes es intentar automatizar cobranzas usando el celular de la empresa con WhatsApp común, WhatsApp Business estándar o programas no oficiales que mandan mensajes masivos simulando clicks. Si enviás ochenta recordatorios seguidos desde una línea común, o si varios destinatarios te bloquean o reportan como spam, Meta puede suspender o bloquear tu número de forma permanente.</p>
<p>Quedarte sin el WhatsApp principal de tu distribuidora frena los pedidos, las consultas y la cobranza al mismo tiempo. Recuperar un número bloqueado por uso indebido suele ser lento y en muchos casos no se logra.</p>
<p>Para evitar ese riesgo existe la <strong>API oficial de WhatsApp (WhatsApp Business Platform)</strong>, que aporta tres ventajas claras para cobrar:</p>
<ul class="list">
<li><strong>Plantillas aprobadas por Meta:</strong> los recordatorios de pago se envían con plantillas revisadas de antemano en categoría utilidad, lo que reduce el riesgo de bloqueos cuando respetás buenas prácticas.</li>
<li><strong>Control de calidad y límites claros:</strong> podés monitorear cómo reciben los clientes tus avisos y frenar a tiempo si algún mensaje genera rechazo.</li>
<li><strong>Integración ordenada:</strong> permite conectar el estado de tu cuenta corriente, registrar promesas de pago y derivar chats a varios miembros de administración desde un solo panel, sin pasarse un celular de mano en mano.</li>
</ul>
<p>En la API oficial, Meta cobra por conversación según la categoría del mensaje. Esos costos dependen del proveedor y de los cuadros tarifarios vigentes de Meta, así que conviene verificarlos antes de activar el volumen mensual.</p>`
    },
    {
      h2: 'Cómo empezar a automatizar cobranzas y cuándo NO conviene hacerlo',
      body: `<p>Si querés ver en la práctica cómo conversa un flujo bien armado, podés probar nuestra <a href="/demo-bot-cobranzas">demo de bot de cobranzas por WhatsApp</a> para revisar tonos, registro de promesas y derivación a una persona.</p>
<p>En Autopilot tenés dos caminos según el tamaño de tu operación. El <a href="/agente-whatsapp/">agente de WhatsApp</a> con plan Negocio (USD 179/mes, con promo de lanzamiento a USD 119 los primeros 3 meses para los primeros 10 clientes) cubre pedidos, turnos, cobros con link de Mercado Pago y seguimiento, y el plan Pro (USD 399/mes) aplica para varias sucursales, CRM e integraciones (la integración con tu sistema se cotiza aparte), con 7 días de prueba gratis y soporte por WhatsApp. Si además necesitás conectar los recordatorios directo con tu ERP, tu planilla de cuentas corrientes o reglas propias de tu negocio, trabajamos con <a href="/servicios/automatizacion-whatsapp/">automatización de WhatsApp a medida</a>.</p>
<p>Ahora bien, automatizar no siempre es el primer paso. Conviene esperar y seguir a mano en estos tres casos:</p>
<ul class="list">
<li><strong>Menos de veinte clientes en cuenta corriente:</strong> si tenés pocos clientes activos y los conocés a todos, una planilla simple y avisos manuales ordenados dos veces por semana alcanzan.</li>
<li><strong>Cuentas corrientes desordenadas:</strong> si hoy no sabés con certeza qué factura está paga y cuál no, primero ordená la conciliación. Automatizar sobre saldos mal cargados solo multiplica reclamos erróneos.</li>
<li><strong>Operaciones puntuales de montos muy altos:</strong> si facturás pocos trabajos grandes por mes y cada pago se conversa directamente con el dueño o el contador del cliente, el seguimiento tiene que ser personal.</li>
</ul>`
    }
  ],
  faq: [
    [
      '¿Me pueden bloquear el número de WhatsApp si mando recordatorios de pago?',
      'Si mandás envíos masivos desde WhatsApp común o usando programas no oficiales, sí corrés riesgo de bloqueo. Usando la API oficial de WhatsApp con plantillas aprobadas por Meta, enviando en horario comercial y frenando los avisos cuando el cliente responde o paga, reducís drásticamente ese riesgo.'
    ],
    [
      '¿Qué pasa si un cliente dice que paga la semana que viene o reclama un error en la factura?',
      'Cuando el cliente indica una fecha de pago, el sistema registra la promesa y pausa los recordatorios hasta ese día. Si menciona un faltante de mercadería, un error de facturación o pide hablar con alguien, el flujo frena los avisos automáticos y deriva el chat a una persona de tu equipo.'
    ],
    [
      '¿Se puede cobrar con transferencia bancaria además de Mercado Pago?',
      'Sí. Podés enviar un link de Mercado Pago para acreditar el pago en forma directa y también incluir tu alias, CBU y CUIT para quienes prefieren transferir por banco, pidiendo el comprobante en el mismo chat para agilizar la conciliación.'
    ],
    [
      '¿Necesito cambiar mi número actual de WhatsApp para usar la API oficial?',
      'No necesariamente, aunque muchas pymes eligen usar un número dedicado para administración y cobranzas y dejar el otro para ventas. En ambos casos conviene revisar antes cómo tenés configurada la línea actual.'
    ],
    [
      '¿Cuánto cobra Meta por enviar recordatorios de pago con la API oficial?',
      'Meta cobra por conversación según la categoría del mensaje, como las plantillas de utilidad para avisos de vencimiento. Como las tarifas dependen del proveedor de API y de los cuadros vigentes de Meta, conviene verificar los valores actualizados antes de lanzar el envío.'
    ],
    [
      '¿Cómo cobrar a clientes morosos por WhatsApp sin llamar uno por uno?',
      'Armá una lista conciliada con monto y días de atraso, enviá un primer recordatorio amable con link de pago de Mercado Pago y un segundo aviso pidiendo fecha concreta si no hubo respuesta. Registrá cada promesa de pago para pausar los envíos hasta ese día y derivá el caso a una persona si hay reclamos, deudas grandes o promesas incumplidas.'
    ]
  ]
};
