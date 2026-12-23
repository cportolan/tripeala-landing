// Textos en español (rioplatense). Editá acá y corré `node src/build.js`.
// Lo que está entre [corchetes] son datos a completar antes de publicar.

module.exports = {
  lang: 'es',
  label: 'Español',
  paths: { home: '', terms: 'terminos/', privacy: 'privacidad/', deletion: 'eliminar-cuenta/', invite: 'invite/' },

  invite: {
    title: "Te invitaron a un viaje en Tripeala",
    description: "Abrí la invitación para ver el itinerario, las reservas y los gastos del viaje, todos en el mismo lugar.",
    lead: "Alguien te sumó a su grupo de viaje. Al unirte, ven los mismos viajes, reservas y gastos.",
    have: "¿Ya tenés la app?",
    open: "Abrir la invitación",
    missing: "¿Todavía no la tenés?",
    steps: ["Descargá Tripeala desde Google Play. Es gratis.", "Volvé al mensaje y tocá de nuevo el enlace.", "Creá tu cuenta o entrá, y te sumamos al grupo."],
    store: "Descargala en",
    testing: "Tripeala está en etapa de prueba. Si Google Play no te la muestra, pedile a quien te invitó que te sume como probador.",
    ios: "Por ahora Tripeala está disponible solo en Android. Guardá este enlace y abrilo desde un teléfono Android.",
    desktop: "Abrí este enlace desde tu teléfono para unirte al grupo.",
    broken: "A este enlace le falta una parte. Pedile a quien te invitó que te lo mande de nuevo.",
    expiry: "La invitación vence a los 7 días."
  },

  ui: {
    nav: { features: 'Funciones', plans: 'Planes', privacy: 'Privacidad' },
    footer: { terms: 'Términos y condiciones', privacy: 'Política de privacidad', deletion: 'Eliminar mi cuenta', contact: 'Contacto', rights: 'Todos los derechos reservados.' },
    langSwitch: 'Idioma',
    draftBanner: 'Borrador para revisar por un profesional. No es asesoramiento legal y debe adaptarse antes de publicar la app.',
    updated: 'Última actualización',
    toc: 'Contenido',
    back: 'Volver al inicio'
  },

  home: {
    seoTitle: 'tripeala · App para organizar viajes y gastos',
    title: 'tripeala · Tu viaje, en un solo lugar',
    description: 'La app para organizar tus viajes: itinerario día por día, gastos en cualquier moneda, checklist y tu mapa del mundo. Funciona sin señal. Muy pronto en Android y iOS.',
    nav: { how: 'Cómo funciona', themes: 'Temas', plans: 'Planes', faq: 'Preguntas', cta: 'Descargala' },
    h1: 'Tu viaje, en un <em>solo lugar.</em>',
    lead: 'Itinerario, reservas, gastos en la moneda que pagaste y un mapa con todo lo que conociste. Para viajar solo, en pareja o con amigos.',
    getOn: 'Disponible en',
    soonOn: 'Muy pronto en',
    soon: 'Todavía no está en las tiendas. Seguinos y te avisamos el día que sale.',
    perks: ['Gratis para empezar', 'Funciona sin señal', 'Español, português, English'],
    themeLabel: 'Probá un tema',
    floatOffline: ['¿Sin señal?', 'Se guarda igual y se sincroniza después.'],
    floatBudget: ['Podés gastar', 'USD 132', 'por día'],
    ticker: ['Itinerario día por día', 'Gastos en USD, ARS, EUR o BRL', 'Dólar blue o tarjeta', 'Funciona sin señal', 'Checklist compartida', 'Tu mapa del mundo', 'Gastos en grupo, si querés', 'Recordatorios de vuelos y check-in', 'Exportá a PDF'],
    howKicker: 'Cómo funciona',
    howTitle: 'Todo el viaje, de la idea a la vuelta.',
    steps: [
      { label: 'Itinerario', title: 'Todo el viaje, día por día.', text: 'Vuelos, hoteles, autos y tours en su lugar, con la hora local de cada destino y lo que falta pagar.', shot: 'viaje_atardecer' },
      { label: 'Gastos', title: 'Un gasto. Tres toques.', text: 'Importe, categoría y listo. En la moneda que pagaste, aunque no tengas señal.', shot: 'cargargasto_atardecer' },
      { label: 'Presupuesto', title: '¿Te alcanza la plata?', text: 'Mirá cuánto llevás gastado y cuánto podés gastar por día para llegar bien al final del viaje.', shot: 'gastos_atardecer' },
      { label: 'Checklist', title: 'Que no se te olvide nada.', text: 'Armá la lista de lo que hay que llevar y hacer antes de salir, y compartila con quien viaja con vos.', shot: 'checklist_atardecer' },
      { label: 'Estadísticas', title: 'Cuánto, en qué y cuándo.', text: 'Gasto por categoría, por persona y por día, para saber en qué se fue la plata (y planear mejor el próximo).', shot: 'estadisticas_atardecer' }
    ],
    featKicker: 'Pensada para viajar de verdad',
    featTitle: 'Los detalles que hacen la diferencia.',
    features: [
      { icon: 'offline', title: 'Funciona sin señal', text: 'Cargás todo en el avión, en la ruta o en el medio de la montaña. Se sincroniza cuando vuelve la conexión.' },
      { icon: 'fx', title: 'Cualquier moneda', text: 'Guardamos lo que pagaste y te mostramos el equivalente. ¿Pesos? Blue si pagaste en efectivo, tarjeta si pagaste con tarjeta.' },
      { icon: 'group', title: 'En grupo, si querés', text: 'De a dos o de a diez. Dividir gastos es opcional: si viajan en pareja y no dividen, no hace falta.' },
      { icon: 'bell', title: 'Recordatorios', text: 'Vuelos, check-in y pagos pendientes, con avisos que elegís vos.' },
      { icon: 'pdf', title: 'Todo en PDF', text: 'Itinerario, gastos y checklist en un PDF para imprimir o compartir.' },
      { icon: 'lang', title: 'Tres idiomas', text: 'Español, portugués e inglés. Toma el idioma y la moneda de tu teléfono.' }
    ],
    mapKicker: 'Mi mapa',
    mapTitle: 'Pintá el mundo.',
    mapText: 'Cada país que visitás queda pintado en tu globo, solo con cargar tus viajes. Giralo y mirá todo lo que recorriste.',
    mapLevels: [['Visitados', 'Los países de los viajes que ya hiciste.'], ['Planeados', 'Los de tus próximos viajes.'], ['Por descubrir', 'Todo lo que te falta.']],
    themesKicker: 'Temas',
    themesTitle: 'Hacela a tu gusto.',
    themesText: 'Cinco temas para que la app se vea como vos quieras. Tocá uno y mirá cómo cambia.',
    themes: ['Atardecer', 'Océano', 'Selva', 'Lavanda', 'Noche'],
    plansKicker: 'Planes',
    plansTitle: 'Empezá gratis. Crecé cuando el grupo crezca.',
    plansSub: 'Sin señal, checklist y recordatorios están en todos los planes.',
    perMonth: '/mes',
    popular: 'El más elegido',
    plans: [
      { name: 'Mochila', tag: 'Gratis', price: '0', items: ['2 viajes activos', 'Grupo de hasta 2 personas', 'Mapa de países y PDF del itinerario', 'Sin señal, checklist y recordatorios'] },
      { name: 'Valija', tag: 'Básico', price: '5', featured: true, items: ['Viajes activos ilimitados', 'Grupos de hasta 6 personas', 'División por importes exactos y estadísticas globales', 'Todos los temas y PDF de gastos'] },
      { name: 'Trotamundos', tag: 'Completo', price: '15', items: ['Todo lo de Valija', 'Grupos de hasta 12 personas', 'Plantillas ilimitadas y 10 GB de adjuntos', '“Tu año viajando”, el resumen de tu año'] }
    ],
    plansNote: 'Precios de referencia en dólares. Cada tienda cobra en tu moneda local. La suscripción se renueva automáticamente y se cancela cuando quieras desde Google Play o App Store.',
    faqKicker: 'Preguntas',
    faqTitle: 'Lo que más nos preguntan.',
    faq: [
      ['¿Es gratis?', 'Sí. El plan Mochila es gratis para siempre y alcanza para viajar en pareja. Si querés más viajes, más gente o más funciones, hay planes pagos.'],
      ['¿Funciona sin señal?', 'Sí. Todo lo que cargás se guarda primero en tu teléfono y se sincroniza cuando vuelve la conexión.'],
      ['¿Qué cotización usa para los pesos?', 'Si pagaste en efectivo o transferencia, el dólar blue. Si pagaste con tarjeta, el dólar tarjeta. Es solo un registro: no conectamos tus cuentas del banco.'],
      ['¿Puedo usarla con mi grupo?', 'Sí. Invitás a quien viaja con vos y ven el mismo viaje. Dividir gastos es opcional.'],
      ['¿En qué idiomas y teléfonos está?', 'En español, portugués e inglés, para Android y iOS.'],
      ['¿Cuándo sale?', 'Muy pronto. Seguinos en redes y te avisamos el día que esté en las tiendas.'],
      ['¿Qué pasa con mis datos?', 'Son tuyos. Podés eliminar tu cuenta cuando quieras. Te lo contamos todo en la política de privacidad.']
    ],
    socialKicker: 'Seguinos',
    socialTitle: 'Tips, destinos y novedades del lanzamiento.',
    socialText: 'Publicamos ideas para viajar mejor y te avisamos primero cuando salga la app.',
    socialSoon: 'Muy pronto',
    ctaTitle: '¿Para dónde vas?',
    ctaText: 'tripeala llega muy pronto a Android y iOS.',
    contactText: '¿Preguntas? Escribinos a'
  },

  terms: {
    title: 'Términos y condiciones',
    description: 'Términos y condiciones de uso de la app Tripeala.',
    intro: 'Estos términos regulan el uso de la aplicación móvil Tripeala (la “App”) y de este sitio. Al crear una cuenta o usar la App aceptás estos términos. Si no estás de acuerdo, no uses la App.',
    sections: [
      ['Quiénes somos', `<p>La App es desarrollada y ofrecida por <strong>Tripeala</strong>, un proyecto independiente con sede en la República Argentina (“Tripeala” o “nosotros”), que figura como desarrollador en Google Play y App Store. Podés contactarnos en <a href="mailto:{{email}}">{{email}}</a>.</p>`],
      ['El servicio', `<p>Tripeala es una herramienta para planear y organizar viajes: crear viajes, guardar reservas y adjuntos, registrar gastos (con o sin conexión), dividir cuentas entre viajeros si así lo elegís, armar listas de equipaje, recibir recordatorios y marcar en un mapa los lugares que visitaste, planeás o querés conocer.</p><p>La App no vende pasajes ni reservas, no procesa pagos entre viajeros y no está vinculada a bancos ni billeteras. Todo lo que se registra en la App es informativo y lo carga el usuario.</p>`],
      ['Tu cuenta', `<ul><li>Podés crear una cuenta con email y contraseña, con Google o con Apple.</li><li>Tenés que tener al menos 13 años. Si sos menor de 18, necesitás la autorización de tu madre, padre o tutor.</li><li>Sos responsable de mantener la confidencialidad de tu acceso y de la información que cargás. Avisanos si detectás un uso no autorizado.</li><li>Podés eliminar tu cuenta en cualquier momento desde la App o siguiendo los pasos de <a href="{{deletionUrl}}">Eliminar mi cuenta</a>.</li></ul>`],
      ['Grupos de viaje', `<p>Podés invitar a otras personas a tu grupo. Los miembros de un grupo ven y pueden editar los viajes, reservas, gastos, listas y lugares de ese grupo según su rol. Antes de invitar a alguien, tené en cuenta que va a ver esa información. El propietario del grupo puede quitar miembros, y la suscripción paga de un grupo beneficia a todos sus miembros dentro de ese grupo.</p>`],
      ['Planes y suscripciones', `<ul><li>La App tiene un plan gratuito y planes pagos con suscripción mensual o anual. Las funciones y límites de cada plan se muestran en la App antes de pagar.</li><li>Los pagos se procesan exclusivamente a través de Google Play o App Store, con la cuenta de la tienda que uses. Nosotros no recibimos ni guardamos los datos de tu tarjeta.</li><li><strong>La suscripción se renueva automáticamente</strong> al final de cada período, salvo que la canceles al menos 24 horas antes de la renovación desde la configuración de suscripciones de tu tienda.</li><li>Si hay una prueba gratuita, al terminar se cobra el plan elegido salvo que la canceles antes.</li><li>Los reembolsos se rigen por las políticas de Google Play o de Apple. Esto no limita los derechos que te otorga la ley de defensa del consumidor de tu país, incluido el derecho de arrepentimiento cuando corresponda.</li><li>Podemos modificar precios o funciones de los planes, avisándote con anticipación. Los cambios de precio se aplican desde la renovación siguiente y la tienda puede pedirte que los aceptes.</li><li>Si bajás de plan, no borramos tus datos: lo que supere los límites del plan gratuito queda en solo lectura.</li></ul>`],
      ['Cotizaciones y cálculos', `<p>La App muestra conversiones entre monedas usando cotizaciones de fuentes públicas de terceros (por ejemplo, DolarAPI). Son orientativas, pueden tener demoras o errores y no constituyen asesoramiento financiero. Los totales, balances y divisiones de gastos dependen de los datos que cargan los usuarios.</p>`],
      ['Uso aceptable', `<p>No podés usar la App para actividades ilegales, para cargar contenido que infrinja derechos de terceros, que sea ofensivo o que contenga software malicioso, ni para intentar acceder a datos de otras personas, sobrecargar o vulnerar nuestros sistemas, o copiar o revender el servicio.</p>`],
      ['Tu contenido', `<p>Lo que cargás en la App (viajes, gastos, notas, adjuntos, fotos de perfil) es tuyo. Nos das una licencia limitada, no exclusiva y gratuita para guardarlo, procesarlo y mostrarlo solo con el fin de prestarte el servicio, a vos y a los miembros de tus grupos. El tratamiento de tus datos personales se explica en la <a href="{{privacyUrl}}">Política de privacidad</a>.</p>`],
      ['Propiedad intelectual', `<p>La App, su diseño, marca, logo y código nos pertenecen o los usamos con licencia. Estos términos no te dan ningún derecho sobre ellos, salvo el de usar la App de forma personal y no comercial.</p><p>Los datos de lugares del buscador de destinos son de <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> y sus colaboradores, y están disponibles bajo la licencia Open Database License (ODbL).</p>`],
      ['Disponibilidad', `<p>Hacemos lo posible para que la App funcione de forma continua, pero puede haber interrupciones, errores o tareas de mantenimiento. Los cambios hechos sin conexión se guardan en tu teléfono hasta sincronizarse: si borrás la App o perdés el teléfono antes de sincronizar, esos cambios se pueden perder. Te recomendamos exportar a PDF la información importante de tus viajes.</p>`],
      ['Responsabilidad', `<p>En la medida permitida por la ley, la App se ofrece “tal como está”. No somos responsables por reservas, pagos o servicios contratados con terceros, por decisiones tomadas en base a cotizaciones o cálculos de la App, ni por pérdidas indirectas. Nada de lo anterior limita los derechos que te otorga la Ley 24.240 de Defensa del Consumidor ni otras normas de orden público aplicables.</p>`],
      ['Suspensión y baja', `<p>Podés dejar de usar la App y eliminar tu cuenta cuando quieras. Podemos suspender o cerrar cuentas que incumplan estos términos, avisándote cuando sea posible. Eliminar la cuenta no cancela automáticamente una suscripción hecha en la tienda: cancelala también desde Google Play o App Store.</p>`],
      ['Términos adicionales para iOS', `<p>Si descargás la App desde App Store: estos términos son entre vos y nosotros, no con Apple. Apple no es responsable de la App ni de su contenido, no tiene obligación de brindar mantenimiento ni soporte, y no responde por reclamos relacionados con la App (incluidos reclamos de productos, de cumplimiento legal o de propiedad intelectual). Si la App no cumple alguna garantía aplicable, podés avisarle a Apple, que podrá reembolsarte el precio pagado, si lo hubiera. Apple y sus subsidiarias son terceros beneficiarios de estos términos y pueden hacerlos valer. Declarás que no estás en un país sujeto a embargo de los Estados Unidos ni en listas de personas restringidas. También se aplican las <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">condiciones de uso de Apple</a>.</p>`],
      ['Cambios a estos términos', `<p>Podemos actualizar estos términos. Si el cambio es importante, te avisaremos en la App o por email antes de que entre en vigencia. Si seguís usando la App después, se entiende que aceptás la nueva versión.</p>`],
      ['Ley aplicable', `<p>Estos términos se rigen por las leyes de la República Argentina. Si sos consumidor, podés iniciar reclamos ante los tribunales y organismos de defensa del consumidor de tu domicilio, y conservás los derechos que te otorgue la ley de tu país de residencia.</p>`],
      ['Contacto', `<p>Para consultas sobre estos términos: <a href="mailto:{{email}}">{{email}}</a>.</p>`]
    ]
  },

  privacy: {
    title: 'Política de privacidad',
    description: 'Cómo la app Tripeala recolecta, usa, comparte y protege tus datos.',
    intro: 'Esta política explica qué datos recolecta la app Tripeala (la “App”), para qué los usamos, con quién los compartimos y qué derechos tenés. La escribimos en lenguaje simple: si algo no se entiende, escribinos.',
    summaryTitle: 'En resumen',
    summary: ['No vendemos tus datos ni mostramos publicidad.', 'No accedemos a la ubicación GPS de tu teléfono: el mapa se arma con los destinos que cargás.', 'No vemos los datos de tu tarjeta: los pagos los procesan Google Play o App Store.', 'Podés exportar tus viajes a PDF y eliminar tu cuenta y tus datos cuando quieras.'],
    sections: [
      ['Responsable de los datos', `<p><strong>Tripeala</strong>, proyecto independiente con sede en la República Argentina y desarrollador de la App en Google Play y App Store, es responsable del tratamiento de tus datos. Contacto: <a href="mailto:{{email}}">{{email}}</a>.</p>`],
      ['Qué datos recolectamos', `<div class="tbl"><table><thead><tr><th>Tipo</th><th>Datos</th><th>Origen</th></tr></thead><tbody>
<tr><td>Cuenta</td><td>Nombre, email, contraseña (guardada cifrada) o identificador de Google o Apple. Si usás “Ocultar mi email” de Apple, recibimos una dirección de reenvío.</td><td>Vos, Google o Apple</td></tr>
<tr><td>Perfil</td><td>Nombre visible, foto o avatar opcional, idioma, moneda predeterminada, país de residencia, tema y preferencias de notificaciones.</td><td>Vos y la configuración regional del teléfono</td></tr>
<tr><td>Viajes y reservas</td><td>Destinos, fechas, viajeros, reservas, códigos de reserva, notas, itinerarios y listas de equipaje.</td><td>Vos y tu grupo</td></tr>
<tr><td>Gastos</td><td>Importe, moneda, categoría, fecha, descripción, quién pagó, cómo se divide y tipo de medio de pago (por ejemplo, efectivo o tarjeta). No pedimos números de tarjeta ni datos bancarios.</td><td>Vos y tu grupo</td></tr>
<tr><td>Lugares del mapa</td><td>Países y ciudades de los destinos que cargás en tus viajes.</td><td>Vos y tu grupo</td></tr>
<tr><td>Adjuntos</td><td>Archivos que subís, como vouchers, tickets o confirmaciones.</td><td>Vos y tu grupo</td></tr>
<tr><td>Suscripción</td><td>Plan vigente, fechas de inicio y renovación, tienda e identificador de compra. No recibimos datos de tarjetas.</td><td>Google Play, App Store y RevenueCat</td></tr>
<tr><td>Datos técnicos</td><td>Token para notificaciones push, modelo y sistema operativo del teléfono, versión de la App, idioma y región, y registros de errores.</td><td>Tu teléfono</td></tr>
</tbody></table></div>
<p>Lo que cargás se guarda también en tu teléfono para que la App funcione sin conexión, y se borra si desinstalás la App o cerrás sesión. Si activás el desbloqueo con huella o rostro al abrir la App (en Perfil → Seguridad), la verificación la hace tu teléfono, que también te deja usar su PIN o patrón: la App solo sabe si salió bien, y nunca recibimos ni guardamos tus datos biométricos.</p>
<p>La App no accede a tu ubicación precisa, contactos, micrófono ni cámara. De tus fotos y archivos, solo recibe los que vos elegís subir.</p>`],
      ['Para qué los usamos', `<ul><li>Crear y mantener tu cuenta e iniciar sesión.</li><li>Prestar las funciones de la App: guardar y sincronizar tus viajes, calcular totales, conversiones y balances, mostrar tu mapa y tus estadísticas, y generar PDF.</li><li>Compartir la información con los miembros de los grupos a los que pertenecés.</li><li>Enviarte las notificaciones y recordatorios que activaste.</li><li>Gestionar tu suscripción y los límites de tu plan.</li><li>Responder consultas, brindar soporte y enviarte avisos importantes sobre el servicio.</li><li>Mantener la seguridad, prevenir abusos y corregir errores.</li></ul><p>No usamos tus datos para publicidad ni para crear perfiles comerciales, y no los vendemos.</p>`],
      ['Base legal', `<p>Tratamos tus datos porque son necesarios para prestarte el servicio que pediste (ejecución del contrato), con tu consentimiento (por ejemplo, para notificaciones, que podés desactivar), para cumplir obligaciones legales, y por nuestro interés legítimo en mantener la App segura y funcionando.</p>`],
      ['Con quién los compartimos', `<p>Solo con los miembros de tus grupos de viaje y con proveedores que nos ayudan a operar la App, que tratan los datos por nuestra cuenta y con obligaciones de confidencialidad:</p><ul><li><strong>Supabase</strong>: base de datos, autenticación y almacenamiento de archivos.</li><li><strong>Google</strong> y <strong>Apple</strong>: inicio de sesión, si elegís usarlos, y procesamiento de pagos en sus tiendas.</li><li><strong>RevenueCat</strong>: gestión del estado de las suscripciones.</li><li><strong>Expo</strong> (y los servicios de notificaciones de Google y Apple): envío de notificaciones push y de actualizaciones de la App. Para saber si hay una actualización, la App le informa su versión, el sistema operativo y un identificador de instalación al azar.</li></ul><p><strong>Buscador de destinos.</strong> Cuando buscás un destino, tu teléfono consulta directamente a Nominatim, el buscador de OpenStreetMap, que opera la OpenStreetMap Foundation de forma independiente. Recibe el texto que escribiste, el idioma de la App y datos técnicos de la conexión, como tu dirección IP. No le enviamos tu nombre, tu email ni los datos de tus viajes. Te recomendamos no escribir datos personales en ese buscador. Podés leer su <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">política de privacidad</a> (en inglés).</p><p>Para las cotizaciones consultamos servicios públicos (por ejemplo, DolarAPI) sin enviarles datos personales. También podemos compartir datos si la ley o una autoridad competente lo exige.</p>`],
      ['Transferencias internacionales', `<p>Algunos proveedores guardan datos en servidores fuera de tu país (por ejemplo, en Estados Unidos o la Unión Europea). En esos casos exigimos medidas de protección adecuadas, como cláusulas contractuales, conforme a la normativa aplicable.</p>`],
      ['Cuánto tiempo los guardamos', `<p>Mientras tu cuenta esté activa. Si eliminás tu cuenta, borramos tus datos personales dentro de los 30 días, salvo lo que debamos conservar por obligación legal (por ejemplo, registros de facturación), que se guarda solo el tiempo exigido. Las copias de seguridad se eliminan en sus ciclos normales, de hasta 30 días adicionales.</p><p>Si pertenecías a un grupo con otras personas, los gastos y viajes compartidos que siguen siendo necesarios para ellas se conservan sin tu nombre (por ejemplo, como “Ex miembro”).</p>`],
      ['Seguridad', `<p>Usamos conexiones cifradas (HTTPS), contraseñas guardadas con hash, reglas de acceso por usuario y grupo en la base de datos, y acceso restringido a los sistemas. Ningún sistema es totalmente seguro: si detectamos un incidente que afecte tus datos, te avisaremos según lo exija la ley.</p>`],
      ['Tus derechos', `<p>Podés acceder a tus datos, corregirlos, actualizarlos, pedir su eliminación, oponerte a ciertos usos y pedir una copia en un formato portable. Desde la App podés corregir tus datos, eliminar tu cuenta y descargar en PDF el itinerario y el checklist de cada viaje (y también los gastos, con los planes Valija y Trotamundos). El PDF es un resumen para leer o compartir: si querés una copia completa de tus datos, pedila gratis, con cualquier plan. Para eso y para el resto, escribinos a <a href="mailto:{{email}}">{{email}}</a> y te respondemos dentro de los plazos legales (en Argentina, 10 días corridos para el acceso).</p><p>En Argentina, la Agencia de Acceso a la Información Pública, órgano de control de la Ley 25.326, atiende denuncias y reclamos sobre incumplimientos de la normativa de protección de datos personales. Si vivís en Brasil (LGPD), en la Unión Europea (RGPD) o en California (CCPA), tenés además los derechos que te dan esas normas, incluido el de reclamar ante la autoridad de tu país.</p>`],
      ['Eliminar tu cuenta', `<p>Podés eliminar tu cuenta y tus datos desde la App en <strong>Perfil → Seguridad → Eliminar cuenta</strong>, o siguiendo los pasos de <a href="{{deletionUrl}}">Eliminar mi cuenta</a> aunque ya no tengas la App instalada.</p>`],
      ['Menores de edad', `<p>La App no está dirigida a menores de 13 años y no recolectamos a sabiendas sus datos. Si sos madre, padre o tutor y creés que un menor nos dio sus datos, escribinos y los eliminaremos.</p>`],
      ['Cambios a esta política', `<p>Si cambiamos esta política de forma importante, te avisaremos en la App o por email antes de que el cambio se aplique. La fecha de la última actualización figura arriba.</p>`],
      ['Contacto', `<p>Para cualquier consulta sobre privacidad: <a href="mailto:{{email}}">{{email}}</a>.</p>`]
    ]
  },

  deletion: {
    title: 'Eliminar tu cuenta de Tripeala',
    description: 'Cómo pedir la eliminación de tu cuenta de Tripeala y de los datos asociados.',
    intro: 'Podés eliminar tu cuenta de Tripeala y tus datos en cualquier momento, desde la App o desde esta página aunque ya no la tengas instalada.',
    appTitle: 'Desde la App',
    appSteps: ['Abrí Tripeala e iniciá sesión.', 'Andá a <strong>Perfil → Seguridad</strong>.', 'Tocá <strong>Eliminar cuenta</strong> (está al final) y confirmá escribiendo la palabra que te pide.', 'Si sos la única persona propietaria de un grupo con otros miembros, primero vas a tener que transferir la propiedad a otro miembro.'],
    webTitle: 'Sin la App',
    webText: 'Escribinos desde el email con el que te registraste a <a href="mailto:{{email}}?subject=Eliminar%20mi%20cuenta%20de%20Tripeala">{{email}}</a> con el asunto “Eliminar mi cuenta”. Para proteger tu cuenta, te vamos a pedir que confirmes la solicitud desde ese email. Si te registraste con Apple usando “Ocultar mi email”, indicanos la dirección de reenvío que figura en la configuración de tu Apple ID.',
    whatTitle: 'Qué se elimina y qué se conserva',
    what: ['Se eliminan tu cuenta, tu perfil, tus viajes personales, gastos, lugares marcados, listas, adjuntos y preferencias.', 'Los viajes y gastos de grupos con otras personas se conservan para ellas sin tu nombre (aparecés como “Ex miembro”).', 'Los registros que la ley nos obliga a guardar (por ejemplo, de facturación) se conservan solo el tiempo exigido.', 'La eliminación se completa dentro de los 30 días; las copias de seguridad se borran en sus ciclos normales.'],
    subTitle: 'Importante: tu suscripción',
    subText: 'Eliminar la cuenta no cancela una suscripción hecha en Google Play o App Store. Cancelala desde la tienda para que no se renueve: en Android, Google Play → Pagos y suscripciones → Suscripciones; en iPhone, Configuración → tu nombre → Suscripciones.'
  }
};
