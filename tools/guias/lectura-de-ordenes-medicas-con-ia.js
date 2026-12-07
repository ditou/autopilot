module.exports = {
  slug: 'lectura-de-ordenes-medicas-con-ia',
  short: 'Lectura de órdenes médicas con IA',
  title: 'Lectura de órdenes médicas con IA en Argentina | Autopilot',
  desc: 'Cómo funciona la lectura de órdenes médicas con IA por WhatsApp en laboratorios de análisis clínicos: cruce de códigos, reglas por sede y caso Biorossi.',
  label: 'Guía · Laboratorios',
  h1: 'Lectura de órdenes médicas con IA para laboratorios de análisis clínicos',
  lead: 'La lectura de órdenes médicas con IA permite que un laboratorio de análisis clínicos procese las fotos que mandan los pacientes por WhatsApp, identifique los estudios y los cruce con los códigos reales de su sistema de gestión. El flujo aplica las reglas de sede, obra social, atención particular o domicilio, y deriva el chat a una persona con la nota lista. Si la letra es ilegible o falta un dato, nunca adivina y pasa el caso a revisión humana.',
  date: '2026-12-07',
  sections: [
    {
      h2: 'Cómo funciona la lectura de órdenes médicas con IA paso a paso',
      body: `<p>En la mayoría de los laboratorios argentinos, WhatsApp se volvió la primera ventanilla. El paciente sale del consultorio, saca una foto de la orden y pregunta si cubren su obra social, cuánto sale en forma particular, qué preparación necesita o en qué horario puede acercarse.</p>
<p>Cuando automatizás la lectura de esa orden, recepción deja de frenar la atención presencial para descifrar fotos y buscar código por código en la computadora. El circuito completo funciona en cinco etapas:</p>
<ol>
<li><strong>Recepción de la foto o PDF por WhatsApp:</strong> el paciente escribe al mismo número del laboratorio y manda la orden médica. El sistema detecta la imagen y dispara la lectura automática.</li>
<li><strong>Extracción de los estudios con IA:</strong> el modelo lee órdenes impresas y manuscritas, separa cada práctica pedida y levanta datos útiles como fecha o indicaciones del médico.</li>
<li><strong>Cruce con los códigos del sistema en cuatro niveles:</strong> el texto extraído se traduce a los códigos reales de tu sistema de laboratorio mediante cuatro búsquedas en orden:
  <ul class="list">
    <li><strong>Búsqueda exacta:</strong> encuentra coincidencias directas con el nombre o código cargado en tu base (por ejemplo, "Hemograma completo" o "Glucemia").</li>
    <li><strong>Búsqueda por alias:</strong> resuelve abreviaturas habituales en Argentina (como "HMG", "ERS", "Hepatograma" u "Orina completa") mapeadas a tus códigos internos.</li>
    <li><strong>Búsqueda aproximada:</strong> absorbe errores menores de escritura, tildes faltantes o letras poco claras en la foto.</li>
    <li><strong>Búsqueda semántica:</strong> interpreta sinónimos o descripciones clínicas y los vincula con la práctica equivalente en tu nomenclador.</li>
  </ul>
</li>
<li><strong>Aplicación de reglas del laboratorio:</strong> con los estudios identificados, el flujo chequea en qué sede se realiza cada práctica, si el paciente viene por obra social, particular o extracción a domicilio, qué ayuno corresponde y si hace falta autorización previa.</li>
<li><strong>Derivación a una persona con la nota lista:</strong> el sistema deja una nota interna estructurada en la bandeja de atención con los códigos detectados, las observaciones y la foto original para que tu equipo valide y cierre la admisión rápido.</li>
</ol>
<p>Si querés ver cómo se diseña este circuito sobre documentos reales, revisá nuestro servicio de <a href="/servicios/lectura-de-documentos-con-ia/">lectura de documentos con IA</a>.</p>`
    },
    {
      h2: 'Qué cambia al automatizar atención de laboratorio frente al trabajo manual',
      body: `<p>Entre las siete y las once de la mañana el mostrador está lleno. Mientras recepción ingresa pacientes y valida credenciales, el celular acumula fotos de órdenes y consultas repetidas sobre ayuno y convenios. Al automatizar atención de laboratorio en WhatsApp, el cambio se nota en cada tarea diaria:</p>
<table class="table">
  <thead>
    <tr>
      <th>Tarea diaria</th>
      <th>Recepción a mano por WhatsApp</th>
      <th>Con lectura de órdenes médicas con IA</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Leer la foto de la orden</strong></td>
      <td>Una persona abre cada imagen entre paciente y paciente, hace zoom y anota los estudios a mano.</td>
      <td>La IA extrae los estudios apenas llega la foto y arma un listado limpio para revisar.</td>
    </tr>
    <tr>
      <td><strong>Buscar códigos en el sistema</strong></td>
      <td>Hay que cargar nombre por nombre y recordar abreviaturas de cada médico.</td>
      <td>Cruza contra tu nomenclador con búsqueda exacta, por alias, aproximada y semántica.</td>
    </tr>
    <tr>
      <td><strong>Chequear sede y cobertura</strong></td>
      <td>Se revisan planillas o carteles para ver qué sede toma la muestra y cómo cubre cada obra social.</td>
      <td>Aplica reglas por sede, obra social, particular y domicilio antes de derivar.</td>
    </tr>
    <tr>
      <td><strong>Informar preparación</strong></td>
      <td>Se copian indicaciones de ayuno con riesgo de omitir un estudio especial.</td>
      <td>Identifica la preparación correspondiente según las prácticas detectadas.</td>
    </tr>
    <tr>
      <td><strong>Pasar el caso a recepción</strong></td>
      <td>Queda un hilo largo sin resumen y el operador tiene que leer todo desde arriba.</td>
      <td>Deriva el chat a una persona con la nota interna lista y los puntos dudosos marcados.</td>
    </tr>
  </tbody>
</table>
<p>En el pico de la mañana, tu equipo deja de copiar datos repetitivos y dedica su tiempo a controlar excepciones, validar autorizaciones y atender al paciente en mostrador.</p>`
    },
    {
      h2: 'Caso real: Laboratorio Biorossi en zona sur del GBA',
      body: `<p>Este esquema ya opera en producción en Argentina. <strong>Laboratorio Biorossi</strong>, un laboratorio de análisis clínicos con varias sedes en zona sur del GBA, maneja alrededor de 6.500 conversaciones y 36.000 mensajes por mes por WhatsApp.</p>
<p>Con ese volumen, contestar consultas de preparación, leer fotos de órdenes y chequear condiciones por sede a mano saturaba a la recepción. Para ordenarlo, se integró la lectura de órdenes médicas con IA directamente con <strong>GLYMS</strong> (su sistema de gestión de laboratorio) y con <strong>Chatwoot</strong> (la bandeja compartida donde atiende el equipo).</p>
<p>En el día a día, cuando un paciente manda la foto de su orden, el sistema identifica los estudios, los cruza con los códigos de GLYMS y aplica las reglas de cada sede según si la atención es por obra social, particular o domicilio. Cuando hace falta intervención humana para confirmar o cerrar el ingreso, la charla llega a Chatwoot con la nota armada para que la recepcionista revise y responda sin arrancar de cero.</p>
<p>Podés ver el detalle en el caso de <a href="/casos/laboratorio-biorossi/">Laboratorio Biorossi integrado con GLYMS</a> y conocer cómo trabajamos este rubro en nuestra página de <a href="/rubros/laboratorios/">automatización para laboratorios</a>.</p>`
    },
    {
      h2: 'Qué pasa con letra ilegible, fotos borrosas u órdenes incompletas',
      body: `<p>La primera duda de cualquier bioquímico o director de laboratorio es lógica: qué pasa cuando llega una orden manuscrita ilegible o una foto oscura. En salud, adivinar un estudio puede generar una mala preparación, un presupuesto equivocado o un rechazo de obra social.</p>
<p>Por eso el flujo trabaja con una regla fija: ante cualquier duda, nunca completa por su cuenta y deriva a una persona. Las situaciones difíciles se resuelven así:</p>
<ul class="list">
  <li><strong>Foto borrosa, cortada o con sombra:</strong> si los renglones no se ven con claridad, el sistema le pide al paciente una foto mejor enfocada o marca la orden para revisión manual.</li>
  <li><strong>Letra manuscrita ilegible:</strong> los estudios claros se cruzan con el nomenclador y el resto queda marcado como dudoso en la nota interna, junto con la foto original para que recepción o un bioquímico lo verifique.</li>
  <li><strong>Órdenes incompletas o vencidas:</strong> si faltan datos habituales como firma, sello o fecha, el flujo lo advierte en la nota para pedir la corrección antes de que el paciente vaya en ayunas.</li>
  <li><strong>Prácticas fuera de nomenclador:</strong> si los cuatro niveles de búsqueda no devuelven una coincidencia confiable en tu sistema, el ítem queda abierto para validación humana.</li>
</ul>
<p>Así la automatización absorbe la lectura y el cruce inicial, mientras que el criterio clínico y la confirmación final quedan siempre en manos de tu equipo.</p>`
    },
    {
      h2: 'Cómo se cuidan los datos de pacientes y las órdenes médicas',
      body: `<p>Una orden médica contiene datos sensibles: nombre del paciente, cobertura, estudios pedidos y muchas veces diagnóstico. Cualquier implementación en un laboratorio tiene que cuidar la confidencialidad y evitar prácticas riesgosas como guardar fotos en celulares personales.</p>
<p>Conviene exigir cuatro criterios concretos:</p>
<ul class="list">
  <li><strong>Bandeja con permisos por usuario:</strong> las conversaciones y notas viven en una herramienta compartida (como Chatwoot) con usuarios individuales, y los códigos se consultan contra tu sistema de laboratorio (como GLYMS).</li>
  <li><strong>Uso limitado a esa consulta:</strong> la imagen se procesa solo para leer los estudios y armar la nota de recepción. Los datos de tus pacientes no se usan para entrenar modelos públicos.</li>
  <li><strong>Mínimo dato necesario:</strong> el flujo pide únicamente lo indispensable para orientar al paciente y preparar la admisión, evitando pedir documentación de más por chat.</li>
  <li><strong>Trazabilidad completa:</strong> queda registro de la foto recibida, lo que interpretó el sistema y lo que confirmó la persona de tu equipo.</li>
</ul>`
    },
    {
      h2: 'Por dónde empezar y cuándo conviene esperar antes de automatizar',
      body: `<p>Si estás evaluando sumar lectura automática de órdenes, no hace falta cambiar todo de golpe. Un orden práctico para arrancar es este:</p>
<ol>
  <li><strong>Medí tu volumen real:</strong> fijate cuántas conversaciones entran por WhatsApp cada semana y qué parte trae foto de orden médica.</li>
  <li><strong>Ordená tu catálogo y alias:</strong> chequeá que los códigos activos estén al día en tu sistema y listá las abreviaturas más frecuentes de los médicos de tu zona.</li>
  <li><strong>Bajá a limpio tus reglas:</strong> dejá por escrito qué sedes hacen cada práctica, qué obras sociales atendés, cómo cotizás particulares y dónde hacés domicilio.</li>
  <li><strong>Pasá a una bandeja compartida:</strong> si hoy atendés desde un solo celular, una bandeja multiusuario permite que varias recepcionistas reciban las notas armadas sin pisarse.</li>
  <li><strong>Arrancá con derivación asistida:</strong> activá primero la lectura, el cruce de códigos y la nota interna para recepción. Cuando tu equipo valide la precisión, sumás más automatizaciones.</li>
</ol>
<p>Como cada laboratorio usa su propio sistema y reglas de convenios, la <a href="/servicios/integracion-de-sistemas/">integración con el sistema del laboratorio</a> se hace a medida y se cotiza aparte.</p>
<h3>Cuándo NO conviene automatizar todavía</h3>
<p>Conviene esperar antes de encarar una integración a medida en tres casos:</p>
<ul class="list">
  <li><strong>Volumen muy bajo de chats:</strong> si recibís pocas órdenes por WhatsApp al día y mostrador las contesta al instante, con respuestas rápidas bien armadas te alcanza.</li>
  <li><strong>Nomenclador y reglas desordenados:</strong> si tus códigos o convenios no están cargados en ningún lado y se resuelven preguntando de palabra, primero ordená esa base.</li>
  <li><strong>Estudios casi siempre excepcionales:</strong> si hacés únicamente prácticas de alta complejidad que requieren charla técnica directa con un bioquímico antes de informar cualquier dato, la lectura automática aporta poco.</li>
</ul>`
    }
  ],
  faq: [
    [
      '¿La lectura de órdenes médicas con IA reemplaza a las recepcionistas?',
      'No. La IA lee la foto, cruza los códigos con tu sistema y aplica las reglas de sede y cobertura para dejar la nota armada. Tu equipo sigue validando dudas, confirmando autorizaciones y atendiendo al paciente.'
    ],
    [
      '¿Funciona con órdenes escritas a mano con letra difícil de leer?',
      'Lee órdenes impresas y manuscritas cuando la letra es reconocible. Si un renglón resulta ilegible o la foto está borrosa, nunca inventa un estudio: marca ese ítem y deriva el chat a una persona con la foto original.'
    ],
    [
      '¿Con qué sistemas de laboratorio se puede integrar?',
      'Se integra a medida con el sistema que ya uses, como GLYMS y Chatwoot en Laboratorio Biorossi. El alcance depende de cómo expone los datos tu software actual.'
    ],
    [
      '¿Qué pasa si un paciente manda varias órdenes o suma el carnet de obra social?',
      'El flujo puede recibir varias imágenes en la misma charla, asociarlas al mismo pedido y juntar todo en una sola nota para recepción, marcando si falta algún documento.'
    ],
    [
      '¿WhatsApp cobra aparte por los mensajes al conectar un sistema automático?',
      'La API oficial de WhatsApp tiene tarifas de Meta según el tipo de conversación, aunque las respuestas cuando el paciente escribe primero suelen ser bajas o estar bonificadas. Como dependen del proveedor y del cuadro vigente de Meta, conviene verificarlas antes de activar la línea.'
    ]
  ]
};
