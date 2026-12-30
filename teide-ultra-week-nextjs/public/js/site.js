/*
  Logique interactive du site : traductions ES/EN/FR/DE, courses, GPX,
  programme, Shop, Live, guide des tailles et formulaires.

  Migration Next.js : ce fichier est chargé par app/page.js avec next/script.
  Les formulaires envoient maintenant leurs données aux routes API Next.js
  (/api/inscripciones, /api/voluntarios, /api/tienda) au lieu de Netlify Forms.
  Aucune donnée de carte ni numéro Bizum n'est transmis : le code les efface
  et les retire du payload avant l'envoi (voir stripCardData).
*/
const LANG_OPTIONS = [
  { code: "es", label: "Español", short: "ES" },
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "de", label: "Deutsch", short: "DE" },
];

const LOCALES = {
  es: "es-ES",
  en: "en-GB",
  fr: "fr-FR",
  de: "de-DE",
};

const es = {
  nav: {
    aria: "Principal",
    langAria: "Cambiar idioma",
    races: "Carreras",
    routes: "Recorridos GPX",
    program: "Programa",
    live: "Live",
    village: "Village",
    participate: "Participar",
    register: "Inscribirse",
  },
  hero: {
    alt: "Corredor de trail avanzando por una cresta rocosa al amanecer, sobre un mar de nubes",
    dates: "26–28 de marzo de 2027 · Arona, Tenerife",
    slogan: "Cruza Tenerife a pie.",
    sub: "Tres días de festival de trail running, del volcán al océano: cinco carreras para todos los niveles y un ultra de 170 km que atraviesa casi toda la isla.",
    registerNow: "Inscribirse ahora",
    choose: "Elige tu distancia",
    countAria: "Cuenta atrás hasta el 26 de marzo de 2027",
    days: "Días",
    hours: "Horas",
    min: "Min",
    sec: "Seg",
  },
  statsAria: "Cifras del evento",
  stats: [
    ["+2.000", "corredores entre las 5 carreras"],
    ["6.000", "visitantes durante el fin de semana"],
    ["5+1", "carreras y mini carrera infantil"],
    ["170 km", "el ultra que cruza la isla"],
  ],
  island: {
    kicker: "La isla como escenario",
    title1: "Del volcán",
    title2: "al océano",
    p1a: "Tenerife reúne en pocos kilómetros un relieve único: ",
    p1s: "el Teide, los bosques de laurisilva de Anaga, barrancos, pistas de altura y la costa atlántica",
    p1b: ". Un clima suave y una gran experiencia en turismo hacen el resto.",
    p2a: "La Teide Ultra Week nace en Semana Santa para convertirse en ",
    p2s: "la cita anual de referencia del trail en la isla",
    p2b: ": corredores aficionados y de élite, familias, turistas deportivos y público local compartiendo el mismo fin de semana.",
    tags: ["Corredores de 25 a 50 años", "Familias y niños", "Turismo deportivo", "Público local y estudiantes"],
    alt: "El Teide al atardecer sobre el paisaje volcánico de Las Cañadas, con senderos entre la vegetación de altura",
    caption: "El Teide preside el recorrido: la isla se cruza de norte a sur, de Anaga a Arona.",
  },
  raceLabels: {
    "10": "10 km · Descubrimiento",
    "21": "21 km · Media montaña",
    "50": "50 km · El salto",
    "100": "100 km · Cien kilómetros",
    "170": "Ultra 170 km · Anaga → Arona",
    mini: "Mini carrera infantil · 4 a 12 años",
  },
  raceDetails: {
    "170": {
      title: "Ultra · 170 km",
      text: "Salida desde Anaga el viernes a las 18:00. Control de material obligatorio el mismo día, de 10:00 a 16:00, en el village. Seguimiento GPS en directo y barrera horaria final el domingo a las 12:00.",
      day: "Vie 26",
    },
    "10": {
      title: "10 km · Descubrimiento",
      text: "La distancia para debutar en el trail y cruzar la meta del village con todo el ambiente del sábado. Entrega de premios a las 18:30.",
      day: "Sáb 27",
    },
    "21": {
      title: "21 km · Media montaña",
      text: "Un medio maratón de montaña para corredores con experiencia en sendero. Entrega de premios a las 18:30, junto al 10 y el 50 km.",
      day: "Sáb 27",
    },
    "50": {
      title: "50 km · El salto",
      text: "Salida de madrugada y una jornada completa de montaña. El primer gran reto de ultra distancia, con meta y fiesta en el village.",
      day: "Sáb 27",
    },
    "100": {
      title: "100 km · Cien kilómetros",
      text: "Día y noche en el recorrido: las llegadas coinciden con el concierto y la gran fiesta nocturna del sábado. Podio el domingo a las 09:30.",
      day: "Sáb 27",
    },
  },
  races: {
    kicker: "Cinco distancias, un fin de semana",
    title: "Elige tu carrera",
    lead: "Cada persona participa según su nivel: desde la primera experiencia en trail hasta el ultra que atraviesa la isla. Toca una distancia para ver su ficha e inscribirte en ella. La inscripción y el pago son online: tu plaza queda confirmada cuando el pago se completa.",
    groupAria: "Distancias",
    ultraBadge: "La gran travesía",
    ultraName: "Ultra · Anaga → Arona",
    ultraText: "La prueba reina: salida al anochecer desde Anaga, noche en la montaña, unos 15 puntos de control y llegada al village de Arona. Los primeros, en meta tras unas 19 horas.",
    ultraWhen: "Viernes 26 · 18:00",
    ultraMax: "Tiempo máximo 42 h · control de material obligatorio",
    ultraAlt: "Sendero de escalones de piedra entre la laurisilva cubierta de musgo en el Parque Rural de Anaga",
    cards: {
      "10": { name: "Descubrimiento", text: "La puerta de entrada al trail: ideal para debutar y vivir el ambiente de meta.", when: "Sábado 27 · 09:00", max: "Tiempo máximo 2 h" },
      "21": { name: "Media montaña", text: "Un medio maratón de montaña para corredores que ya conocen el sendero.", when: "Sábado 27 · 08:00", max: "Tiempo máximo 4 h" },
      "50": { name: "El salto", text: "Salida de madrugada y una jornada completa de montaña: el primer gran reto.", when: "Sábado 27 · 06:00", max: "Tiempo máximo 12 h" },
      "100": { name: "Cien kilómetros", text: "Día y noche en el recorrido, con llegadas durante la gran fiesta del sábado.", when: "Sábado 27 · 10:00", max: "Tiempo máximo 26 h" },
    },
    routeLabel: "Recorrido",
    registerThis: "Inscribirse en esta carrera",
    downloadGpx: "Descargar GPX",
    gpxAria: "Descargar GPX de la carrera {name}",
    facts: { start: "Salida", time: "Hora", max: "Tiempo máx.", gain: "Desnivel est." },
    miniTitle: "Mini carrera infantil · 4 a 12 años",
    miniText: "Sábado 27 a las 11:30, en el village de Arona, 5 € para niños y niñas de 4 a 12 años, con pago online al inscribirse. Recorridos adaptados por edad: 4-6 años, unos 400 m; 7-9 años, unos 800 m; 10-12 años, unos 1,2 km. Un padre o una madre puede correr al lado de los más pequeños, y todos los niños reciben una medalla al llegar a meta.",
    miniBtn: "Inscribirse en la mini",
    priceLabel: "Precio", free: "5 €", payShort: "Pago online al inscribirte",
  },
  routes: {
    kicker: "Para tu reloj GPS",
    title: "Recorridos y GPX",
    lead: "Descarga el trazado de tu carrera en formato GPX e impórtalo en tu reloj o en tu aplicación (Garmin Connect, Coros, Suunto, Strava…) para seguir el recorrido el día de la prueba.",
    distance: "Distancia",
    gain: "Desnivel",
    start: "Salida",
    finish: "Llegada",
    download: "Descargar GPX · {km} km",
    note: "Recorridos del proyecto, trazados sobre lugares reales de Tenerife y sujetos a ajustes antes del evento. Distancias y desnivel estimados.",
  },
  program: {
    kicker: "26–28 de marzo de 2027",
    title: "El programa",
    lead: "Tres días de carreras, conferencias, conciertos y entregas de premios, con el village de Arona como corazón del evento.",
    daysAria: "Días del evento",
    days: {
      vie: {
        label: "Viernes 26",
        sub: "La salida del ultra",
        rows: [
          { time: "10:00–20:00", title: "Apertura del village", note: "Acreditación y entrega de dorsales", pill: "Village" },
          { time: "10:00–16:00", title: "Control de material obligatorio del ultra", pill: "Ultra" },
          { time: "10:30–12:00", title: "Conferencias", note: "Trail, nutrición deportiva y preparación del corredor", pill: "Village" },
          { time: "12:00–13:00", title: "Presentación de los corredores de élite", pill: "Village" },
          { time: "15:00", title: "Ceremonia de inauguración", pill: "Village" },
          { time: "16:30", title: "Briefing de seguridad a los participantes", pill: "Corredores" },
          { time: "18:00", title: "Salida del Ultra 170 km desde Anaga", note: "Tiempo máximo 42 h · primeros en meta tras unas 19 h", pill: "Salida", hot: true },
          { time: "21:00–23:30", title: "Concierto y seguimiento en directo en pantalla gigante", pill: "Village" },
        ],
      },
      sab: {
        label: "Sábado 27",
        sub: "El gran día",
        rows: [
          { time: "06:00", title: "Salida 50 km", note: "Tiempo máximo 12 h", pill: "Salida", hot: true },
          { time: "08:00", title: "Salida 21 km", note: "Tiempo máximo 4 h", pill: "Salida", hot: true },
          { time: "09:00", title: "Salida 10 km", note: "Tiempo máximo 2 h", pill: "Salida", hot: true },
          { time: "10:00", title: "Salida 100 km", note: "Tiempo máximo 26 h", pill: "Salida", hot: true },
          { time: "11:30", title: "Mini carrera infantil · 4 a 12 años", note: "5 €, en el village de Arona · 4-6 años: unos 400 m · 7-9 años: unos 800 m · 10-12 años: unos 1,2 km · medalla para todos", pill: "Familias" },
          { time: "12:00–15:00", title: "Llegada de los primeros del Ultra", pill: "Meta" },
          { time: "15:00", title: "Entrega de premios a los primeros del Ultra", pill: "Podio" },
          { time: "18:30", title: "Entrega de premios del 10, 21 y 50 km", pill: "Podio" },
          { time: "20:30–24:00", title: "Llegadas del 100 km, concierto y gran fiesta nocturna", pill: "Village" },
        ],
      },
      dom: {
        label: "Domingo 28",
        sub: "Clausura",
        rows: [
          { time: "09:30", title: "Entrega de premios a los primeros del 100 km", pill: "Podio" },
          { time: "12:00", title: "Cierre de la barrera horaria final", note: "Últimos corredores del ultra y del 100 km en meta", pill: "Meta", hot: true },
          { time: "12:30–14:00", title: "Ceremonia de clausura y entrega de premios final", pill: "Village" },
        ],
      },
    },
  },
  live: {
    kicker: "Seguimiento en directo",
    title: "Live · En directo",
    lead: "Sigue la carrera desde el village o desde casa: mapa de líderes, clasificación por distancia y búsqueda por dorsal. Esta es una vista previa con datos de demostración.",
    demoBadge: "Datos de demostración",
    noteStrong: "Durante el evento, el seguimiento estará activo aquí.",
    note: "Los tiempos oficiales llegarán del prestatario de cronometraje Bulltiming y el seguimiento GPS estará disponible para el 100 km y el Ultra 170 km. Los nombres y tiempos de esta vista previa son ficticios, solo para mostrar cómo funcionará.",
    mapTitle: "Mapa de líderes",
    mapCaption: "Tenerife real, en imagen satelital. Los puntos 1, 2 y 3 marcan a los líderes de la distancia elegida; el punto verde es la salida y el dorado, la meta en Los Cristianos. Recorrido de demostración.",
    standingsTitle: "Clasificación en directo",
    distAria: "Distancia de la clasificación",
    pos: "Pos.", runner: "Corredor/a", lastCp: "Último punto", time: "Tiempo", gap: "Diferencia",
    searchLabel: "Busca a tu corredor/a",
    searchPh: "Número de dorsal o nombre (ej.: 1701 o Mathys)",
    clear: "Borrar",
    noResults: "Ningún corredor de demostración coincide con esa búsqueda. Prueba con un dorsal como 1701 o un nombre como Mathys.",
    viewBtn: "Ver en la clasificación",
    splitsTitle: "Tiempos por punto de control",
    running: "En carrera", finished: "En meta", finish: "Meta",
    pageTitle: "Live · Seguimiento en directo · Teide Ultra Week",
    teaserTitle: "Sigue la carrera en directo",
    teaserText: "Mapa de líderes sobre la isla real, clasificación por distancia y búsqueda por dorsal, en su propia página. Vista previa con datos de demostración: durante el evento, los tiempos oficiales llegarán de Bulltiming.",
    teaserBtn: "Abrir el Live",
  },
  village: {
    kicker: "El corazón del evento",
    title: "Village en Arona",
    lead: "Un gran terreno municipal convertido durante tres días en la casa del trail: meta, feria, escenario y punto de encuentro de corredores, familias y visitantes.",
    alt: "Los Cristianos, en Arona, desde el puerto: playa, paseo marítimo y la montaña de Guaza al fondo",
    caption: "Arona y Los Cristianos acogen la meta y el village del evento.",
    feat: [
      ["Feria del corredor", "Unos 40 stands de expositores: material deportivo, movilidad eléctrica y tecnología."],
      ["Foodtrucks y restauración", "Zona de comida y descanso para recuperar fuerzas entre salida y meta."],
      ["Pantallas gigantes", "Retransmisión en directo y seguimiento GPS de los corredores en el recorrido."],
      ["Escenario y conciertos", "Conferencias, presentación de élites, speaker oficial y fiesta nocturna."],
      ["Dorsales y kits", "Entrega de dorsales y 2.000 kits de bienvenida con la camiseta del evento."],
      ["Servicios al corredor", "Consigna, vestuarios, duchas, puesto de socorro y lanzaderas."],
    ],
  },
  participate: {
    kicker: "Forma parte",
    title: "¿Cómo quieres vivirla?",
    lead: "Corriendo, ayudando desde dentro o animando en meta: hay un sitio para ti en la Teide Ultra Week.",
    groupAria: "Formas de participar",
    goForm: "Ir al formulario de inscripción",
    paths: {
      corredor: {
        label: "Corredor/a",
        num: "01",
        text: "Elige entre 10, 21, 50, 100 o el ultra de 170 km y cruza Tenerife a pie.",
        title: "Inscripciones",
        steps: [
          ["Elige tu distancia", ": 10, 21, 50, 100 o el ultra de 170 km, según tu nivel."],
          ["Inscríbete y paga online", " en esta página, con tus datos y tu talla de camiseta: tu plaza queda confirmada cuando el pago se completa, y pedimos tu camiseta solo si has pagado."],
          ["Recoge tu dorsal", " el viernes 26 en el village de Arona con tu documento de identidad, tu kit de bienvenida y tu camiseta, sin pagar nada más allí. El ultra pasa además el control de material obligatorio."],
          ["Cruza la meta", " y recoge tu medalla de finisher; los del ultra, también su chaleco."],
        ],
      },
      voluntario: {
        label: "Voluntario/a",
        num: "02",
        text: "Unos 400 voluntarios hacen posible el evento: avituallamientos, balizamiento y acogida.",
        title: "Voluntariado",
        steps: [
          ["Inscríbete en el formulario de voluntariado", " de esta página: está abierto a población local, estudiantes y clubes."],
          ["Elige tu sector", ": avituallamientos, balizamiento del recorrido o acogida en el village."],
          ["Formación previa", " con los responsables de cada área antes del fin de semana."],
          ["Vive el evento desde dentro", ": unos 400 voluntarios sostienen las cinco carreras."],
        ],
      },
      publico: {
        label: "Público y familias",
        num: "03",
        text: "Conciertos, feria, mini carrera infantil (5 €) para niños de 4 a 12 años y la emoción de la meta en Arona.",
        title: "Público y familias",
        steps: [
          ["Ven al village de Arona", ": feria, foodtrucks, conferencias y conciertos durante los tres días."],
          ["Sigue la carrera en directo", " en las pantallas gigantes, con el seguimiento GPS de los corredores."],
          ["Trae a los peques", " de 4 a 12 años a la mini carrera infantil (5 €) del sábado a las 11:30 en el village de Arona."],
          ["Anima en meta", ": las llegadas del ultra y la gran fiesta nocturna del sábado son el momento cumbre."],
        ],
      },
    },
  },
  shirts: {
    kicker: "Corredores y voluntarios",
    title: "La camiseta oficial",
    lead: "Cada corredor recibe la camiseta negra y naranja con el distintivo de su distancia en el pecho; el Ultra 170 km lo lleva en dorado. Los voluntarios visten el modelo degradado, para reconocerlos de lejos en el village y en los avituallamientos. Indica tu talla en el formulario siguiente; si eres voluntario/a, tienes tu propio formulario más abajo.",
    runnerTitle: "Corredor · 10 km",
    runnerText: "El distintivo naranja marca tu distancia.",
    runnerAlt: "Corredor con la camiseta oficial negra y naranja de la Teide Ultra Week, con el distintivo 10 km en el pecho",
    ultraTitle: "Corredora · Ultra 170 km",
    ultraText: "La prueba reina lleva su distintivo dorado.",
    ultraAlt: "Corredora con la camiseta oficial negra y naranja de la Teide Ultra Week, con el distintivo dorado Ultra 170 km en el pecho",
    volTitle: "Voluntariado",
    volText: "Degradado volcánico, visible de un vistazo.",
    volAlt: "Voluntaria con la camiseta degradada azul, naranja y amarilla de la Teide Ultra Week",
  },
  vol: {
    navLabel: "Voluntarios",
    shirtLink: "Quiero ser voluntario/a",
    goForm: "Ir al formulario de voluntarios",
    kicker: "Voluntariado",
    title: "Sé voluntario/a",
    lead: "Unos 400 voluntarios hacen posible la Teide Ultra Week: ayudan en el village de Arona y en los recorridos, en avituallamientos, salidas y meta. Inscríbete y vive el evento desde dentro.",
    caption: "El modelo degradado del equipo de voluntarios, visible de un vistazo.",
    perks: [
      ["Camiseta oficial degradada", "La tuya, en tu talla, para que te reconozcan de lejos en el village y en los avituallamientos."],
      ["Comida y bebida", "Durante tus turnos de voluntariado, para recuperar fuerzas."],
      ["Acreditación oficial", "Acceso a las zonas de trabajo del evento durante todo el fin de semana."],
    ],
    formAria: "Formulario de inscripción de voluntarios",
    legendVol: "Tu voluntariado",
    availability: "Disponibilidad",
    availabilityHint: "Marca los días que puedes venir, o todo el fin de semana.",
    days: ["Viernes 26", "Sábado 27", "Domingo 28", "Todo el fin de semana"],
    area: "Área preferida",
    areas: ["Village · salidas y meta", "Avituallamientos", "Recogida de dorsales", "Recorridos y seguridad", "Donde haga falta"],
    languages: "Idiomas que hablas",
    languagesPh: "Ej.: español, inglés, francés",
    experience: "Experiencia previa (opcional)",
    experiencePh: "Cuéntanos si has sido voluntario/a en otros eventos…",
    consentAria: "Acepto que la organización use mis datos para gestionar mi inscripción como voluntario/a",
    consentStrong: "Acepto que la organización use mis datos",
    consentRest: " para gestionar mi inscripción como voluntario/a en la Teide Ultra Week: preparar mi camiseta en mi talla, organizar mis turnos y contactarme sobre el voluntariado. Mis datos no se publican ni se ceden a terceros.",
    submit: "Inscribirme como voluntario/a",
    privacy: "Tus datos quedan guardados de forma privada para la organización del evento. La lista de voluntarios no es pública.",
    errors: {
      availability: "Marca al menos un día de disponibilidad.",
      languages: "Escribe los idiomas que hablas.",
    },
    success: {
      kicker: "Inscripción de voluntario/a confirmada",
      greeting: "¡Bienvenido/a al equipo, {name}!",
      textA: "Tu inscripción como voluntario/a ha quedado registrada. Recoge tu acreditación y tu camiseta degradada talla ",
      textB: " en el village de Arona el viernes 26 de marzo.",
      name: "Nombre", availability: "Disponibilidad", area: "Área preferida", size: "Talla de camiseta", email: "Email",
      again: "Inscribir a otra persona",
    },
  },
  pay: {
    legend: "Pago online seguro",
    secure: "Pago online seguro",
    methods: "Tarjeta · PayPal · Bizum",
    choose: "Elige cómo quieres pagar",
    methodCard: "Tarjeta bancaria",
    methodPaypalSub: "Paga con tu cuenta PayPal",
    methodBizumSub: "Desde la aplicación de tu banco",
    paypalText: "Al confirmar, te redirigiremos a PayPal para pagar {amount} de forma segura con tu cuenta PayPal. Cuando el pago esté completado, volverás aquí y tu plaza o tu pedido quedará confirmado.",
    paypalBtn: "Pagar {amount} con PayPal",
    bizumLabel: "Número de móvil para Bizum",
    bizumHint: "Móvil español de 9 dígitos que empieza por 6 o 7, asociado a Bizum en tu banco.",
    bizumText: "Enviaremos una solicitud de pago Bizum de {amount} a este número. Ábrela en la aplicación de tu banco y acéptala para completar el pago y confirmar.",
    bizumBtn: "Pagar {amount} con Bizum",
    processingPaypal: "Redirigiendo a PayPal…",
    processingBizum: "Enviando la solicitud Bizum…",
    paidPhrase: {tarjeta: "con tarjeta bancaria", paypal: "con PayPal", bizum: "con Bizum"},
    note: "Tu plaza solo queda confirmada cuando el pago se completa. Así pedimos las camisetas únicamente para las personas inscritas que han pagado.",
    cardNumber: "Número de tarjeta", cardNumberPh: "1234 5678 9012 3456",
    expiry: "Caducidad (MM/AA)", expiryPh: "MM/AA",
    cvc: "CVC", cvcPh: "123",
    holder: "Titular de la tarjeta", holderPh: "Nombre que figura en la tarjeta",
    processing: "Procesando el pago seguro…",
    payReg: "Pagar {amount} y confirmar la inscripción",
    payShop: "Pagar {amount} y confirmar el pedido",
    demo: "Pago de demostración del proyecto escolar: no se realiza ningún cargo real, no hay redirección real a PayPal ni solicitud Bizum real, y los datos de tu tarjeta y tu número de Bizum no se envían ni se guardan.",
    errors: {
      number: "Escribe un número de tarjeta válido (15 o 16 dígitos).",
      expiry: "Escribe una fecha de caducidad válida y futura (MM/AA).",
      cvc: "Escribe el código CVC de 3 o 4 dígitos.",
      holder: "Escribe el nombre del titular de la tarjeta.",
      bizum: "Escribe un número de móvil español válido para Bizum (9 dígitos, empieza por 6 o 7).",
    },
  },
  form: {
    kicker: "Inscripciones abiertas",
    title: "Inscríbete y reserva tu camiseta",
    lead: "Rellena tus datos, elige tu carrera, dinos tu talla y paga online de forma segura. Tu plaza solo queda confirmada cuando el pago se completa: así pedimos las camisetas únicamente para las personas inscritas que han pagado. Tu dorsal y tu camiseta oficial te esperan en el village de Arona.",
    shirtCaption: "Tu camiseta oficial, con el distintivo de tu distancia en el pecho.",
    formAria: "Formulario de inscripción",
    legendData: "Tus datos",
    fullName: "Nombre y apellidos",
    fullNamePh: "Ej.: Ana Pérez García",
    email: "Email",
    emailPh: "tu@email.com",
    phone: "Teléfono",
    phonePh: "600 000 000",
    countryCode: "Indicativo del país",
    phoneHint: "Elige el indicativo de tu país y escribe tu número sin el indicativo.",
    frequentCountries: "Frecuentes",
    allCountries: "Todos los países",
    birth: "Fecha de nacimiento",
    legendRace: "Tu carrera y tu camiseta",
    raceLabel: "Carrera elegida",
    priceTitle: "Total a pagar online ahora",
    payNote: "Pago online seguro al inscribirte, con tarjeta, PayPal o Bizum. Tu plaza queda confirmada cuando el pago se completa; al recoger tu dorsal en el village de Arona solo necesitas tu documento de identidad.",
    payNoteFree: "La mini carrera infantil (de 4 a 12 años) cuesta 5 €, con pago online seguro al inscribirse. Incluye camiseta y medalla.",
    includedTitle: "Incluido en tu inscripción",
    included: ["Camiseta oficial con el distintivo de tu distancia", "Dorsal", "Avituallamientos", "Medalla de finisher"],
    includedLong: "En el 100 km y el Ultra 170 km, además: bases de vida y seguimiento GPS.",
    sizeLabel: "Talla de camiseta",
    sizeAria: "Talla {size}",
    legendEmergency: "Contacto de emergencia",
    emName: "Nombre del contacto",
    emNamePh: "Persona a avisar en caso de emergencia",
    emPhone: "Teléfono del contacto",
    consentAria: "Acepto que la organización use mis datos para gestionar mi inscripción",
    consentStrong: "Acepto que la organización use mis datos",
    consentRest: " para gestionar mi inscripción en la Teide Ultra Week: preparar mi dorsal y mi camiseta en mi talla, contactarme sobre la carrera y avisar a mi contacto de emergencia si hiciera falta. Mis datos no se publican ni se ceden a terceros.",
    submit: "Pagar y confirmar la inscripción",
    registering: "Registrando…",
    privacy: "Tus datos quedan guardados de forma privada para la organización del evento. La lista de inscritos no es pública. Los datos de tu tarjeta y tu número de Bizum no se envían ni se guardan.",
    duplicate: "Ya hay una inscripción con este email en esta carrera. Si es otra persona o quieres inscribirte de nuevo, confírmalo abajo.",
    duplicateBtn: "Sí, inscribir de nuevo",
    failure: "Algo ha fallado. Revisa tu conexión e inténtalo de nuevo.",
  },
  errors: {
    fullName: "Escribe tu nombre y apellidos.",
    email: "Escribe un email válido.",
    phone: "Escribe un teléfono válido.",
    birth: "Escribe tu fecha de nacimiento.",
    birthPast: "La fecha de nacimiento tiene que ser anterior a hoy.",
    size: "Elige tu talla de camiseta.",
    emName: "Escribe el nombre de tu contacto de emergencia.",
    emPhone: "Escribe el teléfono de tu contacto de emergencia.",
    consent: "Tienes que aceptar el uso de tus datos para inscribirte.",
    form: "No se pudo guardar la inscripción. Revisa tus datos e inténtalo de nuevo.",
  },
  success: {
    kicker: "Inscripción confirmada y pagada",
    greeting: "¡Nos vemos en Arona, {name}!",
    textA: "Tu inscripción está confirmada y pagada, y tu plaza reservada. Recoge tu dorsal y tu camiseta talla ",
    textB: " en el village el viernes 26 de marzo, con tu documento de identidad y sin pagar nada más allí.",
    num: "Nº de inscripción",
    name: "Nombre",
    race: "Carrera",
    size: "Talla de camiseta",
    email: "Email",
    payment: "Pagado online",
    paymentText: "Has pagado {amount} {method} de forma segura. Tu plaza está confirmada.",
    paymentFree: "Has pagado 5 € {method} de forma segura. La plaza de la mini carrera infantil (de 4 a 12 años) está confirmada.",
    again: "Inscribir a otra persona",
  },
  org: {
    kicker: "Organización",
    title: "Inscritos y tallas",
    lead: "Zona privada de la organización: aquí se consultan las inscripciones recibidas y cuántas camisetas de cada talla hay que preparar por carrera. Solo visible para la organización.",
    show: "Ver inscritos y tallas",
    hide: "Ocultar inscritos",
    loading: "Cargando inscripciones…",
    denied: "Solo la organización puede ver la lista de inscritos. Si eres de la organización, abre esta página desde tu cuenta.",
    total0: "Todavía no hay inscripciones.",
    totalOne: "1 inscripción en total.",
    totalMany: "{n} inscripciones en total.",
    summaryAria: "Resumen de tallas por carrera",
    registeredOne: "1 inscrito",
    registeredMany: "{n} inscritos",
    shirt: "Camiseta {size}",
    born: "Nac. {date}",
    emergency: "Emergencia: {name} · {phone}",
    delete: "Eliminar",
    deleteAria: "Eliminar inscripción de {name}",
  },
  shop: {
    navLabel: "Tienda",
    pageTitle: "Tienda supporter · Teide Ultra Week",
    back: "← Volver al sitio",
    kicker: "Tienda supporter",
    title: "Viste los colores del Teide",
    lead: "Sudadera, camiseta y accesorios para animar desde el village, aunque no corras. Pide y paga online aquí, y recoge tu pedido en el village de Arona durante el evento: sin envíos. Y si quieres ahorrar, echa un vistazo a los packs con descuento.",
    badges: ["Recogida en el village de Arona", "Pago online seguro", "Sin envío postal", "Packs con descuento"],
    teaserTitle: "La tienda del público",
    teaserText: "Sudadera, camiseta arena, gorra, buff y bolsa para quienes vienen a animar: pide y paga online, y recoge tu pedido en el village los días del evento. También hay packs con descuento.",
    teaserBtn: "Ver la tienda",
    products: [
      ["Sudadera con capucha supporter", "Gris oscuro con el Teide en naranja y cordones rojos. Para las noches de meta en Arona.", "Persona con la sudadera supporter gris oscuro de la Teide Ultra Week"],
      ["Camiseta supporter arena", "Color arena con el Teide al atardecer. La camiseta del público, distinta de la de corredor.", "Persona con la camiseta supporter color arena de la Teide Ultra Week"],
      ["Gorra trail", "Negra y naranja, ligera y transpirable, con el logo del Teide.", "Gorra trail negra y naranja de la Teide Ultra Week"],
      ["Buff naranja", "Con las curvas de nivel del Teide, para el cuello, la cabeza o la muñeca.", "Buff naranja con las curvas de nivel de la Teide Ultra Week"],
      ["Bolsa de cuerdas", "Para guardar tu kit y llevarte un recuerdo del fin de semana.", "Bolsa de cuerdas negra con el Teide en naranja"],
      ["Botella flexible 500 ml", "Negra y naranja con el Teide y las curvas de nivel. Se pliega cuando está vacía.", "Botella flexible negra y naranja de 500 ml de la Teide Ultra Week"],
      ["Calcetines trail", "Negros y naranjas, con refuerzo en talón y puntera para los senderos del Teide.", "Calcetines trail negros y naranjas de la Teide Ultra Week"],
      ["Taza esmaltada", "Blanca con el Teide en naranja, para el café de antes de la salida.", "Taza esmaltada blanca con el Teide en naranja"],
      ["Póster oficial", "El cartel oficial del evento, con el Teide y los recorridos. Para enmarcar en casa.", "Póster oficial de la Teide Ultra Week"],
      ["Cinturón portadorsal", "Negro y naranja, ajustable, con bolsillo con cremallera para llaves o geles. Tu dorsal sin imperdibles.", "Cinturón portadorsal negro y naranja de la Teide Ultra Week"],
      ["Toalla de microfibra", "Negra con el Teide y sus curvas de nivel en naranja. Ligera, compacta y de secado rápido.", "Toalla de microfibra negra con el Teide en naranja"],
      ["Imán souvenir", "El Teide al atardecer para tu nevera. El recuerdo pequeño del fin de semana.", "Imanes souvenir redondos con el Teide al atardecer"],
    ],
    packsTitle: "Packs con descuento",
    packsLead: "Compra cada artículo por separado o ahorra con un pack: el precio tachado es la suma de los artículos sueltos.",
    packs: [
      ["Pack Trail", "Para correr y para el village: lo esencial del trail en un solo pack."],
      ["Pack Supporter", "El look supporter completo para las noches de meta en Arona."],
      ["Pack Village", "Para animar todo el fin de semana sin perderte nada."],
      ["Pack Village Premium", "El pack más completo: sudadera, camiseta y botella para vivir todo el fin de semana."],
    ],
    save: "Ahorras {n} €",
    size: "Talla",
    oneSize: "Talla única",
    qty: "Cantidad",
    add: "Añadir",
    added: "Añadido ✓",
    chooseSize: "Elige una talla primero.",
    sizeLine: "Talla {size}",
    sizeGuide: {
      link: "Guía de tallas", title: "Guía de tallas",
      intro: "Camisetas y sudadera unisex de corte deportivo. Medidas en centímetros y pulgadas.",
      cols: ["Talla", "EU", "US", "UK", "JP", "Pecho", "Largo"],
      fit: "El corte es deportivo y ajustado: si estás entre dos tallas, elige la más grande.",
      measure: "Cómo medirte el pecho: pasa una cinta métrica alrededor de la parte más ancha del pecho, bajo las axilas, sin apretar, y respira con normalidad.",
      socksTitle: "Calcetines trail", socksCols: ["Talla", "Número de pie (EU)"], close: "Cerrar",
    },
    orderTitle: "Tu pedido",
    cartEmpty: "Tu carrito está vacío. Añade artículos de arriba, paga online y recoge tu pedido en el village.",
    remove: "Quitar",
    total: "Total a pagar online",
    pickupNote: "Pago online seguro al confirmar el pedido. Recogida en el village de Arona con tu documento de identidad, sin pagar nada más allí.",
    formAria: "Formulario de pedido y pago de la tienda",
    legendPickup: "Día de recogida",
    pickupHint: "Elige el día en que pasarás por el village de Arona a recoger tu pedido.",
    days: ["Viernes 26 de marzo", "Sábado 27 de marzo", "Domingo 28 de marzo"],
    consentAria: "Acepto que la organización use mis datos para preparar mi pedido de la tienda",
    consentStrong: "Acepto que la organización use mis datos",
    consentRest: " para preparar mi pedido de la tienda y contactarme sobre la recogida en el village. Mis datos no se publican ni se ceden a terceros.",
    submit: "Pagar y confirmar el pedido",
    privacy: "Tu pedido queda guardado de forma privada para la organización. Los datos de tu tarjeta y tu número de Bizum no se envían ni se guardan.",
    errors: { cart: "Añade al menos un artículo a tu pedido.", day: "Elige el día de recogida." },
    success: {
      kicker: "Pedido confirmado y pagado",
      greeting: "¡Pedido confirmado, {name}!",
      text: "Has pagado {total} {method} de forma segura. Te esperamos en el village de Arona el {day} con tu documento de identidad para recoger tu pedido, sin pagar nada más allí.",
      items: "Artículos", total: "Total", day: "Recogida", email: "Email",
      again: "Hacer otro pedido",
    },
  },
  info: {
    navGear: "Material obligatorio",
    navAccess: "Cómo llegar",
    navFaq: "FAQ",
    gearKicker: "Seguridad en la montaña",
    gearTitle: "Material obligatorio",
    gearLead: "El material obligatorio no es un capricho: es tu seguridad si cambia el tiempo o te pierdes. Prepáralo la víspera y llévalo durante toda la carrera.",
    gearCards: [
      ["10 km · 21 km", "Lo esencial para debutar", [
        "Dorsal visible en el pecho durante toda la carrera",
        "Reserva de agua (mínimo 0,5 L)",
        "Teléfono móvil cargado, con el número de la organización guardado",
        "Calzado de trail y ropa adecuada a la meteorología",
      ]],
      ["50 km", "Salida de madrugada: suma esto", [
        "Todo lo del 10 y el 21 km",
        "Frontal en buen estado (la salida es a las 06:00, aún de noche)",
        "Manta de supervivencia",
        "Chaqueta cortavientos",
        "Reserva alimentaria (barritas, geles o comida)",
        "Reserva de agua (mínimo 1 L)",
      ]],
      ["100 km · Ultra 170 km", "La lista completa, sin excepciones", [
        "Dorsal visible y documento de identidad",
        "Frontal con pilas o batería de repuesto",
        "Manta de supervivencia",
        "Chaqueta impermeable con capucha",
        "Pantalón o malla larga",
        "Guantes y gorro",
        "Reserva de agua (mínimo 1 L) y reserva alimentaria",
        "Teléfono móvil cargado",
        "Silbato",
        "Venda elástica adhesiva",
        "Vaso personal para los avituallamientos (sin vasos desechables)",
      ]],
    ],
    gearNoteStrong: "Control de material: ",
    gearNote: "el Ultra 170 km pasa el control obligatorio el viernes 26, de 10:00 a 16:00, en el village de Arona, antes de recoger el dorsal. En todas las distancias puede haber controles sorpresa en el recorrido: si te falta material obligatorio, la organización puede penalizarte o descalificarte.",
    accessKicker: "Llegar a Arona",
    accessTitle: "Cómo llegar",
    accessLead: "El village, la meta y la entrega de dorsales están en Arona, en la zona de Los Cristianos, al sur de Tenerife. Así llegas sin complicarte.",
    accessCards: [
      ["En coche", "Por la autopista TF-1, salida hacia Los Cristianos / Arona. Habrá aparcamiento habilitado cerca del village, señalizado desde la entrada del municipio. Ven con tiempo el viernes: es el día de recogida de dorsales."],
      ["En autobús (TITSA)", "Desde el aeropuerto Tenerife Sur (TFS) hay autobuses directos hacia Los Cristianos y Costa Adeje, a pocos minutos del village. Desde Santa Cruz y La Laguna, los autobuses exprés al sur paran también en Los Cristianos."],
      ["Lanzaderas de la organización", "El día de cada carrera, lanzaderas gratuitas salen del village hacia las salidas, incluida la del Ultra 170 km en Anaga el viernes por la tarde. Los horarios se confirman por email y en el village."],
      ["Dónde dormir", "El hotel partner del evento está en el sur, junto a la zona de meta, y hay alojamiento para todos los presupuestos en Los Cristianos, Playa de las Américas y Costa Adeje. Reserva pronto: el evento cae en Semana Santa."],
    ],
    faqKicker: "Dudas frecuentes",
    faqTitle: "Preguntas frecuentes",
    faqLead: "Lo que todo corredor pregunta antes de la salida. Si tu duda no está aquí, escríbenos.",
    faqItems: [
      ["¿Cómo pago mi inscripción?", "Online, con tarjeta, PayPal o Bizum, en el momento de inscribirte en esta página. Tu plaza solo queda confirmada cuando el pago se completa: así pedimos las camisetas únicamente para las personas inscritas que han pagado, y nadie deja gastos sin cubrir si al final no viene."],
      ["¿Dónde y cuándo recojo mi dorsal?", "En el village de Arona, el viernes 26 de marzo de 10:00 a 20:00. Trae tu documento de identidad: tu inscripción ya está pagada online, así que solo recibes tu dorsal y tu camiseta oficial en tu talla, sin pagar nada más allí."],
      ["¿Puede otra persona recoger mi dorsal?", "Sí. Debe traer una autorización firmada por ti, una copia de tu documento de identidad y su propio documento. No tiene que pagar nada: la inscripción ya está pagada online."],
      ["¿Puedo cancelar o traspasar mi inscripción?", "Sí. Si cancelas antes del 19 de febrero, te reembolsamos el importe completo; entre el 20 de febrero y el 19 de marzo, el reembolso es del 50 %. Hasta el 19 de marzo también puedes traspasar tu inscripción a otra persona sin coste; después, por logística (camisetas y dorsales ya pedidos), ya no es posible cancelar ni traspasar."],
      ["¿Puedo cambiar de distancia?", "Sí, según las plazas disponibles, escribiéndonos antes del 19 de marzo. Si la nueva distancia es más cara, pagas la diferencia online; si es más barata, te reembolsamos la diferencia."],
      ["¿Necesito certificado médico?", "Es obligatorio para el 100 km y el Ultra 170 km (con menos de 12 meses de antigüedad): tráelo al recoger tu dorsal, sin él no podremos entregártelo. Para el resto de distancias es muy recomendable."],
      ["¿Qué pasa si hace mal tiempo?", "La seguridad manda. Según las condiciones, la organización puede activar recorridos alternativos, retrasar una salida, acortar una carrera o suspenderla. Cualquier cambio se anuncia por email, en el village y en las pantallas gigantes."],
      ["¿Mis acompañantes pueden ayudarme en los avituallamientos?", "Solo en los puntos de asistencia autorizados y en las bases de vida del 100 km y del Ultra, que se indican en el briefing. Fuera de esos puntos, la ayuda externa no está permitida. En el village y en meta, en cambio, tus acompañantes son más que bienvenidos."],
      ["¿Hay duchas y consigna en el village?", "Sí: el village tiene consigna para tu mochila, vestuarios, duchas y puesto de socorro, además de foodtrucks y zona de descanso para recuperar fuerzas tras la meta."],
    ],
    contactTitle: "¿Otra pregunta?",
    contactText: "Escríbenos y el equipo de la organización te responderá lo antes posible.",
    contactBtn: "hola@teideultraweek.example",
  },
  footer: {
    dates: "26–28 de marzo de 2027 · Village y meta en Arona, Tenerife.",
    slogan: "Cruza Tenerife a pie.",
    organizes: "Organiza",
    orgText: "Tenerife Trail Events S.L., con el apoyo institucional del Cabildo de Tenerife y de los ayuntamientos por los que discurre la prueba.",
    small: "Proyecto escolar ficticio de diseño y organización de un evento (REK). La empresa organizadora y el evento son una propuesta de aula: no es una prueba real ni está afiliada oficialmente a UTMB.",
  },
};


const en = {
  nav: { aria: "Main", langAria: "Change language", races: "Races", routes: "GPX routes", program: "Programme", live: "Live", village: "Village", participate: "Take part", register: "Sign up" },
  hero: {
    alt: "Trail runner crossing a rocky ridge at sunrise, above a sea of clouds",
    dates: "26–28 March 2027 · Arona, Tenerife",
    slogan: "Cross Tenerife on foot.",
    sub: "Three days of trail running festival, from the volcano to the ocean: five races for every level and a 170 km ultra that crosses almost the whole island.",
    registerNow: "Sign up now",
    choose: "Choose your distance",
    countAria: "Countdown to 26 March 2027",
    days: "Days", hours: "Hours", min: "Min", sec: "Sec",
  },
  statsAria: "Event figures",
  stats: [
    ["+2,000", "runners across the 5 races"],
    ["6,000", "visitors over the weekend"],
    ["5+1", "races plus a kids' mini race"],
    ["170 km", "the ultra that crosses the island"],
  ],
  island: {
    kicker: "The island as the stage",
    title1: "From the volcano",
    title2: "to the ocean",
    p1a: "Tenerife packs a unique landscape into just a few kilometres: ",
    p1s: "Mount Teide, the laurel forests of Anaga, ravines, high-altitude trails and the Atlantic coast",
    p1b: ". A mild climate and a wealth of tourism experience do the rest.",
    p2a: "Teide Ultra Week is born at Easter to become ",
    p2s: "the island's leading annual trail running event",
    p2b: ": amateur and elite runners, families, sports tourists and local spectators sharing the same weekend.",
    tags: ["Runners aged 25 to 50", "Families and children", "Sports tourism", "Local spectators and students"],
    alt: "Mount Teide at sunset above the volcanic landscape of Las Cañadas, with trails through the high-altitude vegetation",
    caption: "Mount Teide watches over the course: the island is crossed from north to south, from Anaga to Arona.",
  },
  raceLabels: {
    "10": "10 km · Discovery",
    "21": "21 km · Mid-mountain",
    "50": "50 km · The leap",
    "100": "100 km · One hundred kilometres",
    "170": "Ultra 170 km · Anaga → Arona",
    mini: "Kids' mini race · ages 4 to 12",
  },
  raceDetails: {
    "170": { title: "Ultra · 170 km", text: "Start from Anaga on Friday at 18:00. Mandatory kit check the same day, from 10:00 to 16:00, in the village. Live GPS tracking and final cut-off on Sunday at 12:00.", day: "Fri 26" },
    "10": { title: "10 km · Discovery", text: "The distance to make your trail debut and cross the village finish line with all the Saturday atmosphere. Prize ceremony at 18:30.", day: "Sat 27" },
    "21": { title: "21 km · Mid-mountain", text: "A mountain half marathon for runners with trail experience. Prize ceremony at 18:30, together with the 10 and 50 km.", day: "Sat 27" },
    "50": { title: "50 km · The leap", text: "A pre-dawn start and a full day in the mountains. The first great ultra-distance challenge, with finish and party in the village.", day: "Sat 27" },
    "100": { title: "100 km · One hundred kilometres", text: "Day and night on the course: finishers arrive during the concert and the big Saturday night party. Podium on Sunday at 09:30.", day: "Sat 27" },
  },
  races: {
    kicker: "Five distances, one weekend",
    title: "Choose your race",
    lead: "Everyone takes part at their own level: from a first trail experience to the ultra that crosses the island. Tap a distance to see its details and sign up for it. Registration and payment are online: your place is confirmed once the payment is complete.",
    groupAria: "Distances",
    ultraBadge: "The great crossing",
    ultraName: "Ultra · Anaga → Arona",
    ultraText: "The flagship race: a dusk start from Anaga, a night in the mountains, around 15 checkpoints and a finish in the Arona village. The leaders finish after about 19 hours.",
    ultraWhen: "Friday 26 · 18:00",
    ultraMax: "Time limit 42 h · mandatory kit check",
    ultraAlt: "Stone-stepped trail through moss-covered laurel forest in Anaga Rural Park",
    cards: {
      "10": { name: "Discovery", text: "The gateway to trail running: ideal for a debut and for soaking up the finish-line atmosphere.", when: "Saturday 27 · 09:00", max: "Time limit 2 h" },
      "21": { name: "Mid-mountain", text: "A mountain half marathon for runners who already know the trails.", when: "Saturday 27 · 08:00", max: "Time limit 4 h" },
      "50": { name: "The leap", text: "A pre-dawn start and a full day in the mountains: the first great challenge.", when: "Saturday 27 · 06:00", max: "Time limit 12 h" },
      "100": { name: "One hundred kilometres", text: "Day and night on the course, with finishers arriving during Saturday's big party.", when: "Saturday 27 · 10:00", max: "Time limit 26 h" },
    },
    routeLabel: "Route",
    registerThis: "Sign up for this race",
    downloadGpx: "Download GPX",
    gpxAria: "Download GPX for the {name} race",
    facts: { start: "Start", time: "Time", max: "Time limit", gain: "Est. elevation gain" },
    miniTitle: "Kids' mini race · ages 4 to 12",
    miniText: "Saturday 27 at 11:30, in the Arona village, €5 for children aged 4 to 12, paid online when you sign up. Age-adapted courses: ages 4-6, about 400 m; ages 7-9, about 800 m; ages 10-12, about 1.2 km. A parent can run alongside the youngest children, and every child receives a medal at the finish.",
    miniBtn: "Sign up for the mini",
    priceLabel: "Price", free: "€5", payShort: "Pay online when you sign up",
  },
  routes: {
    kicker: "For your GPS watch",
    title: "Routes and GPX",
    lead: "Download your race route in GPX format and import it into your watch or app (Garmin Connect, Coros, Suunto, Strava…) to follow the course on race day.",
    distance: "Distance", gain: "Elevation gain", start: "Start", finish: "Finish",
    download: "Download GPX · {km} km",
    note: "Project routes, drawn over real places in Tenerife and subject to adjustments before the event. Distances and elevation gain are estimates.",
  },
  program: {
    kicker: "26–28 March 2027",
    title: "The programme",
    lead: "Three days of races, talks, concerts and prize ceremonies, with the Arona village at the heart of the event.",
    daysAria: "Event days",
    days: {
      vie: {
        label: "Friday 26", sub: "The ultra start",
        rows: [
          { time: "10:00–20:00", title: "Village opens", note: "Accreditation and bib collection", pill: "Village" },
          { time: "10:00–16:00", title: "Mandatory ultra kit check", pill: "Ultra" },
          { time: "10:30–12:00", title: "Talks", note: "Trail running, sports nutrition and runner preparation", pill: "Village" },
          { time: "12:00–13:00", title: "Elite runners presentation", pill: "Village" },
          { time: "15:00", title: "Opening ceremony", pill: "Village" },
          { time: "16:30", title: "Safety briefing for participants", pill: "Runners" },
          { time: "18:00", title: "Ultra 170 km start from Anaga", note: "Time limit 42 h · leaders finish after about 19 h", pill: "Start", hot: true },
          { time: "21:00–23:30", title: "Concert and live tracking on the big screen", pill: "Village" },
        ],
      },
      sab: {
        label: "Saturday 27", sub: "The big day",
        rows: [
          { time: "06:00", title: "50 km start", note: "Time limit 12 h", pill: "Start", hot: true },
          { time: "08:00", title: "21 km start", note: "Time limit 4 h", pill: "Start", hot: true },
          { time: "09:00", title: "10 km start", note: "Time limit 2 h", pill: "Start", hot: true },
          { time: "10:00", title: "100 km start", note: "Time limit 26 h", pill: "Start", hot: true },
          { time: "11:30", title: "Kids' mini race · ages 4 to 12", note: "€5, in the Arona village · ages 4-6: about 400 m · ages 7-9: about 800 m · ages 10-12: about 1.2 km · medal for everyone", pill: "Families" },
          { time: "12:00–15:00", title: "First ultra finishers arrive", pill: "Finish" },
          { time: "15:00", title: "Prize ceremony for the first ultra finishers", pill: "Podium" },
          { time: "18:30", title: "Prize ceremony for the 10, 21 and 50 km", pill: "Podium" },
          { time: "20:30–24:00", title: "100 km finishers, concert and big night party", pill: "Village" },
        ],
      },
      dom: {
        label: "Sunday 28", sub: "Closing",
        rows: [
          { time: "09:30", title: "Prize ceremony for the first 100 km finishers", pill: "Podium" },
          { time: "12:00", title: "Final cut-off closes", note: "Last ultra and 100 km runners at the finish", pill: "Finish", hot: true },
          { time: "12:30–14:00", title: "Closing ceremony and final prize giving", pill: "Village" },
        ],
      },
    },
  },
  live: {
    kicker: "Live tracking",
    title: "Live",
    lead: "Follow the race from the village or from home: leaders' map, standings by distance and bib search. This is a preview with demonstration data.",
    demoBadge: "Demonstration data",
    noteStrong: "During the event, live tracking will be active here.",
    note: "Official times will come from timing partner Bulltiming, and GPS tracking will be available for the 100 km and the Ultra 170 km. The names and times in this preview are fictional, just to show how it will work.",
    mapTitle: "Leaders' map",
    mapCaption: "The real Tenerife, in satellite imagery. Dots 1, 2 and 3 mark the leaders of the selected distance; the green dot is the start and the gold dot is the finish in Los Cristianos. Demonstration route.",
    standingsTitle: "Live standings",
    distAria: "Standings distance",
    pos: "Pos.", runner: "Runner", lastCp: "Last checkpoint", time: "Time", gap: "Gap",
    searchLabel: "Find your runner",
    searchPh: "Bib number or name (e.g. 1701 or Mathys)",
    clear: "Clear",
    noResults: "No demonstration runner matches that search. Try a bib like 1701 or a name like Mathys.",
    viewBtn: "View in the standings",
    splitsTitle: "Checkpoint times",
    running: "On course", finished: "Finished", finish: "Finish",
    pageTitle: "Live tracking · Teide Ultra Week",
    teaserTitle: "Follow the race live",
    teaserText: "Leaders' map over the real island, standings by distance and bib search, on its own page. Preview with demonstration data: during the event, official times will come from Bulltiming.",
    teaserBtn: "Open Live",
  },
  village: {
    kicker: "The heart of the event",
    title: "Village in Arona",
    lead: "A large municipal site turned for three days into the home of trail running: finish line, expo, stage and meeting point for runners, families and visitors.",
    alt: "Los Cristianos, in Arona, from the harbour: beach, seafront promenade and Guaza mountain in the background",
    caption: "Arona and Los Cristianos host the finish line and the event village.",
    feat: [
      ["Runners' expo", "Around 40 exhibitor stands: sports gear, electric mobility and technology."],
      ["Food trucks and catering", "A food and rest area to recover between start and finish."],
      ["Big screens", "Live broadcast and GPS tracking of the runners on the course."],
      ["Stage and concerts", "Talks, elite presentation, official speaker and night party."],
      ["Bibs and kits", "Bib collection and 2,000 welcome kits with the event T-shirt."],
      ["Runner services", "Bag drop, changing rooms, showers, first-aid post and shuttles."],
    ],
  },
  participate: {
    kicker: "Be part of it",
    title: "How do you want to live it?",
    lead: "Running, helping from the inside or cheering at the finish: there is a place for you at Teide Ultra Week.",
    groupAria: "Ways to take part",
    goForm: "Go to the sign-up form",
    paths: {
      corredor: {
        label: "Runner", num: "01",
        text: "Choose from 10, 21, 50, 100 or the 170 km ultra and cross Tenerife on foot.",
        title: "Sign-ups",
        steps: [
          ["Choose your distance", ": 10, 21, 50, 100 or the 170 km ultra, depending on your level."],
          ["Sign up and pay online", " on this page, with your details and your T-shirt size: your place is confirmed once the payment is complete, and we only order your T-shirt if you have paid."],
          ["Collect your bib", " on Friday 26 in the Arona village with your ID, your welcome kit and your T-shirt, with nothing more to pay there. The ultra also includes the mandatory kit check."],
          ["Cross the finish line", " and collect your finisher medal; ultra finishers also get their vest."],
        ],
      },
      voluntario: {
        label: "Volunteer", num: "02",
        text: "Around 400 volunteers make the event possible: aid stations, course marking and welcome.",
        title: "Volunteering",
        steps: [
          ["Sign up in the volunteer form", " on this page: it is open to local residents, students and clubs."],
          ["Choose your area", ": aid stations, course marking or welcoming people in the village."],
          ["Training beforehand", " with each area's coordinators before the weekend."],
          ["Live the event from the inside", ": around 400 volunteers support the five races."],
        ],
      },
      publico: {
        label: "Spectators and families", num: "03",
        text: "Concerts, expo, a kids' mini race (€5) for children aged 4 to 12 and the excitement of the finish line in Arona.",
        title: "Spectators and families",
        steps: [
          ["Come to the Arona village", ": expo, food trucks, talks and concerts over the three days."],
          ["Follow the race live", " on the big screens, with GPS tracking of the runners."],
          ["Bring the kids", " aged 4 to 12 to the mini race (€5) on Saturday at 11:30 in the Arona village."],
          ["Cheer at the finish", ": the ultra arrivals and Saturday's big night party are the highlight."],
        ],
      },
    },
  },
  shirts: {
    kicker: "Runners and volunteers",
    title: "The official T-shirt",
    lead: "Every runner receives the black and orange T-shirt with their distance badge on the chest; the Ultra 170 km badge is gold. Volunteers wear the gradient design, so you can spot them from afar in the village and at aid stations. Choose your size in the form below; volunteers have their own form further down.",
    runnerTitle: "Runner · 10 km",
    runnerText: "The orange badge shows your distance.",
    runnerAlt: "Male runner wearing the official black and orange Teide Ultra Week T-shirt, with the 10 km badge on the chest",
    ultraTitle: "Runner · Ultra 170 km",
    ultraText: "The headline race gets a gold badge.",
    ultraAlt: "Female runner wearing the official black and orange Teide Ultra Week T-shirt, with the gold Ultra 170 km badge on the chest",
    volTitle: "Volunteers",
    volText: "A volcanic gradient you can spot at a glance.",
    volAlt: "Volunteer wearing the blue, orange and yellow gradient Teide Ultra Week T-shirt",
  },
  vol: {
    navLabel: "Volunteers",
    shirtLink: "I want to volunteer",
    goForm: "Go to the volunteer form",
    kicker: "Volunteering",
    title: "Become a volunteer",
    lead: "Around 400 volunteers make Teide Ultra Week possible: they help in the Arona village and out on the courses, at aid stations, starts and the finish. Sign up and live the event from the inside.",
    caption: "The volunteer team's gradient design, easy to spot at a glance.",
    perks: [
      ["Official gradient T-shirt", "Yours, in your size, so people can spot you from afar in the village and at aid stations."],
      ["Food and drink", "During your volunteer shifts, to keep your energy up."],
      ["Official accreditation", "Access to the event's working areas all weekend long."],
    ],
    formAria: "Volunteer sign-up form",
    legendVol: "Your volunteering",
    availability: "Availability",
    availabilityHint: "Tick the days you can come, or the whole weekend.",
    days: ["Friday 26", "Saturday 27", "Sunday 28", "Whole weekend"],
    area: "Preferred area",
    areas: ["Village · starts and finish", "Aid stations", "Bib collection", "Courses and safety", "Wherever I'm needed"],
    languages: "Languages you speak",
    languagesPh: "E.g.: Spanish, English, French",
    experience: "Previous experience (optional)",
    experiencePh: "Tell us if you have volunteered at other events…",
    consentAria: "I agree that the organisers may use my details to manage my volunteer registration",
    consentStrong: "I agree that the organisers may use my details",
    consentRest: " to manage my registration as a Teide Ultra Week volunteer: preparing my T-shirt in my size, organising my shifts and contacting me about volunteering. My details are not published or shared with third parties.",
    submit: "Sign up as a volunteer",
    privacy: "Your details are stored privately for the event organisers. The list of volunteers is not public.",
    errors: {
      availability: "Tick at least one day of availability.",
      languages: "Enter the languages you speak.",
    },
    success: {
      kicker: "Volunteer registration confirmed",
      greeting: "Welcome to the team, {name}!",
      textA: "Your volunteer registration has been recorded. Collect your accreditation and your gradient T-shirt in size ",
      textB: " in the Arona village on Friday 26 March.",
      name: "Name", availability: "Availability", area: "Preferred area", size: "T-shirt size", email: "Email",
      again: "Register another person",
    },
  },
  pay: {
    legend: "Secure online payment",
    secure: "Secure online payment",
    methods: "Card · PayPal · Bizum",
    choose: "Choose how you want to pay",
    methodCard: "Bank card",
    methodPaypalSub: "Pay with your PayPal account",
    methodBizumSub: "From your banking app",
    paypalText: "When you confirm, we will redirect you to PayPal to pay {amount} securely with your PayPal account. Once the payment is complete, you will come back here and your place or order will be confirmed.",
    paypalBtn: "Pay {amount} with PayPal",
    bizumLabel: "Mobile number for Bizum",
    bizumHint: "Spanish 9-digit mobile starting with 6 or 7, linked to Bizum at your bank.",
    bizumText: "We will send a Bizum payment request for {amount} to this number. Open it in your banking app and accept it to complete the payment and confirm.",
    bizumBtn: "Pay {amount} with Bizum",
    processingPaypal: "Redirecting to PayPal…",
    processingBizum: "Sending the Bizum request…",
    paidPhrase: {tarjeta: "by bank card", paypal: "with PayPal", bizum: "with Bizum"},
    note: "Your place is only confirmed once the payment is complete. That way we only order T-shirts for registered runners who have paid.",
    cardNumber: "Card number", cardNumberPh: "1234 5678 9012 3456",
    expiry: "Expiry (MM/YY)", expiryPh: "MM/YY",
    cvc: "CVC", cvcPh: "123",
    holder: "Cardholder name", holderPh: "Name printed on the card",
    processing: "Processing secure payment…",
    payReg: "Pay {amount} and confirm registration",
    payShop: "Pay {amount} and confirm order",
    demo: "Demo payment for this school project: no real charge is made, there is no real redirect to PayPal or real Bizum request, and your card details and Bizum number are never sent or stored.",
    errors: {
      number: "Enter a valid card number (15 or 16 digits).",
      expiry: "Enter a valid future expiry date (MM/YY).",
      cvc: "Enter the 3- or 4-digit CVC code.",
      holder: "Enter the cardholder name.",
      bizum: "Enter a valid Spanish mobile number for Bizum (9 digits, starting with 6 or 7).",
    },
  },
  form: {
    kicker: "Sign-ups open",
    title: "Sign up and reserve your T-shirt",
    lead: "Fill in your details, choose your race, tell us your size and pay securely online. Your place is only confirmed once the payment is complete: that way we only order T-shirts for registered runners who have paid. Your bib and your official T-shirt will be waiting at the Arona village.",
    shirtCaption: "Your official T-shirt, with your distance badge on the chest.",
    formAria: "Sign-up form",
    legendData: "Your details",
    fullName: "Full name", fullNamePh: "E.g.: Ana Pérez García",
    email: "Email", emailPh: "you@email.com",
    phone: "Phone", phonePh: "600 000 000",
    countryCode: "Country code",
    phoneHint: "Choose your country code and enter your number without the code.",
    frequentCountries: "Frequent",
    allCountries: "All countries",
    birth: "Date of birth",
    legendRace: "Your race and your T-shirt",
    raceLabel: "Chosen race",
    priceTitle: "Total to pay online now",
    payNote: "Secure online payment when you sign up, by card, PayPal or Bizum. Your place is confirmed once the payment is complete; when you collect your bib at the Arona village, all you need is your ID.",
    payNoteFree: "The kids' mini race (ages 4 to 12) costs €5, paid securely online when you sign up. T-shirt and medal included.",
    includedTitle: "Included in your entry",
    included: ["Official T-shirt with your distance badge", "Race bib", "Aid stations", "Finisher medal"],
    includedLong: "For the 100 km and the Ultra 170 km, also: life bases and GPS tracking.",
    sizeLabel: "T-shirt size",
    sizeAria: "Size {size}",
    legendEmergency: "Emergency contact",
    emName: "Contact name", emNamePh: "Person to call in an emergency",
    emPhone: "Contact phone",
    consentAria: "I agree that the organisers may use my details to manage my registration",
    consentStrong: "I agree that the organisers may use my details",
    consentRest: " to manage my registration for Teide Ultra Week: preparing my bib and my T-shirt in my size, contacting me about the race and calling my emergency contact if needed. My details are not published or shared with third parties.",
    submit: "Pay and confirm registration",
    registering: "Registering…",
    privacy: "Your details are stored privately for the event organisers. The list of registered runners is not public. Your card details and Bizum number are never sent or stored.",
    duplicate: "There is already a registration with this email for this race. If this is a different person, or you want to register again, please confirm below.",
    duplicateBtn: "Yes, register again",
    failure: "Something went wrong. Check your connection and try again.",
  },
  errors: {
    fullName: "Enter your full name.",
    email: "Enter a valid email address.",
    phone: "Enter a valid phone number.",
    birth: "Enter your date of birth.",
    birthPast: "Your date of birth must be before today.",
    size: "Choose your T-shirt size.",
    emName: "Enter your emergency contact's name.",
    emPhone: "Enter your emergency contact's phone number.",
    consent: "You must agree to the use of your details to sign up.",
    form: "Your registration could not be saved. Check your details and try again.",
  },
  success: {
    kicker: "Registration confirmed and paid",
    greeting: "See you in Arona, {name}!",
    textA: "Your registration is confirmed and paid, and your place is booked. Collect your bib and your size ",
    textB: " T-shirt in the village on Friday 26 March, with your ID and nothing more to pay there.",
    num: "Registration no.", name: "Name", race: "Race", size: "T-shirt size", email: "Email",
    payment: "Paid online",
    paymentText: "You have paid {amount} {method} securely online. Your place is confirmed.",
    paymentFree: "You have paid €5 {method} securely online. The kids' mini race place (ages 4 to 12) is confirmed.",
    again: "Register another person",
  },
  org: {
    kicker: "Organisation",
    title: "Registered runners and sizes",
    lead: "Private organisers' area: check the registrations received and how many T-shirts of each size to prepare per race. Only visible to the organisers.",
    show: "View runners and sizes",
    hide: "Hide runners",
    loading: "Loading registrations…",
    denied: "Only the organisers can view the list of registered runners. If you are one of the organisers, open this page from your account.",
    total0: "No registrations yet.",
    totalOne: "1 registration in total.",
    totalMany: "{n} registrations in total.",
    summaryAria: "T-shirt size summary by race",
    registeredOne: "1 runner",
    registeredMany: "{n} runners",
    shirt: "T-shirt {size}",
    born: "Born {date}",
    emergency: "Emergency: {name} · {phone}",
    delete: "Delete",
    deleteAria: "Delete registration for {name}",
  },
  shop: {
    navLabel: "Shop",
    pageTitle: "Supporter shop · Teide Ultra Week",
    back: "← Back to the site",
    kicker: "Supporter shop",
    title: "Wear the colours of Teide",
    lead: "Hoodie, T-shirt and accessories to cheer from the village, even if you are not racing. Order and pay online here, then pick up your order at the Arona village during the event: no shipping. And if you want to save, take a look at the discount packs.",
    badges: ["Pickup at the Arona village", "Secure online payment", "No postal delivery", "Discount packs"],
    teaserTitle: "The supporters' shop",
    teaserText: "Hoodie, sand T-shirt, cap, buff and bag for everyone coming to cheer: order and pay online, then pick up your order at the village on event days. Discount packs available too.",
    teaserBtn: "Visit the shop",
    products: [
      ["Supporter hoodie", "Dark grey with Teide in orange and red drawcords. For finish-line nights in Arona.", "Person wearing the dark grey Teide Ultra Week supporter hoodie"],
      ["Sand supporter T-shirt", "Sand colour with Teide at sunset. The supporters' T-shirt, different from the runners' one.", "Person wearing the sand Teide Ultra Week supporter T-shirt"],
      ["Trail cap", "Black and orange, light and breathable, with the Teide logo.", "Black and orange Teide Ultra Week trail cap"],
      ["Orange buff", "With Teide's contour lines, for your neck, head or wrist.", "Orange buff with Teide contour lines"],
      ["Drawstring bag", "To keep your kit together and take home a souvenir of the weekend.", "Black drawstring bag with Teide in orange"],
      ["Soft flask 500 ml", "Black and orange with Teide and its contour lines. Folds flat when empty.", "Black and orange 500 ml Teide Ultra Week soft flask"],
      ["Trail socks", "Black and orange, with reinforced heel and toe for the Teide trails.", "Black and orange Teide Ultra Week trail socks"],
      ["Enamel mug", "White with Teide in orange, for your pre-race coffee.", "White enamel mug with Teide in orange"],
      ["Official poster", "The official event poster, with Teide and the race routes. One to frame at home.", "Official Teide Ultra Week poster"],
      ["Race bib belt", "Black and orange, adjustable, with a zipped pocket for keys or gels. Your bib without safety pins.", "Black and orange Teide Ultra Week race bib belt"],
      ["Microfibre towel", "Black with Teide and its contour lines in orange. Light, compact and quick-drying.", "Black microfibre towel with Teide in orange"],
      ["Souvenir magnet", "Teide at sunset for your fridge. A small souvenir of the weekend.", "Round souvenir magnets with Teide at sunset"],
    ],
    packsTitle: "Discount packs",
    packsLead: "Buy each item on its own, or save with a pack: the crossed-out price is the total of the items bought separately.",
    packs: [
      ["Pack Trail", "For racing and for the village: the trail essentials in a single pack."],
      ["Pack Supporter", "The complete supporter look for finish-line nights in Arona."],
      ["Pack Village", "For cheering all weekend without missing a thing."],
      ["Pack Village Premium", "The most complete pack: hoodie, T-shirt and bottle for the whole weekend."],
    ],
    save: "You save {n} €",
    size: "Size",
    oneSize: "One size",
    qty: "Quantity",
    add: "Add",
    added: "Added ✓",
    chooseSize: "Choose a size first.",
    sizeLine: "Size {size}",
    sizeGuide: {
      link: "Size guide", title: "Size guide",
      intro: "Unisex T-shirts and hoodie with an athletic cut. Measurements in centimetres and inches.",
      cols: ["Size", "EU", "US", "UK", "JP", "Chest", "Length"],
      fit: "The cut is athletic and fitted: if you are between two sizes, choose the larger one.",
      measure: "How to measure your chest: wrap a tape measure around the widest part of your chest, under your armpits, without pulling it tight, and breathe normally.",
      socksTitle: "Trail socks", socksCols: ["Size", "Shoe size (EU)"], close: "Close",
    },
    orderTitle: "Your order",
    cartEmpty: "Your cart is empty. Add items above, pay online and pick up your order at the village.",
    remove: "Remove",
    total: "Total to pay online",
    pickupNote: "Secure online payment when you confirm your order. Pickup at the Arona village with your ID, with nothing more to pay there.",
    formAria: "Shop order and payment form",
    legendPickup: "Pickup day",
    pickupHint: "Choose the day you will come to the Arona village to collect your order.",
    days: ["Friday 26 March", "Saturday 27 March", "Sunday 28 March"],
    consentAria: "I agree that the organisation may use my details to prepare my shop order",
    consentStrong: "I agree that the organisation may use my details",
    consentRest: " to prepare my shop order and contact me about pickup at the village. My details are not published or shared with third parties.",
    submit: "Pay and confirm order",
    privacy: "Your order is stored privately for the organisation. Your card details and Bizum number are never sent or stored.",
    errors: { cart: "Add at least one item to your order.", day: "Choose your pickup day." },
    success: {
      kicker: "Order confirmed and paid",
      greeting: "Order confirmed, {name}!",
      text: "You have paid {total} {method} securely online. See you at the Arona village on {day} with your ID to collect your order, with nothing more to pay there.",
      items: "Items", total: "Total", day: "Pickup", email: "Email",
      again: "Place another order",
    },
  },
  info: {
    navGear: "Mandatory gear",
    navAccess: "Getting here",
    navFaq: "FAQ",
    gearKicker: "Safety in the mountains",
    gearTitle: "Mandatory gear",
    gearLead: "Mandatory gear is not a formality: it keeps you safe if the weather turns or you lose the route. Pack it the night before and carry it for the whole race.",
    gearCards: [
      ["10 km · 21 km", "The essentials to get started", [
        "Race bib visible on your chest for the whole race",
        "Water supply (minimum 0.5 L)",
        "Charged mobile phone, with the organisation number saved",
        "Trail shoes and clothing suited to the weather",
      ]],
      ["50 km", "Pre-dawn start: add this", [
        "Everything from the 10 and 21 km",
        "Working headlamp (the start is at 06:00, still dark)",
        "Survival blanket",
        "Windproof jacket",
        "Food supply (bars, gels or real food)",
        "Water supply (minimum 1 L)",
      ]],
      ["100 km · Ultra 170 km", "The full list, no exceptions", [
        "Visible race bib and ID document",
        "Headlamp with spare batteries",
        "Survival blanket",
        "Waterproof jacket with hood",
        "Long trousers or leggings",
        "Gloves and hat",
        "Water supply (minimum 1 L) and food supply",
        "Charged mobile phone",
        "Whistle",
        "Elastic adhesive bandage",
        "Personal cup for the aid stations (no disposable cups)",
      ]],
    ],
    gearNoteStrong: "Gear check: ",
    gearNote: "the Ultra 170 km goes through the mandatory gear check on Friday 26, from 10:00 to 16:00, at the Arona village, before bib collection. Spot checks can happen on the course in every distance: missing mandatory gear can mean a penalty or disqualification.",
    accessKicker: "Getting to Arona",
    accessTitle: "Getting here",
    accessLead: "The village, the finish and bib collection are in Arona, around Los Cristianos, in the south of Tenerife. Here is how to get there without the hassle.",
    accessCards: [
      ["By car", "Take the TF-1 motorway towards Los Cristianos / Arona. Event parking will be signposted near the village from the entrance of the town. Allow extra time on Friday: it is bib collection day."],
      ["By bus (TITSA)", "From Tenerife South airport (TFS), direct buses run to Los Cristianos and Costa Adeje, a few minutes from the village. From Santa Cruz and La Laguna, the express buses to the south also stop in Los Cristianos."],
      ["Organisation shuttles", "On each race day, free shuttles leave the village for the starts, including the Ultra 170 km start in Anaga on Friday afternoon. Times are confirmed by email and at the village."],
      ["Where to stay", "The event partner hotel is in the south, next to the finish area, and there is accommodation for every budget in Los Cristianos, Playa de las Américas and Costa Adeje. Book early: the event falls over Easter week."],
    ],
    faqKicker: "Common questions",
    faqTitle: "Frequently asked questions",
    faqLead: "What every runner asks before the start. If your question is not here, write to us.",
    faqItems: [
      ["How do I pay for my entry?", "Online, by card, PayPal or Bizum, when you sign up on this page. Your place is only confirmed once the payment is complete: that way we only order T-shirts for registered runners who have paid, and nobody leaves uncovered costs behind if they end up not coming."],
      ["Where and when do I collect my bib?", "At the Arona village, on Friday 26 March from 10:00 to 20:00. Bring your ID: your entry is already paid online, so you simply receive your bib and your official shirt in your size, with nothing more to pay there."],
      ["Can someone else collect my bib?", "Yes. They need a signed authorisation from you, a copy of your ID and their own ID. They do not have to pay anything: your entry is already paid online."],
      ["Can I cancel or transfer my entry?", "Yes. Cancel before 19 February and we refund the full amount; between 20 February and 19 March, the refund is 50%. Until 19 March you can also transfer your entry to someone else free of charge; after that, for logistical reasons (T-shirts and bibs already ordered), cancelling and transferring are no longer possible."],
      ["Can I change distance?", "Yes, subject to places available, by emailing us before 19 March. If the new distance costs more, you pay the difference online; if it costs less, we refund the difference."],
      ["Do I need a medical certificate?", "It is mandatory for the 100 km and the Ultra 170 km (less than 12 months old): bring it when you collect your bib, without it we cannot hand it over. For the other distances it is strongly recommended."],
      ["What happens in bad weather?", "Safety comes first. Depending on conditions, the organisation may switch to alternative routes, delay a start, shorten a race or cancel it. Any change is announced by email, at the village and on the big screens."],
      ["Can my supporters help me at the aid stations?", "Only at the authorised assistance points and the life bases of the 100 km and the Ultra, which are explained at the briefing. Outside those points, outside help is not allowed. At the village and the finish, though, your supporters are more than welcome."],
      ["Are there showers and a bag drop at the village?", "Yes: the village has a bag drop for your backpack, changing rooms, showers and a first-aid post, plus food trucks and a rest area to recover after the finish."],
    ],
    contactTitle: "Another question?",
    contactText: "Write to us and the organisation team will get back to you as soon as possible.",
    contactBtn: "hola@teideultraweek.example",
  },
  footer: {
    dates: "26–28 March 2027 · Village and finish in Arona, Tenerife.",
    slogan: "Cross Tenerife on foot.",
    organizes: "Organised by",
    orgText: "Tenerife Trail Events S.L., with institutional support from the Cabildo de Tenerife and the municipalities the race passes through.",
    small: "Fictional school project on designing and organising an event (REK). The organising company and the event are a classroom proposal: this is not a real race and is not officially affiliated with UTMB.",
  },
};

const fr = {
  nav: { aria: "Principal", langAria: "Changer de langue", races: "Courses", routes: "Parcours GPX", program: "Programme", live: "Live", village: "Village", participate: "Participer", register: "S'inscrire" },
  hero: {
    alt: "Coureur de trail avançant sur une crête rocheuse au lever du soleil, au-dessus d'une mer de nuages",
    dates: "26–28 mars 2027 · Arona, Tenerife",
    slogan: "Traverse Tenerife à pied.",
    sub: "Trois jours de festival de trail, du volcan à l'océan : cinq courses pour tous les niveaux et un ultra de 170 km qui traverse presque toute l'île.",
    registerNow: "S'inscrire maintenant",
    choose: "Choisis ta distance",
    countAria: "Compte à rebours jusqu'au 26 mars 2027",
    days: "Jours", hours: "Heures", min: "Min", sec: "Sec",
  },
  statsAria: "Chiffres de l'événement",
  stats: [
    ["+2 000", "coureurs sur les 5 courses"],
    ["6 000", "visiteurs pendant le week-end"],
    ["5+1", "courses et mini course enfants"],
    ["170 km", "l'ultra qui traverse l'île"],
  ],
  island: {
    kicker: "L'île comme décor",
    title1: "Du volcan",
    title2: "à l'océan",
    p1a: "Tenerife réunit en quelques kilomètres un relief unique : ",
    p1s: "le Teide, les forêts de laurisylve d'Anaga, les barrancos, les pistes d'altitude et la côte atlantique",
    p1b: ". Un climat doux et une grande expérience du tourisme font le reste.",
    p2a: "La Teide Ultra Week naît pendant la Semaine sainte pour devenir ",
    p2s: "le rendez-vous annuel de référence du trail sur l'île",
    p2b: " : coureurs amateurs et élites, familles, touristes sportifs et public local partageant le même week-end.",
    tags: ["Coureurs de 25 à 50 ans", "Familles et enfants", "Tourisme sportif", "Public local et étudiants"],
    alt: "Le Teide au coucher du soleil sur le paysage volcanique de Las Cañadas, avec des sentiers dans la végétation d'altitude",
    caption: "Le Teide domine le parcours : l'île se traverse du nord au sud, d'Anaga à Arona.",
  },
  raceLabels: {
    "10": "10 km · Découverte",
    "21": "21 km · Moyenne montagne",
    "50": "50 km · Le grand saut",
    "100": "100 km · Cent kilomètres",
    "170": "Ultra 170 km · Anaga → Arona",
    mini: "Mini course enfants · 4 à 12 ans",
  },
  raceDetails: {
    "170": { title: "Ultra · 170 km", text: "Départ d'Anaga le vendredi à 18h00. Contrôle du matériel obligatoire le même jour, de 10h00 à 16h00, au village. Suivi GPS en direct et barrière horaire finale le dimanche à 12h00.", day: "Ven. 26" },
    "10": { title: "10 km · Découverte", text: "La distance pour débuter en trail et franchir la ligne d'arrivée du village dans l'ambiance du samedi. Remise des prix à 18h30.", day: "Sam. 27" },
    "21": { title: "21 km · Moyenne montagne", text: "Un semi-marathon de montagne pour les coureurs ayant déjà l'expérience des sentiers. Remise des prix à 18h30, avec le 10 et le 50 km.", day: "Sam. 27" },
    "50": { title: "50 km · Le grand saut", text: "Départ avant l'aube et une journée entière en montagne. Le premier grand défi d'ultra-distance, avec arrivée et fête au village.", day: "Sam. 27" },
    "100": { title: "100 km · Cent kilomètres", text: "Jour et nuit sur le parcours : les arrivées coïncident avec le concert et la grande fête nocturne du samedi. Podium le dimanche à 09h30.", day: "Sam. 27" },
  },
  races: {
    kicker: "Cinq distances, un week-end",
    title: "Choisis ta course",
    lead: "Chacun participe selon son niveau : de la première expérience en trail à l'ultra qui traverse l'île. Touche une distance pour voir sa fiche et t'y inscrire. L'inscription et le paiement se font en ligne : ta place est confirmée une fois le paiement terminé.",
    groupAria: "Distances",
    ultraBadge: "La grande traversée",
    ultraName: "Ultra · Anaga → Arona",
    ultraText: "L'épreuve reine : départ au crépuscule depuis Anaga, nuit en montagne, environ 15 points de contrôle et arrivée au village d'Arona. Les premiers franchissent la ligne après environ 19 heures.",
    ultraWhen: "Vendredi 26 · 18h00",
    ultraMax: "Temps maximum 42 h · contrôle du matériel obligatoire",
    ultraAlt: "Sentier en marches de pierre dans la laurisylve couverte de mousse du parc rural d'Anaga",
    cards: {
      "10": { name: "Découverte", text: "La porte d'entrée du trail : idéale pour débuter et vivre l'ambiance de l'arrivée.", when: "Samedi 27 · 09h00", max: "Temps maximum 2 h" },
      "21": { name: "Moyenne montagne", text: "Un semi-marathon de montagne pour les coureurs qui connaissent déjà les sentiers.", when: "Samedi 27 · 08h00", max: "Temps maximum 4 h" },
      "50": { name: "Le grand saut", text: "Départ avant l'aube et une journée entière en montagne : le premier grand défi.", when: "Samedi 27 · 06h00", max: "Temps maximum 12 h" },
      "100": { name: "Cent kilomètres", text: "Jour et nuit sur le parcours, avec des arrivées pendant la grande fête du samedi.", when: "Samedi 27 · 10h00", max: "Temps maximum 26 h" },
    },
    routeLabel: "Parcours",
    registerThis: "S'inscrire à cette course",
    downloadGpx: "Télécharger le GPX",
    gpxAria: "Télécharger le GPX de la course {name}",
    facts: { start: "Départ", time: "Heure", max: "Temps max.", gain: "Dénivelé est." },
    miniTitle: "Mini course enfants · 4 à 12 ans",
    miniText: "Samedi 27 à 11h30, au village d'Arona, 5 € pour les enfants de 4 à 12 ans, avec paiement en ligne à l'inscription. Parcours adaptés par âge : 4-6 ans, environ 400 m ; 7-9 ans, environ 800 m ; 10-12 ans, environ 1,2 km. Un parent peut courir à côté des plus petits, et tous les enfants reçoivent une médaille à l'arrivée.",
    miniBtn: "Inscrire à la mini",
    priceLabel: "Prix", free: "5 €", payShort: "Paiement en ligne à l'inscription",
  },
  routes: {
    kicker: "Pour ta montre GPS",
    title: "Parcours et GPX",
    lead: "Télécharge le tracé de ta course au format GPX et importe-le dans ta montre ou ton application (Garmin Connect, Coros, Suunto, Strava…) pour suivre le parcours le jour de l'épreuve.",
    distance: "Distance", gain: "Dénivelé", start: "Départ", finish: "Arrivée",
    download: "Télécharger le GPX · {km} km",
    note: "Parcours du projet, tracés sur des lieux réels de Tenerife et susceptibles d'ajustements avant l'événement. Distances et dénivelé estimés.",
  },
  program: {
    kicker: "26–28 mars 2027",
    title: "Le programme",
    lead: "Trois jours de courses, de conférences, de concerts et de remises de prix, avec le village d'Arona au cœur de l'événement.",
    daysAria: "Jours de l'événement",
    days: {
      vie: {
        label: "Vendredi 26", sub: "Le départ de l'ultra",
        rows: [
          { time: "10h00–20h00", title: "Ouverture du village", note: "Accréditation et retrait des dossards", pill: "Village" },
          { time: "10h00–16h00", title: "Contrôle du matériel obligatoire de l'ultra", pill: "Ultra" },
          { time: "10h30–12h00", title: "Conférences", note: "Trail, nutrition sportive et préparation du coureur", pill: "Village" },
          { time: "12h00–13h00", title: "Présentation des coureurs élites", pill: "Village" },
          { time: "15h00", title: "Cérémonie d'ouverture", pill: "Village" },
          { time: "16h30", title: "Briefing de sécurité pour les participants", pill: "Coureurs" },
          { time: "18h00", title: "Départ de l'Ultra 170 km depuis Anaga", note: "Temps maximum 42 h · premiers à l'arrivée après environ 19 h", pill: "Départ", hot: true },
          { time: "21h00–23h30", title: "Concert et suivi en direct sur écran géant", pill: "Village" },
        ],
      },
      sab: {
        label: "Samedi 27", sub: "Le grand jour",
        rows: [
          { time: "06h00", title: "Départ 50 km", note: "Temps maximum 12 h", pill: "Départ", hot: true },
          { time: "08h00", title: "Départ 21 km", note: "Temps maximum 4 h", pill: "Départ", hot: true },
          { time: "09h00", title: "Départ 10 km", note: "Temps maximum 2 h", pill: "Départ", hot: true },
          { time: "10h00", title: "Départ 100 km", note: "Temps maximum 26 h", pill: "Départ", hot: true },
          { time: "11h30", title: "Mini course enfants · 4 à 12 ans", note: "5 €, au village d'Arona · 4-6 ans : environ 400 m · 7-9 ans : environ 800 m · 10-12 ans : environ 1,2 km · médaille pour tous", pill: "Familles" },
          { time: "12h00–15h00", title: "Arrivée des premiers de l'Ultra", pill: "Arrivée" },
          { time: "15h00", title: "Remise des prix aux premiers de l'Ultra", pill: "Podium" },
          { time: "18h30", title: "Remise des prix du 10, 21 et 50 km", pill: "Podium" },
          { time: "20h30–24h00", title: "Arrivées du 100 km, concert et grande fête nocturne", pill: "Village" },
        ],
      },
      dom: {
        label: "Dimanche 28", sub: "Clôture",
        rows: [
          { time: "09h30", title: "Remise des prix aux premiers du 100 km", pill: "Podium" },
          { time: "12h00", title: "Fermeture de la barrière horaire finale", note: "Derniers coureurs de l'ultra et du 100 km à l'arrivée", pill: "Arrivée", hot: true },
          { time: "12h30–14h00", title: "Cérémonie de clôture et remise des prix finale", pill: "Village" },
        ],
      },
    },
  },
  live: {
    kicker: "Suivi en direct",
    title: "Live · En direct",
    lead: "Suis la course depuis le village ou depuis chez toi : carte des leaders, classement par distance et recherche par dossard. Ceci est un aperçu avec des données de démonstration.",
    demoBadge: "Données de démonstration",
    noteStrong: "Pendant l'événement, le suivi en direct sera actif ici.",
    note: "Les temps officiels viendront du prestataire de chronométrage Bulltiming et le suivi GPS sera disponible pour le 100 km et l'Ultra 170 km. Les noms et temps de cet aperçu sont fictifs, juste pour montrer comment ça fonctionnera.",
    mapTitle: "Carte des leaders",
    mapCaption: "Tenerife en vrai, en image satellite. Les points 1, 2 et 3 marquent les leaders de la distance choisie ; le point vert est le départ et le doré, l'arrivée à Los Cristianos. Parcours de démonstration.",
    standingsTitle: "Classement en direct",
    distAria: "Distance du classement",
    pos: "Pos.", runner: "Coureur/euse", lastCp: "Dernier point", time: "Temps", gap: "Écart",
    searchLabel: "Cherche ton coureur ou ta coureuse",
    searchPh: "Numéro de dossard ou nom (ex. : 1701 ou Mathys)",
    clear: "Effacer",
    noResults: "Aucun coureur de démonstration ne correspond à cette recherche. Essaie un dossard comme 1701 ou un nom comme Mathys.",
    viewBtn: "Voir dans le classement",
    splitsTitle: "Temps aux points de contrôle",
    running: "En course", finished: "Arrivé(e)", finish: "Arrivée",
    pageTitle: "Live · Suivi en direct · Teide Ultra Week",
    teaserTitle: "Suis la course en direct",
    teaserText: "Carte des leaders sur l'île réelle, classement par distance et recherche par dossard, sur sa propre page. Aperçu avec des données de démonstration : pendant l'événement, les temps officiels viendront de Bulltiming.",
    teaserBtn: "Ouvrir le Live",
  },
  village: {
    kicker: "Le cœur de l'événement",
    title: "Village à Arona",
    lead: "Un grand terrain municipal transformé pendant trois jours en maison du trail : arrivée, salon, scène et point de rendez-vous des coureurs, des familles et des visiteurs.",
    alt: "Los Cristianos, à Arona, depuis le port : plage, promenade du front de mer et montagne de Guaza en arrière-plan",
    caption: "Arona et Los Cristianos accueillent l'arrivée et le village de l'événement.",
    feat: [
      ["Salon du coureur", "Environ 40 stands d'exposants : matériel de sport, mobilité électrique et technologie."],
      ["Foodtrucks et restauration", "Espace repas et repos pour récupérer entre le départ et l'arrivée."],
      ["Écrans géants", "Retransmission en direct et suivi GPS des coureurs sur le parcours."],
      ["Scène et concerts", "Conférences, présentation des élites, speaker officiel et fête nocturne."],
      ["Dossards et kits", "Retrait des dossards et 2 000 kits de bienvenue avec le t-shirt de l'événement."],
      ["Services aux coureurs", "Consigne, vestiaires, douches, poste de secours et navettes."],
    ],
  },
  participate: {
    kicker: "Fais partie de l'aventure",
    title: "Comment veux-tu la vivre ?",
    lead: "En courant, en aidant de l'intérieur ou en encourageant à l'arrivée : il y a une place pour toi à la Teide Ultra Week.",
    groupAria: "Façons de participer",
    goForm: "Aller au formulaire d'inscription",
    paths: {
      corredor: {
        label: "Coureur / coureuse", num: "01",
        text: "Choisis entre 10, 21, 50, 100 ou l'ultra de 170 km et traverse Tenerife à pied.",
        title: "Inscriptions",
        steps: [
          ["Choisis ta distance", " : 10, 21, 50, 100 ou l'ultra de 170 km, selon ton niveau."],
          ["Inscris-toi et paie en ligne", " sur cette page, avec tes infos et ta taille de t-shirt : ta place est confirmée une fois le paiement terminé, et nous ne commandons ton t-shirt que si tu as payé."],
          ["Retire ton dossard", " le vendredi 26 au village d'Arona avec ta pièce d'identité, ton kit de bienvenue et ton t-shirt, sans rien payer de plus sur place. L'ultra passe en plus le contrôle du matériel obligatoire."],
          ["Franchis la ligne d'arrivée", " et récupère ta médaille de finisher ; ceux de l'ultra, aussi leur gilet."],
        ],
      },
      voluntario: {
        label: "Bénévole", num: "02",
        text: "Environ 400 bénévoles rendent l'événement possible : ravitaillements, balisage et accueil.",
        title: "Bénévolat",
        steps: [
          ["Inscris-toi dans le formulaire bénévoles", " de cette page : il est ouvert aux habitants, aux étudiants et aux clubs."],
          ["Choisis ton secteur", " : ravitaillements, balisage du parcours ou accueil au village."],
          ["Formation préalable", " avec les responsables de chaque secteur avant le week-end."],
          ["Vis l'événement de l'intérieur", " : environ 400 bénévoles soutiennent les cinq courses."],
        ],
      },
      publico: {
        label: "Public et familles", num: "03",
        text: "Concerts, salon, mini course enfants (5 €) pour les 4 à 12 ans et l'émotion de l'arrivée à Arona.",
        title: "Public et familles",
        steps: [
          ["Viens au village d'Arona", " : salon, foodtrucks, conférences et concerts pendant les trois jours."],
          ["Suis la course en direct", " sur les écrans géants, avec le suivi GPS des coureurs."],
          ["Amène les enfants", " de 4 à 12 ans à la mini course (5 €) du samedi à 11h30 au village d'Arona."],
          ["Encourage à l'arrivée", " : les arrivées de l'ultra et la grande fête nocturne du samedi sont le moment fort."],
        ],
      },
    },
  },
  shirts: {
    kicker: "Coureurs et bénévoles",
    title: "Le t-shirt officiel",
    lead: "Chaque coureur reçoit le t-shirt noir et orange avec le badge de sa distance sur la poitrine ; celui de l'Ultra 170 km est doré. Les bénévoles portent le modèle dégradé, reconnaissable de loin dans le village et aux ravitaillements. Indique ta taille dans le formulaire ci-dessous ; les bénévoles ont leur propre formulaire plus bas.",
    runnerTitle: "Coureur · 10 km",
    runnerText: "Le badge orange indique ta distance.",
    runnerAlt: "Coureur portant le t-shirt officiel noir et orange de la Teide Ultra Week, avec le badge 10 km sur la poitrine",
    ultraTitle: "Coureuse · Ultra 170 km",
    ultraText: "La course reine a droit à son badge doré.",
    ultraAlt: "Coureuse portant le t-shirt officiel noir et orange de la Teide Ultra Week, avec le badge doré Ultra 170 km sur la poitrine",
    volTitle: "Bénévoles",
    volText: "Un dégradé volcanique repérable au premier coup d'œil.",
    volAlt: "Bénévole portant le t-shirt dégradé bleu, orange et jaune de la Teide Ultra Week",
  },
  vol: {
    navLabel: "Bénévoles",
    shirtLink: "Je veux être bénévole",
    goForm: "Aller au formulaire bénévoles",
    kicker: "Bénévolat",
    title: "Deviens bénévole",
    lead: "Environ 400 bénévoles rendent la Teide Ultra Week possible : ils aident au village d'Arona et sur les parcours, aux ravitaillements, aux départs et à l'arrivée. Inscris-toi et vis l'événement de l'intérieur.",
    caption: "Le modèle dégradé de l'équipe de bénévoles, repérable au premier coup d'œil.",
    perks: [
      ["T-shirt officiel dégradé", "Le tien, à ta taille, pour qu'on te reconnaisse de loin dans le village et aux ravitaillements."],
      ["Repas et boissons", "Pendant tes créneaux de bénévolat, pour reprendre des forces."],
      ["Accréditation officielle", "Accès aux zones de travail de l'événement pendant tout le week-end."],
    ],
    formAria: "Formulaire d'inscription des bénévoles",
    legendVol: "Ton bénévolat",
    availability: "Disponibilités",
    availabilityHint: "Coche les jours où tu peux venir, ou tout le week-end.",
    days: ["Vendredi 26", "Samedi 27", "Dimanche 28", "Tout le week-end"],
    area: "Secteur préféré",
    areas: ["Village · départs et arrivée", "Ravitaillements", "Retrait des dossards", "Parcours et sécurité", "Là où il y a besoin"],
    languages: "Langues que tu parles",
    languagesPh: "Ex. : espagnol, anglais, français",
    experience: "Expérience préalable (optionnel)",
    experiencePh: "Dis-nous si tu as déjà été bénévole sur d'autres événements…",
    consentAria: "J'accepte que l'organisation utilise mes données pour gérer mon inscription comme bénévole",
    consentStrong: "J'accepte que l'organisation utilise mes données",
    consentRest: " pour gérer mon inscription comme bénévole à la Teide Ultra Week : préparer mon t-shirt à ma taille, organiser mes créneaux et me contacter au sujet du bénévolat. Mes données ne sont ni publiées ni cédées à des tiers.",
    submit: "M'inscrire comme bénévole",
    privacy: "Tes données sont conservées de façon privée pour l'organisation de l'événement. La liste des bénévoles n'est pas publique.",
    errors: {
      availability: "Coche au moins un jour de disponibilité.",
      languages: "Écris les langues que tu parles.",
    },
    success: {
      kicker: "Inscription bénévole confirmée",
      greeting: "Bienvenue dans l'équipe, {name} !",
      textA: "Ton inscription comme bénévole est bien enregistrée. Retire ton accréditation et ton t-shirt dégradé taille ",
      textB: " au village d'Arona le vendredi 26 mars.",
      name: "Nom", availability: "Disponibilités", area: "Secteur préféré", size: "Taille de t-shirt", email: "Email",
      again: "Inscrire une autre personne",
    },
  },
  pay: {
    legend: "Paiement en ligne sécurisé",
    secure: "Paiement en ligne sécurisé",
    methods: "Carte · PayPal · Bizum",
    choose: "Choisis ton moyen de paiement",
    methodCard: "Carte bancaire",
    methodPaypalSub: "Paie avec ton compte PayPal",
    methodBizumSub: "Depuis l'application de ta banque",
    paypalText: "À la confirmation, tu seras redirigé vers PayPal pour payer {amount} en toute sécurité avec ton compte PayPal. Une fois le paiement terminé, tu reviendras ici et ta place ou ta commande sera confirmée.",
    paypalBtn: "Payer {amount} avec PayPal",
    bizumLabel: "Numéro de mobile pour Bizum",
    bizumHint: "Mobile espagnol de 9 chiffres commençant par 6 ou 7, associé à Bizum dans ta banque.",
    bizumText: "Nous enverrons une demande de paiement Bizum de {amount} à ce numéro. Ouvre-la dans l'application de ta banque et accepte-la pour terminer le paiement et confirmer.",
    bizumBtn: "Payer {amount} avec Bizum",
    processingPaypal: "Redirection vers PayPal…",
    processingBizum: "Envoi de la demande Bizum…",
    paidPhrase: {tarjeta: "par carte bancaire", paypal: "avec PayPal", bizum: "avec Bizum"},
    note: "Ta place n'est confirmée qu'une fois le paiement terminé. Ainsi, nous commandons les t-shirts uniquement pour les inscrits qui ont payé.",
    cardNumber: "Numéro de carte", cardNumberPh: "1234 5678 9012 3456",
    expiry: "Expiration (MM/AA)", expiryPh: "MM/AA",
    cvc: "CVC", cvcPh: "123",
    holder: "Titulaire de la carte", holderPh: "Nom figurant sur la carte",
    processing: "Paiement sécurisé en cours…",
    payReg: "Payer {amount} et confirmer l'inscription",
    payShop: "Payer {amount} et confirmer la commande",
    demo: "Paiement de démonstration du projet scolaire : aucun débit réel n'est effectué, il n'y a ni vraie redirection vers PayPal ni vraie demande Bizum, et les données de ta carte et ton numéro Bizum ne sont ni envoyés ni conservés.",
    errors: {
      number: "Écris un numéro de carte valide (15 ou 16 chiffres).",
      expiry: "Écris une date d'expiration valide et future (MM/AA).",
      cvc: "Écris le code CVC de 3 ou 4 chiffres.",
      holder: "Écris le nom du titulaire de la carte.",
      bizum: "Écris un numéro de mobile espagnol valide pour Bizum (9 chiffres, commence par 6 ou 7).",
    },
  },
  form: {
    kicker: "Inscriptions ouvertes",
    title: "Inscris-toi et réserve ton t-shirt",
    lead: "Remplis tes infos, choisis ta course, dis-nous ta taille et paie en ligne en toute sécurité. Ta place n'est confirmée qu'une fois le paiement terminé : ainsi, nous commandons les t-shirts uniquement pour les inscrits qui ont payé. Ton dossard et ton t-shirt officiel t'attendent au village d'Arona.",
    shirtCaption: "Ton t-shirt officiel, avec le badge de ta distance sur la poitrine.",
    formAria: "Formulaire d'inscription",
    legendData: "Tes infos",
    fullName: "Nom et prénom", fullNamePh: "Ex. : Ana Pérez García",
    email: "Email", emailPh: "ton@email.com",
    phone: "Téléphone", phonePh: "600 000 000",
    countryCode: "Indicatif du pays",
    phoneHint: "Choisis l’indicatif de ton pays et écris ton numéro sans l’indicatif.",
    frequentCountries: "Fréquents",
    allCountries: "Tous les pays",
    birth: "Date de naissance",
    legendRace: "Ta course et ton t-shirt",
    raceLabel: "Course choisie",
    priceTitle: "Total à payer en ligne maintenant",
    payNote: "Paiement en ligne sécurisé à l'inscription, par carte, PayPal ou Bizum. Ta place est confirmée une fois le paiement terminé ; au retrait de ton dossard au village d'Arona, il te faut seulement ta pièce d'identité.",
    payNoteFree: "La mini course enfants (4 à 12 ans) coûte 5 €, avec paiement en ligne sécurisé à l'inscription. T-shirt et médaille inclus.",
    includedTitle: "Inclus dans ton inscription",
    included: ["T-shirt officiel avec le badge de ta distance", "Dossard", "Ravitaillements", "Médaille finisher"],
    includedLong: "Pour le 100 km et l'Ultra 170 km, en plus : bases vie et suivi GPS.",
    sizeLabel: "Taille de t-shirt",
    sizeAria: "Taille {size}",
    legendEmergency: "Contact d'urgence",
    emName: "Nom du contact", emNamePh: "Personne à prévenir en cas d'urgence",
    emPhone: "Téléphone du contact",
    consentAria: "J'accepte que l'organisation utilise mes données pour gérer mon inscription",
    consentStrong: "J'accepte que l'organisation utilise mes données",
    consentRest: " pour gérer mon inscription à la Teide Ultra Week : préparer mon dossard et mon t-shirt à ma taille, me contacter au sujet de la course et prévenir mon contact d'urgence si nécessaire. Mes données ne sont ni publiées ni cédées à des tiers.",
    submit: "Payer et confirmer l'inscription",
    registering: "Inscription en cours…",
    privacy: "Tes données sont conservées de façon privée pour l'organisation de l'événement. La liste des inscrits n'est pas publique. Les données de ta carte et ton numéro Bizum ne sont ni envoyés ni conservés.",
    duplicate: "Il existe déjà une inscription avec cet email pour cette course. S'il s'agit d'une autre personne ou si tu veux t'inscrire à nouveau, confirme ci-dessous.",
    duplicateBtn: "Oui, inscrire à nouveau",
    failure: "Quelque chose a échoué. Vérifie ta connexion et réessaie.",
  },
  errors: {
    fullName: "Écris ton nom et ton prénom.",
    email: "Écris un email valide.",
    phone: "Écris un numéro de téléphone valide.",
    birth: "Écris ta date de naissance.",
    birthPast: "La date de naissance doit être antérieure à aujourd'hui.",
    size: "Choisis ta taille de t-shirt.",
    emName: "Écris le nom de ton contact d'urgence.",
    emPhone: "Écris le téléphone de ton contact d'urgence.",
    consent: "Tu dois accepter l'utilisation de tes données pour t'inscrire.",
    form: "L'inscription n'a pas pu être enregistrée. Vérifie tes infos et réessaie.",
  },
  success: {
    kicker: "Inscription confirmée et payée",
    greeting: "À très vite à Arona, {name} !",
    textA: "Ton inscription est confirmée et payée, et ta place est réservée. Retire ton dossard et ton t-shirt taille ",
    textB: " au village le vendredi 26 mars, avec ta pièce d'identité et sans rien payer de plus sur place.",
    num: "Nº d'inscription", name: "Nom", race: "Course", size: "Taille de t-shirt", email: "Email",
    payment: "Payé en ligne",
    paymentText: "Tu as payé {amount} {method} en ligne en toute sécurité. Ta place est confirmée.",
    paymentFree: "Tu as payé 5 € {method} en ligne en toute sécurité. La place à la mini course enfants (4 à 12 ans) est confirmée.",
    again: "Inscrire une autre personne",
  },
  org: {
    kicker: "Organisation",
    title: "Inscrits et tailles",
    lead: "Zone privée de l'organisation : on y consulte les inscriptions reçues et le nombre de t-shirts de chaque taille à préparer par course. Visible uniquement par l'organisation.",
    show: "Voir les inscrits et les tailles",
    hide: "Masquer les inscrits",
    loading: "Chargement des inscriptions…",
    denied: "Seule l'organisation peut voir la liste des inscrits. Si tu fais partie de l'organisation, ouvre cette page depuis ton compte.",
    total0: "Aucune inscription pour le moment.",
    totalOne: "1 inscription au total.",
    totalMany: "{n} inscriptions au total.",
    summaryAria: "Résumé des tailles par course",
    registeredOne: "1 inscrit",
    registeredMany: "{n} inscrits",
    shirt: "T-shirt {size}",
    born: "Né(e) le {date}",
    emergency: "Urgence : {name} · {phone}",
    delete: "Supprimer",
    deleteAria: "Supprimer l'inscription de {name}",
  },
  shop: {
    navLabel: "Shop",
    pageTitle: "Shop supporters · Teide Ultra Week",
    back: "← Retour au site",
    kicker: "Shop supporters",
    title: "Porte les couleurs du Teide",
    lead: "Sweat, t-shirt et accessoires pour encourager depuis le village, même sans courir. Commande et paie en ligne ici, puis récupère ta commande au village d'Arona pendant l'événement : pas d'envoi postal. Et si tu veux économiser, jette un œil aux packs avec réduction.",
    badges: ["Retrait au village d'Arona", "Paiement en ligne sécurisé", "Pas d'envoi postal", "Packs avec réduction"],
    teaserTitle: "Le shop des supporters",
    teaserText: "Sweat à capuche, t-shirt sable, casquette, buff et sac pour le public : commande et paie en ligne, puis récupère ta commande au village les jours de l'événement. Il y a aussi des packs avec réduction.",
    teaserBtn: "Voir le shop",
    products: [
      ["Sweat à capuche supporter", "Gris foncé avec le Teide en orange et cordons rouges. Pour les nuits d'arrivée à Arona.", "Personne portant le sweat supporter gris foncé de la Teide Ultra Week"],
      ["T-shirt supporter sable", "Couleur sable avec le Teide au coucher du soleil. Le t-shirt du public, différent de celui des coureurs.", "Personne portant le t-shirt supporter sable de la Teide Ultra Week"],
      ["Casquette trail", "Noire et orange, légère et respirante, avec le logo du Teide.", "Casquette trail noire et orange de la Teide Ultra Week"],
      ["Buff orange", "Avec les courbes de niveau du Teide, pour le cou, la tête ou le poignet.", "Buff orange avec les courbes de niveau du Teide"],
      ["Sac à cordons", "Pour ranger tes affaires et repartir avec un souvenir du week-end.", "Sac à cordons noir avec le Teide en orange"],
      ["Gourde souple 500 ml", "Noire et orange avec le Teide et ses courbes de niveau. Elle se plie une fois vide.", "Gourde souple noire et orange de 500 ml de la Teide Ultra Week"],
      ["Chaussettes trail", "Noires et orange, avec renfort au talon et à la pointe pour les sentiers du Teide.", "Chaussettes trail noires et orange de la Teide Ultra Week"],
      ["Tasse émaillée", "Blanche avec le Teide en orange, pour le café d'avant le départ.", "Tasse émaillée blanche avec le Teide en orange"],
      ["Poster officiel", "L'affiche officielle de l'événement, avec le Teide et les parcours. À encadrer à la maison.", "Poster officiel de la Teide Ultra Week"],
      ["Ceinture porte-dossard", "Noire et orange, réglable, avec poche zippée pour clés ou gels. Ton dossard sans épingles.", "Ceinture porte-dossard noire et orange de la Teide Ultra Week"],
      ["Serviette microfibre", "Noire avec le Teide et ses courbes de niveau en orange. Légère, compacte et à séchage rapide.", "Serviette microfibre noire avec le Teide en orange"],
      ["Magnet souvenir", "Le Teide au coucher du soleil pour ton frigo. Le petit souvenir du week-end.", "Magnets souvenir ronds avec le Teide au coucher du soleil"],
    ],
    packsTitle: "Packs avec réduction",
    packsLead: "Achète chaque produit à l'unité, ou économise avec un pack : le prix barré est le total des produits achetés séparément.",
    packs: [
      ["Pack Trail", "Pour courir et pour le village : l'essentiel du trail en un seul pack."],
      ["Pack Supporter", "Le look supporter complet pour les nuits d'arrivée à Arona."],
      ["Pack Village", "Pour encourager tout le week-end sans rien manquer."],
      ["Pack Village Premium", "Le pack le plus complet : sweat, t-shirt et gourde pour tout le week-end."],
    ],
    save: "Tu économises {n} €",
    size: "Taille",
    oneSize: "Taille unique",
    qty: "Quantité",
    add: "Ajouter",
    added: "Ajouté ✓",
    chooseSize: "Choisis d'abord une taille.",
    sizeLine: "Taille {size}",
    sizeGuide: {
      link: "Guide des tailles", title: "Guide des tailles",
      intro: "T-shirts et sweat unisexes à coupe sportive. Mesures en centimètres et pouces.",
      cols: ["Taille", "EU", "US", "UK", "JP", "Poitrine", "Longueur"],
      fit: "La coupe est sportive et ajustée : entre deux tailles, prends la plus grande.",
      measure: "Comment mesurer ton tour de poitrine : passe un mètre ruban autour de la partie la plus large de ta poitrine, sous les aisselles, sans serrer, en respirant normalement.",
      socksTitle: "Chaussettes trail", socksCols: ["Taille", "Pointure (EU)"], close: "Fermer",
    },
    orderTitle: "Ta commande",
    cartEmpty: "Ton panier est vide. Ajoute des articles ci-dessus, paie en ligne et récupère ta commande au village.",
    remove: "Retirer",
    total: "Total à payer en ligne",
    pickupNote: "Paiement en ligne sécurisé à la confirmation de la commande. Retrait au village d'Arona avec ta pièce d'identité, sans rien payer de plus sur place.",
    formAria: "Formulaire de commande et de paiement du shop",
    legendPickup: "Jour de récupération",
    pickupHint: "Choisis le jour où tu passeras au village d'Arona récupérer ta commande.",
    days: ["Vendredi 26 mars", "Samedi 27 mars", "Dimanche 28 mars"],
    consentAria: "J'accepte que l'organisation utilise mes données pour préparer ma commande du shop",
    consentStrong: "J'accepte que l'organisation utilise mes données",
    consentRest: " pour préparer ma commande du shop et me contacter au sujet de la récupération au village. Mes données ne sont ni publiées ni cédées à des tiers.",
    submit: "Payer et confirmer la commande",
    privacy: "Ta commande est conservée de façon privée pour l'organisation. Les données de ta carte et ton numéro Bizum ne sont ni envoyés ni conservés.",
    errors: { cart: "Ajoute au moins un article à ta commande.", day: "Choisis le jour de récupération." },
    success: {
      kicker: "Commande confirmée et payée",
      greeting: "Commande confirmée, {name} !",
      text: "Tu as payé {total} {method} en ligne en toute sécurité. On t'attend au village d'Arona le {day} avec ta pièce d'identité pour récupérer ta commande, sans rien payer de plus sur place.",
      items: "Articles", total: "Total", day: "Récupération", email: "Email",
      again: "Passer une autre commande",
    },
  },
  info: {
    navGear: "Matériel obligatoire",
    navAccess: "Comment venir",
    navFaq: "FAQ",
    gearKicker: "Sécurité en montagne",
    gearTitle: "Matériel obligatoire",
    gearLead: "Le matériel obligatoire n'est pas une formalité : c'est ta sécurité si le temps tourne ou si tu perds le parcours. Prépare-le la veille et garde-le pendant toute la course.",
    gearCards: [
      ["10 km · 21 km", "L'essentiel pour débuter", [
        "Dossard visible sur la poitrine pendant toute la course",
        "Réserve d'eau (minimum 0,5 L)",
        "Téléphone chargé, avec le numéro de l'organisation enregistré",
        "Chaussures de trail et tenue adaptée à la météo",
      ]],
      ["50 km", "Départ avant l'aube : ajoute ceci", [
        "Tout le matériel du 10 et du 21 km",
        "Frontale en état de marche (départ à 06h00, encore de nuit)",
        "Couverture de survie",
        "Veste coupe-vent",
        "Réserve alimentaire (barres, gels ou nourriture)",
        "Réserve d'eau (minimum 1 L)",
      ]],
      ["100 km · Ultra 170 km", "La liste complète, sans exception", [
        "Dossard visible et pièce d'identité",
        "Frontale avec piles de rechange",
        "Couverture de survie",
        "Veste imperméable à capuche",
        "Pantalon ou collant long",
        "Gants et bonnet",
        "Réserve d'eau (minimum 1 L) et réserve alimentaire",
        "Téléphone chargé",
        "Sifflet",
        "Bande élastique adhésive",
        "Gobelet personnel pour les ravitaillements (pas de gobelets jetables)",
      ]],
    ],
    gearNoteStrong: "Contrôle du matériel : ",
    gearNote: "l'Ultra 170 km passe le contrôle obligatoire le vendredi 26, de 10h00 à 16h00, au village d'Arona, avant le retrait du dossard. Des contrôles surprise sont possibles sur le parcours, toutes distances confondues : un matériel obligatoire manquant peut entraîner une pénalité ou une disqualification.",
    accessKicker: "Arriver à Arona",
    accessTitle: "Comment venir",
    accessLead: "Le village, l'arrivée et le retrait des dossards sont à Arona, du côté de Los Cristianos, au sud de Tenerife. Voici comment y arriver sans te compliquer la vie.",
    accessCards: [
      ["En voiture", "Par l'autoroute TF-1, direction Los Cristianos / Arona. Un parking de l'événement sera fléché près du village dès l'entrée de la commune. Prévois de la marge le vendredi : c'est le jour du retrait des dossards."],
      ["En bus (TITSA)", "Depuis l'aéroport Tenerife Sud (TFS), des bus directs desservent Los Cristianos et Costa Adeje, à quelques minutes du village. Depuis Santa Cruz et La Laguna, les bus express vers le sud s'arrêtent aussi à Los Cristianos."],
      ["Navettes de l'organisation", "Le jour de chaque course, des navettes gratuites partent du village vers les départs, y compris celui de l'Ultra 170 km à Anaga le vendredi après-midi. Les horaires sont confirmés par email et au village."],
      ["Où dormir", "L'hôtel partenaire de l'événement est dans le sud, à côté de la zone d'arrivée, et il y a des hébergements pour tous les budgets à Los Cristianos, Playa de las Américas et Costa Adeje. Réserve tôt : l'événement tombe pendant la Semaine sainte."],
    ],
    faqKicker: "Avant le départ",
    faqTitle: "Questions fréquentes",
    faqLead: "Ce que chaque coureur demande avant le départ. Si ta question n'y est pas, écris-nous.",
    faqItems: [
      ["Comment payer mon inscription ?", "En ligne, par carte, PayPal ou Bizum, au moment de t'inscrire sur cette page. Ta place n'est confirmée qu'une fois le paiement terminé : ainsi, nous commandons les t-shirts uniquement pour les inscrits qui ont payé, et personne ne laisse de frais non remboursés s'il ne vient finalement pas."],
      ["Où et quand récupérer mon dossard ?", "Au village d'Arona, le vendredi 26 mars de 10h00 à 20h00. Apporte ta pièce d'identité : ton inscription est déjà payée en ligne, tu reçois donc simplement ton dossard et ton t-shirt officiel à ta taille, sans rien payer de plus sur place."],
      ["Quelqu'un d'autre peut-il récupérer mon dossard ?", "Oui. Il lui faut une autorisation signée de ta part, une copie de ta pièce d'identité et sa propre pièce d'identité. Il n'a rien à payer : l'inscription est déjà payée en ligne."],
      ["Puis-je annuler ou transférer mon inscription ?", "Oui. Si tu annules avant le 19 février, nous te remboursons le montant complet ; entre le 20 février et le 19 mars, le remboursement est de 50 %. Jusqu'au 19 mars, tu peux aussi transférer ton inscription à une autre personne gratuitement ; après, pour des raisons de logistique (t-shirts et dossards déjà commandés), l'annulation et le transfert ne sont plus possibles."],
      ["Puis-je changer de distance ?", "Oui, selon les places disponibles, en nous écrivant avant le 19 mars. Si la nouvelle distance coûte plus cher, tu paies la différence en ligne ; si elle coûte moins cher, nous te remboursons la différence."],
      ["Faut-il un certificat médical ?", "Il est obligatoire pour le 100 km et l'Ultra 170 km (de moins de 12 mois) : apporte-le au retrait de ton dossard, sans lui nous ne pourrons pas te le remettre. Pour les autres distances, il est vivement recommandé."],
      ["Que se passe-t-il en cas de mauvais temps ?", "La sécurité d'abord. Selon les conditions, l'organisation peut basculer sur des parcours de repli, retarder un départ, raccourcir une course ou l'annuler. Tout changement est annoncé par email, au village et sur les écrans géants."],
      ["Mes accompagnants peuvent-ils m'aider aux ravitaillements ?", "Uniquement aux points d'assistance autorisés et aux bases de vie du 100 km et de l'Ultra, présentés lors du briefing. En dehors de ces points, l'aide extérieure n'est pas autorisée. Au village et à l'arrivée, en revanche, tes accompagnants sont plus que bienvenus."],
      ["Y a-t-il des douches et une consigne au village ?", "Oui : le village dispose d'une consigne pour ton sac, de vestiaires, de douches et d'un poste de secours, en plus des foodtrucks et d'une zone de repos pour récupérer après l'arrivée."],
    ],
    contactTitle: "Une autre question ?",
    contactText: "Écris-nous, l'équipe de l'organisation te répondra dès que possible.",
    contactBtn: "hola@teideultraweek.example",
  },
  footer: {
    dates: "26–28 mars 2027 · Village et arrivée à Arona, Tenerife.",
    slogan: "Traverse Tenerife à pied.",
    organizes: "Organisé par",
    orgText: "Tenerife Trail Events S.L., avec le soutien institutionnel du Cabildo de Tenerife et des communes traversées par l'épreuve.",
    small: "Projet scolaire fictif de conception et d'organisation d'un événement (REK). L'entreprise organisatrice et l'événement sont une proposition de classe : ce n'est pas une épreuve réelle et elle n'est pas affiliée officiellement à l'UTMB.",
  },
};

const de = {
  nav: { aria: "Hauptnavigation", langAria: "Sprache ändern", races: "Rennen", routes: "GPX-Strecken", program: "Programm", live: "Live", village: "Village", participate: "Mitmachen", register: "Anmelden" },
  hero: {
    alt: "Trailrunner auf einem felsigen Grat bei Sonnenaufgang, über einem Wolkenmeer",
    dates: "26.–28. März 2027 · Arona, Teneriffa",
    slogan: "Durchquere Teneriffa zu Fuß.",
    sub: "Drei Tage Trailrunning-Festival, vom Vulkan bis zum Ozean: fünf Rennen für jedes Niveau und ein 170-km-Ultra, der fast die ganze Insel durchquert.",
    registerNow: "Jetzt anmelden",
    choose: "Wähle deine Distanz",
    countAria: "Countdown bis zum 26. März 2027",
    days: "Tage", hours: "Std.", min: "Min.", sec: "Sek.",
  },
  statsAria: "Zahlen zur Veranstaltung",
  stats: [
    ["+2.000", "Läuferinnen und Läufer bei den 5 Rennen"],
    ["6.000", "Besucher am Wochenende"],
    ["5+1", "Rennen plus Mini-Rennen für Kinder"],
    ["170 km", "der Ultra, der die Insel durchquert"],
  ],
  island: {
    kicker: "Die Insel als Bühne",
    title1: "Vom Vulkan",
    title2: "bis zum Ozean",
    p1a: "Teneriffa vereint auf wenigen Kilometern eine einzigartige Landschaft: ",
    p1s: "den Teide, die Lorbeerwälder von Anaga, Schluchten, Höhenwege und die Atlantikküste",
    p1b: ". Mildes Klima und große Tourismuserfahrung erledigen den Rest.",
    p2a: "Die Teide Ultra Week entsteht zu Ostern und soll ",
    p2s: "das wichtigste jährliche Trail-Event der Insel",
    p2b: " werden: Amateur- und Eliteläufer, Familien, Sporttouristen und einheimisches Publikum an einem gemeinsamen Wochenende.",
    tags: ["Läufer von 25 bis 50 Jahren", "Familien und Kinder", "Sporttourismus", "Einheimisches Publikum und Studierende"],
    alt: "Der Teide bei Sonnenuntergang über der Vulkanlandschaft von Las Cañadas, mit Wegen durch die Höhenvegetation",
    caption: "Der Teide überragt die Strecke: Die Insel wird von Norden nach Süden durchquert, von Anaga nach Arona.",
  },
  raceLabels: {
    "10": "10 km · Entdeckung",
    "21": "21 km · Mittelgebirge",
    "50": "50 km · Der große Sprung",
    "100": "100 km · Hundert Kilometer",
    "170": "Ultra 170 km · Anaga → Arona",
    mini: "Mini-Rennen für Kinder · 4 bis 12 Jahre",
  },
  raceDetails: {
    "170": { title: "Ultra · 170 km", text: "Start in Anaga am Freitag um 18:00 Uhr. Obligatorische Materialkontrolle am selben Tag von 10:00 bis 16:00 Uhr im Village. Live-GPS-Tracking und letzte Zeitbarriere am Sonntag um 12:00 Uhr.", day: "Fr. 26." },
    "10": { title: "10 km · Entdeckung", text: "Die Distanz für den Trail-Einstieg und den Zieleinlauf im Village mit der ganzen Samstagsstimmung. Siegerehrung um 18:30 Uhr.", day: "Sa. 27." },
    "21": { title: "21 km · Mittelgebirge", text: "Ein Berg-Halbmarathon für Läufer mit Trail-Erfahrung. Siegerehrung um 18:30 Uhr, gemeinsam mit den 10 und 50 km.", day: "Sa. 27." },
    "50": { title: "50 km · Der große Sprung", text: "Start vor Sonnenaufgang und ein ganzer Tag in den Bergen. Die erste große Ultradistanz-Herausforderung, mit Ziel und Party im Village.", day: "Sa. 27." },
    "100": { title: "100 km · Hundert Kilometer", text: "Tag und Nacht auf der Strecke: Die Zieleinläufe fallen mit dem Konzert und der großen Samstagnacht-Party zusammen. Podium am Sonntag um 09:30 Uhr.", day: "Sa. 27." },
  },
  races: {
    kicker: "Fünf Distanzen, ein Wochenende",
    title: "Wähle dein Rennen",
    lead: "Jede und jeder macht auf dem eigenen Niveau mit: von der ersten Trail-Erfahrung bis zum Ultra, der die Insel durchquert. Tippe auf eine Distanz, um die Details zu sehen und dich anzumelden. Anmeldung und Zahlung erfolgen online: Dein Platz ist bestätigt, sobald die Zahlung abgeschlossen ist.",
    groupAria: "Distanzen",
    ultraBadge: "Die große Durchquerung",
    ultraName: "Ultra · Anaga → Arona",
    ultraText: "Das Königsrennen: Start in der Abenddämmerung in Anaga, eine Nacht in den Bergen, rund 15 Kontrollpunkte und Ziel im Village von Arona. Die Schnellsten sind nach etwa 19 Stunden im Ziel.",
    ultraWhen: "Freitag, 26. · 18:00 Uhr",
    ultraMax: "Zeitlimit 42 Std. · obligatorische Materialkontrolle",
    ultraAlt: "Steinstufenweg durch den moosbedeckten Lorbeerwald im Landschaftspark Anaga",
    cards: {
      "10": { name: "Entdeckung", text: "Der Einstieg ins Trailrunning: ideal für den ersten Start und die Zielstimmung.", when: "Samstag, 27. · 09:00 Uhr", max: "Zeitlimit 2 Std." },
      "21": { name: "Mittelgebirge", text: "Ein Berg-Halbmarathon für Läufer, die die Trails bereits kennen.", when: "Samstag, 27. · 08:00 Uhr", max: "Zeitlimit 4 Std." },
      "50": { name: "Der große Sprung", text: "Start vor Sonnenaufgang und ein ganzer Tag in den Bergen: die erste große Herausforderung.", when: "Samstag, 27. · 06:00 Uhr", max: "Zeitlimit 12 Std." },
      "100": { name: "Hundert Kilometer", text: "Tag und Nacht auf der Strecke, mit Zieleinläufen während der großen Samstags-Party.", when: "Samstag, 27. · 10:00 Uhr", max: "Zeitlimit 26 Std." },
    },
    routeLabel: "Strecke",
    registerThis: "Für dieses Rennen anmelden",
    downloadGpx: "GPX herunterladen",
    gpxAria: "GPX für das Rennen {name} herunterladen",
    facts: { start: "Start", time: "Uhrzeit", max: "Zeitlimit", gain: "Höhenmeter (ca.)" },
    miniTitle: "Mini-Rennen für Kinder · 4 bis 12 Jahre",
    miniText: "Samstag, 27., um 11:30 Uhr im Village von Arona, 5 € für Kinder von 4 bis 12 Jahren, online bei der Anmeldung zu zahlen. Strecken nach Alter: 4-6 Jahre, ca. 400 m; 7-9 Jahre, ca. 800 m; 10-12 Jahre, ca. 1,2 km. Ein Elternteil kann neben den Kleinsten mitlaufen, und alle Kinder erhalten im Ziel eine Medaille.",
    miniBtn: "Für das Mini-Rennen anmelden",
    priceLabel: "Preis", free: "5 €", payShort: "Online-Zahlung bei der Anmeldung",
  },
  routes: {
    kicker: "Für deine GPS-Uhr",
    title: "Strecken und GPX",
    lead: "Lade die Strecke deines Rennens im GPX-Format herunter und importiere sie in deine Uhr oder App (Garmin Connect, Coros, Suunto, Strava…), um am Renntag der Route zu folgen.",
    distance: "Distanz", gain: "Höhenmeter", start: "Start", finish: "Ziel",
    download: "GPX herunterladen · {km} km",
    note: "Projektstrecken, über reale Orte auf Teneriffa gezeichnet und vor der Veranstaltung noch anpassbar. Distanzen und Höhenmeter sind Schätzwerte.",
  },
  program: {
    kicker: "26.–28. März 2027",
    title: "Das Programm",
    lead: "Drei Tage Rennen, Vorträge, Konzerte und Siegerehrungen, mit dem Village von Arona als Herz der Veranstaltung.",
    daysAria: "Veranstaltungstage",
    days: {
      vie: {
        label: "Freitag, 26.", sub: "Der Ultra-Start",
        rows: [
          { time: "10:00–20:00", title: "Öffnung des Village", note: "Akkreditierung und Startnummernausgabe", pill: "Village" },
          { time: "10:00–16:00", title: "Obligatorische Materialkontrolle für den Ultra", pill: "Ultra" },
          { time: "10:30–12:00", title: "Vorträge", note: "Trailrunning, Sporternährung und Vorbereitung der Läufer", pill: "Village" },
          { time: "12:00–13:00", title: "Vorstellung der Eliteläufer", pill: "Village" },
          { time: "15:00", title: "Eröffnungsfeier", pill: "Village" },
          { time: "16:30", title: "Sicherheitsbriefing für die Teilnehmer", pill: "Läufer" },
          { time: "18:00", title: "Start des Ultra 170 km in Anaga", note: "Zeitlimit 42 Std. · Schnellste nach ca. 19 Std. im Ziel", pill: "Start", hot: true },
          { time: "21:00–23:30", title: "Konzert und Live-Tracking auf der Großleinwand", pill: "Village" },
        ],
      },
      sab: {
        label: "Samstag, 27.", sub: "Der große Tag",
        rows: [
          { time: "06:00", title: "Start 50 km", note: "Zeitlimit 12 Std.", pill: "Start", hot: true },
          { time: "08:00", title: "Start 21 km", note: "Zeitlimit 4 Std.", pill: "Start", hot: true },
          { time: "09:00", title: "Start 10 km", note: "Zeitlimit 2 Std.", pill: "Start", hot: true },
          { time: "10:00", title: "Start 100 km", note: "Zeitlimit 26 Std.", pill: "Start", hot: true },
          { time: "11:30", title: "Mini-Rennen für Kinder · 4 bis 12 Jahre", note: "5 €, im Village von Arona · 4-6 Jahre: ca. 400 m · 7-9 Jahre: ca. 800 m · 10-12 Jahre: ca. 1,2 km · Medaille für alle", pill: "Familien" },
          { time: "12:00–15:00", title: "Ankunft der ersten Ultra-Läufer", pill: "Ziel" },
          { time: "15:00", title: "Siegerehrung der ersten Ultra-Läufer", pill: "Podium" },
          { time: "18:30", title: "Siegerehrung für 10, 21 und 50 km", pill: "Podium" },
          { time: "20:30–24:00", title: "Zieleinläufe der 100 km, Konzert und große Nacht-Party", pill: "Village" },
        ],
      },
      dom: {
        label: "Sonntag, 28.", sub: "Abschluss",
        rows: [
          { time: "09:30", title: "Siegerehrung der ersten 100-km-Läufer", pill: "Podium" },
          { time: "12:00", title: "Schließung der letzten Zeitbarriere", note: "Letzte Läufer des Ultra und der 100 km im Ziel", pill: "Ziel", hot: true },
          { time: "12:30–14:00", title: "Abschlussfeier und finale Siegerehrung", pill: "Village" },
        ],
      },
    },
  },
  live: {
    kicker: "Live-Tracking",
    title: "Live",
    lead: "Verfolge das Rennen vom Village aus oder von zu Hause: Karte der Führenden, Rangliste pro Distanz und Suche per Startnummer. Dies ist eine Vorschau mit Demonstrationsdaten.",
    demoBadge: "Demonstrationsdaten",
    noteStrong: "Während der Veranstaltung wird das Live-Tracking hier aktiv sein.",
    note: "Die offiziellen Zeiten kommen vom Zeitnahme-Partner Bulltiming, und GPS-Tracking wird für die 100 km und den Ultra 170 km verfügbar sein. Namen und Zeiten in dieser Vorschau sind fiktiv und zeigen nur, wie es funktionieren wird.",
    mapTitle: "Karte der Führenden",
    mapCaption: "Das echte Teneriffa als Satellitenbild. Die Punkte 1, 2 und 3 markieren die Führenden der gewählten Distanz; der grüne Punkt ist der Start, der goldene das Ziel in Los Cristianos. Demonstrationsstrecke.",
    standingsTitle: "Live-Rangliste",
    distAria: "Distanz der Rangliste",
    pos: "Pos.", runner: "Läufer/in", lastCp: "Letzter Kontrollpunkt", time: "Zeit", gap: "Abstand",
    searchLabel: "Finde deinen Läufer oder deine Läuferin",
    searchPh: "Startnummer oder Name (z. B. 1701 oder Mathys)",
    clear: "Löschen",
    noResults: "Kein Demonstrationsläufer entspricht dieser Suche. Versuche eine Startnummer wie 1701 oder einen Namen wie Mathys.",
    viewBtn: "In der Rangliste ansehen",
    splitsTitle: "Zeiten an den Kontrollpunkten",
    running: "Auf der Strecke", finished: "Im Ziel", finish: "Ziel",
    pageTitle: "Live · Live-Tracking · Teide Ultra Week",
    teaserTitle: "Das Rennen live verfolgen",
    teaserText: "Karte der Führenden über der echten Insel, Klassement nach Distanz und Startnummernsuche, auf einer eigenen Seite. Vorschau mit Demodaten: Während des Events kommen die offiziellen Zeiten von Bulltiming.",
    teaserBtn: "Live öffnen",
  },
  village: {
    kicker: "Das Herz der Veranstaltung",
    title: "Village in Arona",
    lead: "Ein großes städtisches Gelände, das drei Tage lang zum Zuhause des Trailrunnings wird: Ziel, Messe, Bühne und Treffpunkt für Läufer, Familien und Besucher.",
    alt: "Los Cristianos in Arona vom Hafen aus: Strand, Strandpromenade und der Guaza-Berg im Hintergrund",
    caption: "Arona und Los Cristianos beherbergen das Ziel und das Village der Veranstaltung.",
    feat: [
      ["Läufermesse", "Rund 40 Ausstellerstände: Sportausrüstung, Elektromobilität und Technologie."],
      ["Foodtrucks und Gastronomie", "Essens- und Ruhebereich zur Erholung zwischen Start und Ziel."],
      ["Großleinwände", "Live-Übertragung und GPS-Tracking der Läufer auf der Strecke."],
      ["Bühne und Konzerte", "Vorträge, Vorstellung der Elite, offizieller Sprecher und Nacht-Party."],
      ["Startnummern und Kits", "Startnummernausgabe und 2.000 Willkommens-Kits mit dem Event-T-Shirt."],
      ["Service für Läufer", "Gepäckaufbewahrung, Umkleiden, Duschen, Sanitätsposten und Shuttles."],
    ],
  },
  participate: {
    kicker: "Sei dabei",
    title: "Wie möchtest du es erleben?",
    lead: "Laufend, helfend von innen oder anfeuernd im Ziel: Bei der Teide Ultra Week gibt es einen Platz für dich.",
    groupAria: "Möglichkeiten zur Teilnahme",
    goForm: "Zum Anmeldeformular",
    paths: {
      corredor: {
        label: "Läufer/in", num: "01",
        text: "Wähle zwischen 10, 21, 50, 100 oder dem 170-km-Ultra und durchquere Teneriffa zu Fuß.",
        title: "Anmeldungen",
        steps: [
          ["Wähle deine Distanz", ": 10, 21, 50, 100 oder den 170-km-Ultra, je nach deinem Niveau."],
          ["Melde dich an und zahle online", " auf dieser Seite, mit deinen Daten und deiner T-Shirt-Größe: Dein Platz ist bestätigt, sobald die Zahlung abgeschlossen ist, und wir bestellen dein T-Shirt nur, wenn du bezahlt hast."],
          ["Hole deine Startnummer ab", " am Freitag, 26., im Village von Arona mit deinem Ausweis, deinem Willkommens-Kit und deinem T-Shirt, ohne dort noch etwas zu zahlen. Der Ultra umfasst außerdem die obligatorische Materialkontrolle."],
          ["Überquere die Ziellinie", " und hole deine Finisher-Medaille ab; Ultra-Finisher erhalten auch ihre Weste."],
        ],
      },
      voluntario: {
        label: "Helfer/in", num: "02",
        text: "Rund 400 Helfer machen die Veranstaltung möglich: Verpflegung, Streckenmarkierung und Empfang.",
        title: "Helferteam",
        steps: [
          ["Melde dich im Helferformular an", " auf dieser Seite: offen für Einheimische, Studierende und Vereine."],
          ["Wähle deinen Bereich", ": Verpflegungsstationen, Streckenmarkierung oder Empfang im Village."],
          ["Vorbereitungsschulung", " mit den Verantwortlichen der einzelnen Bereiche vor dem Wochenende."],
          ["Erlebe die Veranstaltung von innen", ": Rund 400 Helfer tragen die fünf Rennen."],
        ],
      },
      publico: {
        label: "Publikum und Familien", num: "03",
        text: "Konzerte, Messe, Mini-Rennen (5 €) für Kinder von 4 bis 12 Jahren und die Emotion des Ziels in Arona.",
        title: "Publikum und Familien",
        steps: [
          ["Komm ins Village von Arona", ": Messe, Foodtrucks, Vorträge und Konzerte an allen drei Tagen."],
          ["Verfolge das Rennen live", " auf den Großleinwänden, mit GPS-Tracking der Läufer."],
          ["Bring die Kinder mit", " von 4 bis 12 Jahren zum Mini-Rennen (5 €) am Samstag um 11:30 Uhr im Village von Arona."],
          ["Feuere im Ziel an", ": Die Ultra-Ankünfte und die große Samstagnacht-Party sind der Höhepunkt."],
        ],
      },
    },
  },
  shirts: {
    kicker: "Läufer und Helfer",
    title: "Das offizielle T-Shirt",
    lead: "Jeder Läufer erhält das schwarz-orange T-Shirt mit dem Abzeichen seiner Distanz auf der Brust; beim Ultra über 170 km ist es golden. Die Helfer tragen das Farbverlauf-Modell, damit man sie im Village und an den Verpflegungsstationen von Weitem erkennt. Wähle deine Größe im Formular unten; Helferinnen und Helfer haben weiter unten ihr eigenes Formular.",
    runnerTitle: "Läufer · 10 km",
    runnerText: "Das orange Abzeichen zeigt deine Distanz.",
    runnerAlt: "Läufer im offiziellen schwarz-orangen T-Shirt der Teide Ultra Week, mit dem 10-km-Abzeichen auf der Brust",
    ultraTitle: "Läuferin · Ultra 170 km",
    ultraText: "Das Hauptrennen trägt sein goldenes Abzeichen.",
    ultraAlt: "Läuferin im offiziellen schwarz-orangen T-Shirt der Teide Ultra Week, mit dem goldenen Ultra-170-km-Abzeichen auf der Brust",
    volTitle: "Helferteam",
    volText: "Vulkanischer Farbverlauf, auf einen Blick erkennbar.",
    volAlt: "Helferin im blau-orange-gelben Farbverlauf-T-Shirt der Teide Ultra Week",
  },
  vol: {
    navLabel: "Helfer",
    shirtLink: "Ich möchte helfen",
    goForm: "Zum Helferformular",
    kicker: "Helferteam",
    title: "Werde Helfer/in",
    lead: "Rund 400 Helfer machen die Teide Ultra Week möglich: Sie helfen im Village von Arona und auf den Strecken, an Verpflegungsstationen, Starts und im Ziel. Melde dich an und erlebe die Veranstaltung von innen.",
    caption: "Das Farbverlauf-Modell des Helferteams, auf einen Blick erkennbar.",
    perks: [
      ["Offizielles Farbverlauf-T-Shirt", "Deins, in deiner Größe, damit man dich im Village und an den Verpflegungsstationen von Weitem erkennt."],
      ["Essen und Trinken", "Während deiner Helferschichten, um neue Kraft zu tanken."],
      ["Offizielle Akkreditierung", "Zugang zu den Arbeitsbereichen der Veranstaltung am ganzen Wochenende."],
    ],
    formAria: "Anmeldeformular für Helfer",
    legendVol: "Dein Helfereinsatz",
    availability: "Verfügbarkeit",
    availabilityHint: "Markiere die Tage, an denen du kommen kannst, oder das ganze Wochenende.",
    days: ["Freitag, 26.", "Samstag, 27.", "Sonntag, 28.", "Ganzes Wochenende"],
    area: "Bevorzugter Bereich",
    areas: ["Village · Starts und Ziel", "Verpflegungsstationen", "Startnummernausgabe", "Strecken und Sicherheit", "Wo Hilfe gebraucht wird"],
    languages: "Sprachen, die du sprichst",
    languagesPh: "Z. B.: Spanisch, Englisch, Französisch",
    experience: "Bisherige Erfahrung (optional)",
    experiencePh: "Erzähl uns, ob du schon bei anderen Veranstaltungen geholfen hast…",
    consentAria: "Ich stimme zu, dass die Organisation meine Daten zur Verwaltung meiner Helferanmeldung verwendet",
    consentStrong: "Ich stimme zu, dass die Organisation meine Daten verwendet",
    consentRest: ", um meine Anmeldung als Helfer/in bei der Teide Ultra Week zu verwalten: mein T-Shirt in meiner Größe vorzubereiten, meine Schichten zu organisieren und mich zum Helfereinsatz zu kontaktieren. Meine Daten werden nicht veröffentlicht und nicht an Dritte weitergegeben.",
    submit: "Als Helfer/in anmelden",
    privacy: "Deine Daten werden privat für die Veranstaltungsorganisation gespeichert. Die Liste der Helfer ist nicht öffentlich.",
    errors: {
      availability: "Markiere mindestens einen Tag.",
      languages: "Trage die Sprachen ein, die du sprichst.",
    },
    success: {
      kicker: "Helferanmeldung bestätigt",
      greeting: "Willkommen im Team, {name}!",
      textA: "Deine Anmeldung als Helfer/in wurde gespeichert. Hole deine Akkreditierung und dein Farbverlauf-T-Shirt in Größe ",
      textB: " am Freitag, 26. März, im Village von Arona ab.",
      name: "Name", availability: "Verfügbarkeit", area: "Bevorzugter Bereich", size: "T-Shirt-Größe", email: "E-Mail",
      again: "Eine weitere Person anmelden",
    },
  },
  pay: {
    legend: "Sichere Online-Zahlung",
    secure: "Sichere Online-Zahlung",
    methods: "Karte · PayPal · Bizum",
    choose: "Wähle, wie du zahlen möchtest",
    methodCard: "Bankkarte",
    methodPaypalSub: "Mit deinem PayPal-Konto zahlen",
    methodBizumSub: "Über deine Banking-App",
    paypalText: "Bei der Bestätigung leiten wir dich zu PayPal weiter, damit du {amount} sicher mit deinem PayPal-Konto zahlen kannst. Sobald die Zahlung abgeschlossen ist, kommst du hierher zurück und dein Platz oder deine Bestellung ist bestätigt.",
    paypalBtn: "{amount} mit PayPal zahlen",
    bizumLabel: "Handynummer für Bizum",
    bizumHint: "Spanische 9-stellige Handynummer, die mit 6 oder 7 beginnt und bei deiner Bank mit Bizum verknüpft ist.",
    bizumText: "Wir senden eine Bizum-Zahlungsanfrage über {amount} an diese Nummer. Öffne sie in deiner Banking-App und nimm sie an, um die Zahlung abzuschließen und zu bestätigen.",
    bizumBtn: "{amount} mit Bizum zahlen",
    processingPaypal: "Weiterleitung zu PayPal…",
    processingBizum: "Bizum-Anfrage wird gesendet…",
    paidPhrase: {tarjeta: "mit Bankkarte", paypal: "mit PayPal", bizum: "mit Bizum"},
    note: "Dein Platz ist erst bestätigt, wenn die Zahlung abgeschlossen ist. So bestellen wir T-Shirts nur für angemeldete Läufer, die bezahlt haben.",
    cardNumber: "Kartennummer", cardNumberPh: "1234 5678 9012 3456",
    expiry: "Gültig bis (MM/JJ)", expiryPh: "MM/JJ",
    cvc: "CVC", cvcPh: "123",
    holder: "Karteninhaber", holderPh: "Name auf der Karte",
    processing: "Sichere Zahlung wird verarbeitet…",
    payReg: "{amount} zahlen und Anmeldung bestätigen",
    payShop: "{amount} zahlen und Bestellung bestätigen",
    demo: "Demo-Zahlung für dieses Schulprojekt: Es erfolgt keine echte Belastung, keine echte Weiterleitung zu PayPal und keine echte Bizum-Anfrage, und deine Kartendaten und deine Bizum-Nummer werden weder gesendet noch gespeichert.",
    errors: {
      number: "Trage eine gültige Kartennummer ein (15 oder 16 Ziffern).",
      expiry: "Trage ein gültiges zukünftiges Ablaufdatum ein (MM/JJ).",
      cvc: "Trage den 3- oder 4-stelligen CVC-Code ein.",
      holder: "Trage den Namen des Karteninhabers ein.",
      bizum: "Trage eine gültige spanische Handynummer für Bizum ein (9 Ziffern, beginnt mit 6 oder 7).",
    },
  },
  form: {
    kicker: "Anmeldungen geöffnet",
    title: "Melde dich an und reserviere dein T-Shirt",
    lead: "Trage deine Daten ein, wähle dein Rennen, nenne uns deine Größe und zahle sicher online. Dein Platz ist erst bestätigt, wenn die Zahlung abgeschlossen ist: So bestellen wir T-Shirts nur für angemeldete Läufer, die bezahlt haben. Deine Startnummer und dein offizielles T-Shirt warten im Village von Arona auf dich.",
    shirtCaption: "Dein offizielles T-Shirt, mit dem Abzeichen deiner Distanz auf der Brust.",
    formAria: "Anmeldeformular",
    legendData: "Deine Daten",
    fullName: "Vor- und Nachname", fullNamePh: "Z. B.: Ana Pérez García",
    email: "E-Mail", emailPh: "deine@email.com",
    phone: "Telefon", phonePh: "600 000 000",
    countryCode: "Ländervorwahl",
    phoneHint: "Wähle deine Ländervorwahl und gib deine Nummer ohne Vorwahl ein.",
    frequentCountries: "Häufig",
    allCountries: "Alle Länder",
    birth: "Geburtsdatum",
    legendRace: "Dein Rennen und dein T-Shirt",
    raceLabel: "Gewähltes Rennen",
    priceTitle: "Gesamtbetrag, jetzt online zu zahlen",
    payNote: "Sichere Online-Zahlung bei der Anmeldung, mit Karte, PayPal oder Bizum. Dein Platz ist bestätigt, sobald die Zahlung abgeschlossen ist; bei der Abholung deiner Startnummer im Village von Arona brauchst du nur deinen Ausweis.",
    payNoteFree: "Das Mini-Rennen für Kinder (4 bis 12 Jahre) kostet 5 €, sicher online bei der Anmeldung zu zahlen. T-Shirt und Medaille sind enthalten.",
    includedTitle: "In deiner Anmeldung enthalten",
    included: ["Offizielles T-Shirt mit dem Abzeichen deiner Distanz", "Startnummer", "Verpflegungsstationen", "Finisher-Medaille"],
    includedLong: "Bei den 100 km und dem Ultra 170 km außerdem: Verpflegungs- und Ruhebasen und GPS-Tracking.",
    sizeLabel: "T-Shirt-Größe",
    sizeAria: "Größe {size}",
    legendEmergency: "Notfallkontakt",
    emName: "Name des Kontakts", emNamePh: "Person, die im Notfall angerufen wird",
    emPhone: "Telefon des Kontakts",
    consentAria: "Ich stimme zu, dass die Organisation meine Daten zur Verwaltung meiner Anmeldung verwendet",
    consentStrong: "Ich stimme zu, dass die Organisation meine Daten verwendet",
    consentRest: ", um meine Anmeldung zur Teide Ultra Week zu verwalten: meine Startnummer und mein T-Shirt in meiner Größe vorzubereiten, mich zum Rennen zu kontaktieren und bei Bedarf meinen Notfallkontakt anzurufen. Meine Daten werden nicht veröffentlicht und nicht an Dritte weitergegeben.",
    submit: "Zahlen und Anmeldung bestätigen",
    registering: "Anmeldung läuft…",
    privacy: "Deine Daten werden privat für die Veranstaltungsorganisation gespeichert. Die Liste der angemeldeten Läufer ist nicht öffentlich. Deine Kartendaten und deine Bizum-Nummer werden weder gesendet noch gespeichert.",
    duplicate: "Es gibt bereits eine Anmeldung mit dieser E-Mail für dieses Rennen. Wenn es sich um eine andere Person handelt oder du dich erneut anmelden möchtest, bestätige bitte unten.",
    duplicateBtn: "Ja, erneut anmelden",
    failure: "Etwas ist schiefgelaufen. Prüfe deine Verbindung und versuche es erneut.",
  },
  errors: {
    fullName: "Trage deinen Vor- und Nachnamen ein.",
    email: "Trage eine gültige E-Mail-Adresse ein.",
    phone: "Trage eine gültige Telefonnummer ein.",
    birth: "Trage dein Geburtsdatum ein.",
    birthPast: "Das Geburtsdatum muss vor heute liegen.",
    size: "Wähle deine T-Shirt-Größe.",
    emName: "Trage den Namen deines Notfallkontakts ein.",
    emPhone: "Trage die Telefonnummer deines Notfallkontakts ein.",
    consent: "Du musst der Verwendung deiner Daten zustimmen, um dich anzumelden.",
    form: "Die Anmeldung konnte nicht gespeichert werden. Prüfe deine Daten und versuche es erneut.",
  },
  success: {
    kicker: "Anmeldung bestätigt und bezahlt",
    greeting: "Wir sehen uns in Arona, {name}!",
    textA: "Deine Anmeldung ist bestätigt und bezahlt, und dein Platz ist reserviert. Hole deine Startnummer und dein T-Shirt in Größe ",
    textB: " am Freitag, 26. März, im Village ab, mit deinem Ausweis und ohne dort noch etwas zu zahlen.",
    num: "Anmeldenummer", name: "Name", race: "Rennen", size: "T-Shirt-Größe", email: "E-Mail",
    payment: "Online bezahlt",
    paymentText: "Du hast {amount} {method} sicher online bezahlt. Dein Platz ist bestätigt.",
    paymentFree: "Du hast 5 € {method} sicher online bezahlt. Der Platz im Mini-Rennen für Kinder (4 bis 12 Jahre) ist bestätigt.",
    again: "Eine weitere Person anmelden",
  },
  org: {
    kicker: "Organisation",
    title: "Angemeldete und Größen",
    lead: "Privater Bereich der Organisation: Hier werden die eingegangenen Anmeldungen und die Anzahl der T-Shirts je Größe und Rennen geprüft. Nur für die Organisation sichtbar.",
    show: "Angemeldete und Größen ansehen",
    hide: "Angemeldete ausblenden",
    loading: "Anmeldungen werden geladen…",
    denied: "Nur die Organisation kann die Liste der Angemeldeten sehen. Wenn du zur Organisation gehörst, öffne diese Seite über dein Konto.",
    total0: "Noch keine Anmeldungen.",
    totalOne: "1 Anmeldung insgesamt.",
    totalMany: "{n} Anmeldungen insgesamt.",
    summaryAria: "Größenübersicht nach Rennen",
    registeredOne: "1 Läufer",
    registeredMany: "{n} Läufer",
    shirt: "T-Shirt {size}",
    born: "Geb. {date}",
    emergency: "Notfall: {name} · {phone}",
    delete: "Löschen",
    deleteAria: "Anmeldung von {name} löschen",
  },
  shop: {
    navLabel: "Shop",
    pageTitle: "Supporter-Shop · Teide Ultra Week",
    back: "← Zurück zur Website",
    kicker: "Supporter-Shop",
    title: "Trage die Farben des Teide",
    lead: "Hoodie, T-Shirt und Accessoires zum Anfeuern im Village, auch ohne selbst zu laufen. Hier bestellen und online zahlen, dann die Bestellung während der Veranstaltung im Village von Arona abholen: kein Versand. Und wenn du sparen willst, wirf einen Blick auf die Packs mit Rabatt.",
    badges: ["Abholung im Village von Arona", "Sichere Online-Zahlung", "Kein Postversand", "Packs mit Rabatt"],
    teaserTitle: "Der Shop für Supporter",
    teaserText: "Hoodie, sandfarbenes T-Shirt, Cap, Buff und Beutel für alle, die zum Anfeuern kommen: online bestellen und zahlen, dann an den Veranstaltungstagen im Village abholen. Es gibt auch Packs mit Rabatt.",
    teaserBtn: "Zum Shop",
    products: [
      ["Supporter-Hoodie", "Dunkelgrau mit dem Teide in Orange und roten Kordeln. Für die Zielnächte in Arona.", "Person im dunkelgrauen Supporter-Hoodie der Teide Ultra Week"],
      ["Sandfarbenes Supporter-T-Shirt", "Sandfarben mit dem Teide bei Sonnenuntergang. Das T-Shirt fürs Publikum, anders als das der Läufer.", "Person im sandfarbenen Supporter-T-Shirt der Teide Ultra Week"],
      ["Trail-Cap", "Schwarz und orange, leicht und atmungsaktiv, mit dem Teide-Logo.", "Schwarz-orange Trail-Cap der Teide Ultra Week"],
      ["Oranger Buff", "Mit den Höhenlinien des Teide, für Hals, Kopf oder Handgelenk.", "Oranger Buff mit den Höhenlinien des Teide"],
      ["Turnbeutel", "Für deine Sachen und als Erinnerung an das Wochenende.", "Schwarzer Turnbeutel mit dem Teide in Orange"],
      ["Faltflasche 500 ml", "Schwarz und orange mit dem Teide und seinen Höhenlinien. Lässt sich leer zusammenfalten.", "Schwarz-orange 500-ml-Faltflasche der Teide Ultra Week"],
      ["Trail-Socken", "Schwarz und orange, mit verstärkter Ferse und Spitze für die Wege am Teide.", "Schwarz-orange Trail-Socken der Teide Ultra Week"],
      ["Emaille-Tasse", "Weiß mit dem Teide in Orange, für den Kaffee vor dem Start.", "Weiße Emaille-Tasse mit dem Teide in Orange"],
      ["Offizielles Poster", "Das offizielle Veranstaltungsplakat mit dem Teide und den Strecken. Zum Einrahmen zu Hause.", "Offizielles Poster der Teide Ultra Week"],
      ["Startnummerngürtel", "Schwarz und orange, verstellbar, mit Reißverschlusstasche für Schlüssel oder Gels. Deine Startnummer ohne Sicherheitsnadeln.", "Schwarz-oranger Startnummerngürtel der Teide Ultra Week"],
      ["Mikrofaser-Handtuch", "Schwarz mit dem Teide und seinen Höhenlinien in Orange. Leicht, kompakt und schnell trocknend.", "Schwarzes Mikrofaser-Handtuch mit dem Teide in Orange"],
      ["Souvenir-Magnet", "Der Teide bei Sonnenuntergang für deinen Kühlschrank. Die kleine Erinnerung ans Wochenende.", "Runde Souvenir-Magnete mit dem Teide bei Sonnenuntergang"],
    ],
    packsTitle: "Packs mit Rabatt",
    packsLead: "Kaufe jeden Artikel einzeln oder spare mit einem Pack: Der durchgestrichene Preis ist die Summe der Einzelartikel.",
    packs: [
      ["Pack Trail", "Fürs Rennen und fürs Village: das Trail-Wesentliche in einem Pack."],
      ["Pack Supporter", "Der komplette Supporter-Look für die Zielnächte in Arona."],
      ["Pack Village", "Zum Anfeuern das ganze Wochenende, ohne etwas zu verpassen."],
      ["Pack Village Premium", "Das kompletteste Pack: Hoodie, T-Shirt und Trinkflasche für das ganze Wochenende."],
    ],
    save: "Du sparst {n} €",
    size: "Größe",
    oneSize: "Einheitsgröße",
    qty: "Menge",
    add: "Hinzufügen",
    added: "Hinzugefügt ✓",
    chooseSize: "Wähle zuerst eine Größe.",
    sizeLine: "Größe {size}",
    sizeGuide: {
      link: "Größentabelle", title: "Größentabelle",
      intro: "Unisex-T-Shirts und Hoodie mit sportlichem Schnitt. Maße in Zentimetern und Zoll.",
      cols: ["Größe", "EU", "US", "UK", "JP", "Brust", "Länge"],
      fit: "Der Schnitt ist sportlich und körpernah: Wenn du zwischen zwei Größen liegst, wähle die größere.",
      measure: "Brustumfang messen: Lege ein Maßband um die breiteste Stelle deiner Brust, unter den Achseln, ohne es fest zu ziehen, und atme normal.",
      socksTitle: "Trail-Socken", socksCols: ["Größe", "Schuhgröße (EU)"], close: "Schließen",
    },
    orderTitle: "Deine Bestellung",
    cartEmpty: "Dein Warenkorb ist leer. Füge oben Artikel hinzu, zahle online und hole deine Bestellung im Village ab.",
    remove: "Entfernen",
    total: "Gesamtbetrag, online zu zahlen",
    pickupNote: "Sichere Online-Zahlung bei der Bestellbestätigung. Abholung im Village von Arona mit deinem Ausweis, ohne dort noch etwas zu zahlen.",
    formAria: "Bestell- und Zahlungsformular des Shops",
    legendPickup: "Abholtag",
    pickupHint: "Wähle den Tag, an dem du deine Bestellung im Village von Arona abholst.",
    days: ["Freitag, 26. März", "Samstag, 27. März", "Sonntag, 28. März"],
    consentAria: "Ich bin einverstanden, dass die Organisation meine Daten zur Vorbereitung meiner Shop-Bestellung nutzt",
    consentStrong: "Ich bin einverstanden, dass die Organisation meine Daten nutzt",
    consentRest: ", um meine Shop-Bestellung vorzubereiten und mich zur Abholung im Village zu kontaktieren. Meine Daten werden nicht veröffentlicht oder an Dritte weitergegeben.",
    submit: "Zahlen und Bestellung bestätigen",
    privacy: "Deine Bestellung wird privat für die Organisation gespeichert. Deine Kartendaten und deine Bizum-Nummer werden weder gesendet noch gespeichert.",
    errors: { cart: "Füge mindestens einen Artikel zu deiner Bestellung hinzu.", day: "Wähle deinen Abholtag." },
    success: {
      kicker: "Bestellung bestätigt und bezahlt",
      greeting: "Bestellung bestätigt, {name}!",
      text: "Du hast {total} {method} sicher online bezahlt. Wir erwarten dich am {day} mit deinem Ausweis im Village von Arona zur Abholung deiner Bestellung, ohne dort noch etwas zu zahlen.",
      items: "Artikel", total: "Gesamt", day: "Abholung", email: "Email",
      again: "Weitere Bestellung",
    },
  },
  info: {
    navGear: "Pflichtausrüstung",
    navAccess: "Anreise",
    navFaq: "FAQ",
    gearKicker: "Sicherheit in den Bergen",
    gearTitle: "Pflichtausrüstung",
    gearLead: "Die Pflichtausrüstung ist keine Formalität: Sie schützt dich, wenn das Wetter umschlägt oder du die Strecke verlierst. Packe sie am Vorabend und trage sie während des ganzen Rennens bei dir.",
    gearCards: [
      ["10 km · 21 km", "Das Wesentliche für den Einstieg", [
        "Startnummer während des ganzen Rennens sichtbar auf der Brust",
        "Wasservorrat (mindestens 0,5 L)",
        "Geladenes Handy, mit gespeicherter Nummer der Organisation",
        "Trailschuhe und wettergerechte Kleidung",
      ]],
      ["50 km", "Start vor Sonnenaufgang: Das kommt dazu", [
        "Alles vom 10- und 21-km-Lauf",
        "Funktionierende Stirnlampe (Start um 06:00 Uhr, noch dunkel)",
        "Rettungsdecke",
        "Winddichte Jacke",
        "Nahrungsvorrat (Riegel, Gels oder Essen)",
        "Wasservorrat (mindestens 1 L)",
      ]],
      ["100 km · Ultra 170 km", "Die komplette Liste, ohne Ausnahmen", [
        "Sichtbare Startnummer und Ausweis",
        "Stirnlampe mit Ersatzbatterien",
        "Rettungsdecke",
        "Wasserdichte Jacke mit Kapuze",
        "Lange Hose oder Tight",
        "Handschuhe und Mütze",
        "Wasservorrat (mindestens 1 L) und Nahrungsvorrat",
        "Geladenes Handy",
        "Pfeife",
        "Elastische Klebebinde",
        "Eigener Becher für die Verpflegungsstationen (keine Einwegbecher)",
      ]],
    ],
    gearNoteStrong: "Ausrüstungskontrolle: ",
    gearNote: "Der Ultra 170 km durchläuft die Pflichtkontrolle am Freitag, 26. März, von 10:00 bis 16:00 Uhr im Village von Arona, vor der Startnummernausgabe. Stichproben auf der Strecke sind auf allen Distanzen möglich: Fehlende Pflichtausrüstung kann eine Zeitstrafe oder Disqualifikation bedeuten.",
    accessKicker: "Anreise nach Arona",
    accessTitle: "Anreise",
    accessLead: "Village, Ziel und Startnummernausgabe befinden sich in Arona, bei Los Cristianos im Süden Teneriffas. So kommst du ganz einfach hin.",
    accessCards: [
      ["Mit dem Auto", "Über die Autobahn TF-1 Richtung Los Cristianos / Arona. Ein Veranstaltungparkplatz nahe dem Village ist ab dem Ortseingang ausgeschildert. Plane am Freitag mehr Zeit ein: Es ist der Tag der Startnummernausgabe."],
      ["Mit dem Bus (TITSA)", "Vom Flughafen Teneriffa Süd (TFS) fahren Direktbusse nach Los Cristianos und Costa Adeje, wenige Minuten vom Village entfernt. Von Santa Cruz und La Laguna halten die Expressbusse in den Süden ebenfalls in Los Cristianos."],
      ["Shuttles der Organisation", "An jedem Renntag fahren kostenlose Shuttles vom Village zu den Starts, auch zum Start des Ultra 170 km in Anaga am Freitagnachmittag. Die Zeiten werden per E-Mail und im Village bestätigt."],
      ["Übernachten", "Das Partnerhotel der Veranstaltung liegt im Süden, neben dem Zielbereich, und in Los Cristianos, Playa de las Américas und Costa Adeje gibt es Unterkünfte für jedes Budget. Buche früh: Die Veranstaltung findet in der Karwoche statt."],
    ],
    faqKicker: "Gut zu wissen",
    faqTitle: "Häufige Fragen",
    faqLead: "Was jede Läuferin und jeder Läufer vor dem Start fragt. Ist deine Frage nicht dabei, schreib uns.",
    faqItems: [
      ["Wie bezahle ich meine Anmeldung?", "Online, mit Karte, PayPal oder Bizum, bei der Anmeldung auf dieser Seite. Dein Platz ist erst bestätigt, wenn die Zahlung abgeschlossen ist: So bestellen wir T-Shirts nur für angemeldete Läufer, die bezahlt haben, und niemand hinterlässt ungedeckte Kosten, wenn er am Ende nicht kommt."],
      ["Wo und wann hole ich meine Startnummer ab?", "Im Village von Arona, am Freitag, 26. März, von 10:00 bis 20:00 Uhr. Bring deinen Ausweis mit: Deine Anmeldung ist bereits online bezahlt, du erhältst also einfach deine Startnummer und dein offizielles Shirt in deiner Größe, ohne dort noch etwas zu zahlen."],
      ["Kann jemand anderes meine Startnummer abholen?", "Ja. Diese Person braucht eine von dir unterschriebene Vollmacht, eine Kopie deines Ausweises und ihren eigenen Ausweis. Sie muss nichts zahlen: Die Anmeldung ist bereits online bezahlt."],
      ["Kann ich meine Anmeldung stornieren oder übertragen?", "Ja. Stornierst du vor dem 19. Februar, erstatten wir den vollen Betrag; zwischen dem 20. Februar und dem 19. März beträgt die Erstattung 50 %. Bis zum 19. März kannst du deine Anmeldung auch kostenlos auf eine andere Person übertragen; danach sind Stornierung und Übertragung aus logistischen Gründen (T-Shirts und Startnummern bereits bestellt) nicht mehr möglich."],
      ["Kann ich die Distanz wechseln?", "Ja, je nach freien Plätzen, wenn du uns vor dem 19. März schreibst. Kostet die neue Distanz mehr, zahlst du die Differenz online; kostet sie weniger, erstatten wir die Differenz."],
      ["Brauche ich ein ärztliches Attest?", "Für den 100-km-Lauf und den Ultra 170 km ist es Pflicht (nicht älter als 12 Monate): Bring es zur Startnummernausgabe mit, ohne Attest können wir sie dir nicht aushändigen. Für die anderen Distanzen ist es dringend empfohlen."],
      ["Was passiert bei schlechtem Wetter?", "Sicherheit geht vor. Je nach Bedingungen kann die Organisation auf Alternativstrecken ausweichen, einen Start verschieben, ein Rennen verkürzen oder absagen. Jede Änderung wird per E-Mail, im Village und auf den Großbildschirmen angekündigt."],
      ["Dürfen meine Begleiter mir an den Verpflegungsstationen helfen?", "Nur an den erlaubten Betreuungspunkten und an den Life Bases des 100-km-Laufs und des Ultras, die beim Briefing vorgestellt werden. Außerhalb dieser Punkte ist fremde Hilfe nicht erlaubt. Im Village und im Ziel sind deine Begleiter dagegen mehr als willkommen."],
      ["Gibt es Duschen und eine Gepäckaufbewahrung im Village?", "Ja: Im Village gibt es eine Gepäckaufbewahrung für deinen Rucksack, Umkleiden, Duschen und eine Erste-Hilfe-Station, dazu Foodtrucks und einen Ruhebereich zur Erholung nach dem Ziel."],
    ],
    contactTitle: "Noch eine Frage?",
    contactText: "Schreib uns und das Organisationsteam meldet sich so schnell wie möglich bei dir.",
    contactBtn: "hola@teideultraweek.example",
  },
  footer: {
    dates: "26.–28. März 2027 · Village und Ziel in Arona, Teneriffa.",
    slogan: "Durchquere Teneriffa zu Fuß.",
    organizes: "Veranstalter",
    orgText: "Tenerife Trail Events S.L., mit institutioneller Unterstützung des Cabildo de Tenerife und der Gemeinden, durch die das Rennen führt.",
    small: "Fiktives Schulprojekt zur Gestaltung und Organisation einer Veranstaltung (REK). Die Veranstalterfirma und die Veranstaltung sind ein Unterrichtsvorschlag: Es ist kein echtes Rennen und nicht offiziell mit UTMB verbunden.",
  },
};

const STRINGS = { es, en, fr, de };


var RACE_META = {"170":{time:"18:00",max:"42 h"},"10":{time:"09:00",max:"2 h"},"21":{time:"08:00",max:"4 h"},"50":{time:"06:00",max:"12 h"},"100":{time:"10:00",max:"26 h"}};
var ROUTES = {
  "10":{km:10,gain:187,start:"Los Cristianos",finish:"Los Cristianos",places:"Los Cristianos · Playa de las Américas · Costa Adeje",file:"/gpx/teide-ultra-week-10km.gpx"},
  "21":{km:21,gain:703,start:"Los Cristianos",finish:"Los Cristianos",places:"Los Cristianos · Valle San Lorenzo · Arona",file:"/gpx/teide-ultra-week-21km.gpx"},
  "50":{km:50,gain:1646,start:"Santiago del Teide",finish:"Los Cristianos",places:"Santiago del Teide · Masca · Los Gigantes · Adeje · Arona",file:"/gpx/teide-ultra-week-50km.gpx"},
  "100":{km:100,gain:4354,start:"La Laguna",finish:"Los Cristianos",places:"La Laguna · Teide · Vilaflor · Arona",file:"/gpx/teide-ultra-week-100km.gpx"},
  "170":{km:170,gain:6982,start:"Cruz del Carmen, Anaga",finish:"Los Cristianos",places:"Anaga · La Laguna · La Orotava · Teide · Granadilla · Arona",file:"/gpx/teide-ultra-week-ultra-170km.gpx"}
};
var ROUTE_ORDER=["10","21","50","100","170"], CARD_ORDER=["10","21","50","100"];
var DAY_ORDER=["vie","sab","dom"], PATH_ORDER=["corredor","voluntario","publico"];
var RACE_VALUES={"10":"10 km","21":"21 km","50":"50 km","100":"100 km","170":"170 km","mini":"Mini infantil"};
var RACE_PRICES={"10":18,"21":32,"50":55,"100":120,"170":180,"mini":5};
var VOL_DAY_VALUES=["Viernes 26","Sábado 27","Domingo 28","Todo el fin de semana"];
var VOL_AREA_VALUES=["Village · salidas y meta","Avituallamientos","Recogida de dorsales","Recorridos y seguridad","Donde haga falta"];

var DIAL_CODES={"AD":"+376","AE":"+971","AF":"+93","AG":"+1-268","AI":"+1-264","AL":"+355","AM":"+374","AO":"+244","AQ":"+672","AR":"+54","AS":"+1-684","AT":"+43","AU":"+61","AW":"+297","AX":"+358","AZ":"+994","BA":"+387","BB":"+1-246","BD":"+880","BE":"+32","BF":"+226","BG":"+359","BH":"+973","BI":"+257","BJ":"+229","BL":"+590","BM":"+1-441","BN":"+673","BO":"+591","BQ":"+599","BR":"+55","BS":"+1-242","BT":"+975","BV":"+47","BW":"+267","BY":"+375","BZ":"+501","CA":"+1","CC":"+61","CD":"+243","CF":"+236","CG":"+242","CH":"+41","CI":"+225","CK":"+682","CL":"+56","CM":"+237","CN":"+86","CO":"+57","CR":"+506","CU":"+53","CV":"+238","CW":"+599","CX":"+61","CY":"+357","CZ":"+420","DE":"+49","DJ":"+253","DK":"+45","DM":"+1-767","DO":"+1-809","DZ":"+213","EC":"+593","EE":"+372","EG":"+20","EH":"+212","ER":"+291","ES":"+34","ET":"+251","FI":"+358","FJ":"+679","FK":"+500","FM":"+691","FO":"+298","FR":"+33","GA":"+241","GB":"+44","GD":"+1-473","GE":"+995","GF":"+594","GG":"+44","GH":"+233","GI":"+350","GL":"+299","GM":"+220","GN":"+224","GP":"+590","GQ":"+240","GR":"+30","GS":"+500","GT":"+502","GU":"+1-671","GW":"+245","GY":"+592","HK":"+852","HM":"+672","HN":"+504","HR":"+385","HT":"+509","HU":"+36","ID":"+62","IE":"+353","IL":"+972","IM":"+44","IN":"+91","IO":"+246","IQ":"+964","IR":"+98","IS":"+354","IT":"+39","JE":"+44","JM":"+1-876","JO":"+962","JP":"+81","KE":"+254","KG":"+996","KH":"+855","KI":"+686","KM":"+269","KN":"+1-869","KP":"+850","KR":"+82","KW":"+965","KY":"+1-345","KZ":"+7","LA":"+856","LB":"+961","LC":"+1-758","LI":"+423","LK":"+94","LR":"+231","LS":"+266","LT":"+370","LU":"+352","LV":"+371","LY":"+218","MA":"+212","MC":"+377","MD":"+373","ME":"+382","MF":"+590","MG":"+261","MH":"+692","MK":"+389","ML":"+223","MM":"+95","MN":"+976","MO":"+853","MP":"+1-670","MQ":"+596","MR":"+222","MS":"+1-664","MT":"+356","MU":"+230","MV":"+960","MW":"+265","MX":"+52","MY":"+60","MZ":"+258","NA":"+264","NC":"+687","NE":"+227","NF":"+672","NG":"+234","NI":"+505","NL":"+31","NO":"+47","NP":"+977","NR":"+674","NU":"+683","NZ":"+64","OM":"+968","PA":"+507","PE":"+51","PF":"+689","PG":"+675","PH":"+63","PK":"+92","PL":"+48","PM":"+508","PN":"+64","PR":"+1-787","PS":"+970","PT":"+351","PW":"+680","PY":"+595","QA":"+974","RE":"+262","RO":"+40","RS":"+381","RU":"+7","RW":"+250","SA":"+966","SB":"+677","SC":"+248","SD":"+249","SE":"+46","SG":"+65","SH":"+290","SI":"+386","SJ":"+47","SK":"+421","SL":"+232","SM":"+378","SN":"+221","SO":"+252","SR":"+597","SS":"+211","ST":"+239","SV":"+503","SX":"+1-721","SY":"+963","SZ":"+268","TC":"+1-649","TD":"+235","TF":"+262","TG":"+228","TH":"+66","TJ":"+992","TK":"+690","TL":"+670","TM":"+993","TN":"+216","TO":"+676","TR":"+90","TT":"+1-868","TV":"+688","TW":"+886","TZ":"+255","UA":"+380","UG":"+256","UM":"+1","US":"+1","UY":"+598","UZ":"+998","VA":"+39","VC":"+1-784","VE":"+58","VG":"+1-284","VI":"+1-340","VN":"+84","VU":"+678","WF":"+681","WS":"+685","XK":"+383","YE":"+967","YT":"+262","ZA":"+27","ZM":"+260","ZW":"+263"};
var FREQUENT_COUNTRIES=["ES","FR","GB","DE","PT","IT","US"];
var phoneCountry="ES", emPhoneCountry="ES", volPhoneCountry="ES", shopPhoneCountry="ES";
var _regionNames=null,_regionLang="";
function countryName(iso){
  if(_regionLang!==lang){
    _regionLang=lang;
    try{_regionNames=new Intl.DisplayNames([LOCALES[lang]],{type:"region"});}catch(e){_regionNames=null;}
  }
  try{return (_regionNames&&_regionNames.of(iso))||iso;}catch(e){return iso;}
}
function dialOptions(isos){
  return isos.map(function(iso){
    return '<option value="'+DIAL_CODES[iso]+'" data-iso="'+iso+'">'+esc(DIAL_CODES[iso]+" · "+countryName(iso))+"</option>";
  }).join("");
}
function renderDialSelect(id,iso){
  var s=t(), sel=$(id);
  sel.setAttribute("aria-label",s.form.countryCode);
  if(!sel.dataset.populated){
    // Au départ, seule l'option du pays choisi existe : la liste des
    // 250 pays n'est construite qu'au premier clic/focus sur le champ.
    // Le DOM initial passe ainsi de ~2 600 à ~1 600 éléments.
    sel.innerHTML=dialOptions([iso]);
    sel.selectedIndex=0;
    if(!sel.dataset.lazyBound){
      sel.dataset.lazyBound="1";
      var populate=function(){
        if(sel.dataset.populated)return;
        var cur=sel.querySelector("option:checked");
        renderDialSelectFull(id,cur?cur.getAttribute("data-iso"):iso);
      };
      sel.addEventListener("focus",populate);
      sel.addEventListener("pointerdown",populate);
    }
    return;
  }
  renderDialSelectFull(id,iso);
}
function renderDialSelectFull(id,iso){
  var s=t(), sel=$(id);
  var rest=Object.keys(DIAL_CODES).filter(function(c){return FREQUENT_COUNTRIES.indexOf(c)<0;});
  var names={}; rest.forEach(function(c){names[c]=countryName(c);});
  rest.sort(function(a,b){return names[a].localeCompare(names[b],LOCALES[lang]);});
  sel.innerHTML='<optgroup label="'+esc(s.form.frequentCountries)+'">'+dialOptions(FREQUENT_COUNTRIES)+"</optgroup>"+
    '<optgroup label="'+esc(s.form.allCountries)+'">'+dialOptions(rest)+"</optgroup>";
  sel.dataset.populated="1";
  sel.setAttribute("aria-label",s.form.countryCode);
  var opt=sel.querySelector('option[data-iso="'+iso+'"]');
  if(opt)opt.selected=true;
}
function renderDialSelects(){renderDialSelect("f-prefijo",phoneCountry);renderDialSelect("f-prefijo-contacto",emPhoneCountry);renderDialSelect("v-prefijo",volPhoneCountry);renderDialSelect("s-prefijo",shopPhoneCountry);}
function completePhone(dial,raw){
  var v=String(raw||"").trim(), d=v.replace(/\D/g,"");
  if(v.charAt(0)==="+")return "+"+d;
  if(d.indexOf("00")===0)return "+"+d.slice(2);
  var local=d;
  if(dial!=="+39")local=local.replace(/^0+/,"");
  return dial.replace("-"," ")+" "+local;
}
function validPhone(dial,raw){
  var v=String(raw||"").trim();
  if(!/^\+?[\d\s().-]+$/.test(v))return false;
  var full=completePhone(dial,v).replace(/\D/g,"");
  return full.length>=7&&full.length<=15;
}
var lang="es";
var DEFAULT_TITLE=document.title;
try{var saved=window.localStorage.getItem("teide-ultra-week-lang");if(STRINGS[saved])lang=saved;}catch(e){}
var race="170", day="vie", path="corredor", submitting=false, lastSuccess=null, volSubmitting=false, lastVolSuccess=null, shopSubmitting=false, lastShopSuccess=null;

function t(){return STRINGS[lang];}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function tpl(s,v){return s.replace(/\{(\w+)\}/g,function(m,k){return v[k]!=null?v[k]:m;});}
function $(id){return document.getElementById(id);}
function fmtDist(km){return new Intl.NumberFormat(LOCALES[lang],{minimumFractionDigits:1,maximumFractionDigits:1}).format(km)+" km";}
function fmtGain(g,approx){var sep=lang==="en"?",":lang==="fr"?" ":".";var n=String(g).replace(/\B(?=(\d{3})+(?!\d))/g,sep);return (approx===false?"":"≈ ")+n+" m D+";}
function getPath(o,p){return p.split(".").reduce(function(a,k){return a?a[k]:undefined;},o);}

function renderLangSwitch(){
  var html=LANG_OPTIONS.map(function(o,i){
    return '<span class="lang-item">'+(i>0?'<span class="lang-sep" aria-hidden="true">·</span>':"")+
      '<button type="button" class="lang-btn" data-lang="'+o.code+'" lang="'+o.code+'" title="'+esc(o.label)+'" aria-label="'+esc(o.label)+'" aria-pressed="'+(lang===o.code)+'">'+o.short+"</button></span>";
  }).join("");
  $("lang-switch").innerHTML=html;
  $("lang-switch-shop").innerHTML=html;
  $("lang-switch-live").innerHTML=html;
  Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"),function(b){
    b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"));});
  });
}

function renderStatic(){
  var s=t();
  document.documentElement.lang=lang;
  $("mainnav").setAttribute("aria-label",s.nav.aria);
  $("lang-switch").setAttribute("aria-label",s.nav.langAria);
  $("lang-switch-shop").setAttribute("aria-label",s.nav.langAria);
  $("lang-switch-live").setAttribute("aria-label",s.nav.langAria);
  Array.prototype.forEach.call(document.querySelectorAll("[data-t]"),function(el){
    var v=getPath(s,el.getAttribute("data-t")); if(typeof v==="string")el.textContent=v;
  });
  $("hero-img").alt=s.hero.alt; $("teide-img").alt=s.island.alt; $("arona-img").alt=s.village.alt;
  $("shirt-10-img").alt=s.shirts.runnerAlt; $("shirt-ultra-img").alt=s.shirts.ultraAlt; $("shirt-vol-img").alt=s.shirts.volAlt; $("vol-img").alt=s.shirts.volAlt;
  $("reg-runner-img").alt=s.shirts.runnerAlt; $("reg-ultra-img").alt=s.shirts.ultraAlt;
  $("countdown").setAttribute("aria-label",s.hero.countAria);
  $("stats").setAttribute("aria-label",s.statsAria);
  $("stats-in").innerHTML=s.stats.map(function(pair){
    var m=pair[0].match(/^(.*?)(\+1| km)$/);
    var val=m?esc(m[1])+"<em>"+esc(m[2])+"</em>":esc(pair[0]);
    return '<div class="stat"><b>'+val+"</b><p>"+esc(pair[1])+"</p></div>";
  }).join("");
  $("island-tags").innerHTML=s.island.tags.map(function(tag){return "<li>"+esc(tag)+"</li>";}).join("");
  $("village-feat").innerHTML=s.village.feat.map(function(f){return "<div><b>"+esc(f[0])+"</b><p>"+esc(f[1])+"</p></div>";}).join("");
  // Form labels / placeholders / options
  $("reg-form").setAttribute("aria-label",s.form.formAria);
  $("f-nombre").placeholder=s.form.fullNamePh;
  $("f-email").placeholder=s.form.emailPh;
  $("f-telefono").placeholder=s.form.phonePh;
  $("f-contacto-nombre").placeholder=s.form.emNamePh;
  $("f-contacto-telefono").placeholder=s.form.phonePh;
  renderDialSelects();
  $("f-consent").setAttribute("aria-label",s.form.consentAria);
  var sel=$("f-carrera");
  ["10","21","50","100","170","mini"].forEach(function(k,i){sel.options[i].textContent=s.raceLabels[k]+" · "+fmtRacePrice(k);});
  updateSubmitLabel();
  if(lastSuccess)renderSuccess(lastSuccess);
  // Volunteer form labels / placeholders / options
  $("vol-perks").innerHTML=s.vol.perks.map(function(f){return "<li><b>"+esc(f[0])+"</b><span>"+esc(f[1])+"</span></li>";}).join("");
  $("vol-form").setAttribute("aria-label",s.vol.formAria);
  $("v-nombre").placeholder=s.form.fullNamePh;
  $("v-email").placeholder=s.form.emailPh;
  $("v-telefono").placeholder=s.form.phonePh;
  $("v-idiomas").placeholder=s.vol.languagesPh;
  $("v-experiencia").placeholder=s.vol.experiencePh;
  $("v-consent").setAttribute("aria-label",s.vol.consentAria);
  var areaSel=$("v-area");
  VOL_AREA_VALUES.forEach(function(v,i){areaSel.options[i].textContent=s.vol.areas[i];});
  updateVolSubmitLabel();
  if(lastVolSuccess)renderVolSuccess(lastVolSuccess);
  // Shop form labels / placeholders
  $("shop-badges").innerHTML=s.shop.badges.map(function(b){return "<li>"+esc(b)+"</li>";}).join("");
  $("shop-form").setAttribute("aria-label",s.shop.formAria);
  $("pickup-row").setAttribute("aria-label",s.shop.legendPickup);
  $("s-nombre").placeholder=s.form.fullNamePh;
  $("s-email").placeholder=s.form.emailPh;
  $("s-telefono").placeholder=s.form.phonePh;
  $("s-consent").setAttribute("aria-label",s.shop.consentAria);
  ["f","s"].forEach(function(pfx){
    $(pfx+"-card-number").placeholder=s.pay.cardNumberPh;
    $(pfx+"-card-expiry").placeholder=s.pay.expiryPh;
    $(pfx+"-card-cvc").placeholder=s.pay.cvcPh;
    $(pfx+"-card-holder").placeholder=s.pay.holderPh;
  });
  if(lastShopSuccess)renderShopSuccess(lastShopSuccess);
  document.title=!$("view-shop").hidden?s.shop.pageTitle:(!$("view-live").hidden?s.live.pageTitle:DEFAULT_TITLE);
}

function raceKeyFromValue(v){
  return Object.keys(RACE_VALUES).filter(function(k){return RACE_VALUES[k]===v;})[0]||"10";
}
function fmtRacePrice(key){
  return RACE_PRICES[key]===0?t().races.free:RACE_PRICES[key]+" €";
}
function renderPriceBox(){
  var s=t(), key=raceKeyFromValue($("f-carrera").value), amount=RACE_PRICES[key];
  $("f-importe").value=amount+" €";
  $("f-metodo-pago").value=PAY_METHOD_VALUES[payMethod("f")];
  $("f-estado-pago").value="Pagado online";
  $("price-box").innerHTML=
    '<div class="price-box-top"><span class="pb-label">'+esc(s.form.priceTitle)+'</span><span class="pb-amount">'+esc(fmtRacePrice(key))+"</span></div>"+
    "<p>"+esc(key==="mini"?s.form.payNoteFree:s.form.payNote)+"</p>"+
    '<p class="pb-included-title">'+esc(s.form.includedTitle)+"</p>"+
    '<ul class="pb-included">'+s.form.included.map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul>"+
    ((key==="100"||key==="170")?"<p>"+esc(s.form.includedLong)+"</p>":"");
}

function updateSubmitLabel(){
  var s=t(), sel=$("f-carrera");
  var key=raceKeyFromValue(sel.value);
  $("submit-btn").textContent=submitting?processingLabel("f"):tpl(s.pay.payReg,{amount:fmtRacePrice(key)});
  $("submit-btn").disabled=submitting;
  renderPriceBox();
  renderPayPanels("f");
}

function updateVolSubmitLabel(){
  var s=t();
  $("vol-submit-btn").textContent=volSubmitting?s.form.registering:s.vol.submit;
  $("vol-submit-btn").disabled=volSubmitting;
}

function gpxLink(key,label){
  var s=t();
  return '<a class="btn ghost gpx-btn" href="'+ROUTES[key].file+'" download aria-label="'+esc(tpl(s.races.gpxAria,{name:s.raceLabels[key]}))+'">'+esc(label)+"</a>";
}

function renderRaces(){
  var s=t();
  $("race-grid").setAttribute("aria-label",s.races.groupAria);
  var html='<button class="race ultra" type="button" data-race="170" aria-pressed="'+(race==="170")+'">'+
    '<span class="u-text"><span class="badge">'+esc(s.races.ultraBadge)+'</span>'+
    '<span class="km">170<small> km</small></span><h3>'+esc(s.races.ultraName)+"</h3><p>"+esc(s.races.ultraText)+"</p>"+
    '<span class="race-price"><b>'+esc(fmtRacePrice("170"))+"</b><span>"+esc(s.races.payShort)+"</span></span>"+
    '<span class="when">'+esc(s.races.ultraWhen)+"<span>"+esc(s.races.ultraMax)+"</span></span></span>"+
    '<img src="/images/image-10.webp" width="900" height="587" loading="lazy" decoding="async" alt="'+esc(s.races.ultraAlt)+'" /></button>';
  html+=CARD_ORDER.map(function(km){
    var c=s.races.cards[km];
    return '<button class="race" type="button" data-race="'+km+'" aria-pressed="'+(race===km)+'">'+
      '<span class="km">'+km+'<small> km</small></span><h3>'+esc(c.name)+"</h3>"+
      '<span class="race-price"><b>'+esc(fmtRacePrice(km))+"</b><span>"+esc(s.races.payShort)+"</span></span>"+
      "<p>"+esc(c.text)+"</p>"+
      '<span class="when">'+esc(c.when)+"<span>"+esc(c.max)+"</span></span></button>";
  }).join("");
  $("race-grid").innerHTML=html;
  Array.prototype.forEach.call($("race-grid").querySelectorAll("[data-race]"),function(b){
    b.addEventListener("click",function(){race=b.getAttribute("data-race");renderRaces();});
  });
  var d=s.raceDetails[race], r=ROUTES[race];
  $("race-detail").innerHTML="<div><h3>"+esc(d.title)+"</h3><p>"+esc(d.text)+"</p>"+
    '<p class="route-line">'+esc(s.races.routeLabel)+": "+esc(r.start)+" → "+esc(r.finish)+" · "+fmtDist(r.km)+" · "+fmtGain(r.gain)+"</p>"+
    '<div class="detail-actions"><button type="button" class="btn" id="detail-register">'+esc(s.races.registerThis)+"</button>"+gpxLink(race,s.races.downloadGpx)+"</div></div>"+
    '<div class="facts"><div class="fact-price"><b>'+esc(fmtRacePrice(race))+"</b><span>"+esc(s.races.priceLabel)+" · "+esc(s.races.payShort)+"</span></div>"+
    "<div><b>"+esc(d.day)+"</b><span>"+esc(s.races.facts.start)+"</span></div>"+
    "<div><b>"+RACE_META[race].time+"</b><span>"+esc(s.races.facts.time)+"</span></div>"+
    "<div><b>"+RACE_META[race].max+"</b><span>"+esc(s.races.facts.max)+"</span></div>"+
    "<div><b>"+fmtGain(r.gain,false)+"</b><span>"+esc(s.races.facts.gain)+"</span></div></div>";
  $("detail-register").addEventListener("click",function(){goToForm(race);});
}

function renderRoutes(){
  var s=t();
  $("route-list").innerHTML=ROUTE_ORDER.map(function(key){
    var r=ROUTES[key];
    return '<article class="route-row"><div class="route-km">'+key+"<small> km</small></div>"+
      '<div class="route-info"><h3>'+esc(s.raceLabels[key])+'</h3><p class="route-places">'+esc(r.places)+"</p>"+
      '<dl class="route-facts">'+
      "<div><dt>"+esc(s.routes.distance)+"</dt><dd>"+fmtDist(r.km)+"</dd></div>"+
      "<div><dt>"+esc(s.routes.gain)+"</dt><dd>"+fmtGain(r.gain)+"</dd></div>"+
      "<div><dt>"+esc(s.routes.start)+"</dt><dd>"+esc(r.start)+"</dd></div>"+
      "<div><dt>"+esc(s.routes.finish)+"</dt><dd>"+esc(r.finish)+"</dd></div></dl></div>"+
      gpxLink(key,tpl(s.routes.download,{km:key}))+"</article>";
  }).join("");
}

function renderProgram(){
  var s=t();
  $("day-tabs").setAttribute("aria-label",s.program.daysAria);
  $("day-tabs").innerHTML=DAY_ORDER.map(function(k){
    var d=s.program.days[k];
    return '<button class="tab" role="tab" id="tab-'+k+'" aria-controls="day-panel" aria-selected="'+(day===k)+'" type="button" data-day="'+k+'">'+esc(d.label)+"<small>"+esc(d.sub)+"</small></button>";
  }).join("");
  Array.prototype.forEach.call($("day-tabs").querySelectorAll("[data-day]"),function(b){
    b.addEventListener("click",function(){day=b.getAttribute("data-day");renderProgram();});
  });
  $("day-panel").setAttribute("aria-labelledby","tab-"+day);
  $("day-panel").innerHTML=s.program.days[day].rows.map(function(r){
    return '<div class="row'+(r.hot?" hot":"")+'"><time>'+esc(r.time)+"</time><p>"+esc(r.title)+(r.note?"<span>"+esc(r.note)+"</span>":"")+'</p><span class="pill">'+esc(r.pill)+"</span></div>";
  }).join("");
}

function renderPaths(){
  var s=t();
  $("paths").setAttribute("aria-label",s.participate.groupAria);
  $("paths").innerHTML=PATH_ORDER.map(function(k){
    var p=s.participate.paths[k];
    return '<button class="path" type="button" data-path="'+k+'" aria-pressed="'+(path===k)+'"><span class="num">'+esc(p.num)+"</span><h3>"+esc(p.label)+"</h3><p>"+esc(p.text)+"</p></button>";
  }).join("");
  Array.prototype.forEach.call($("paths").querySelectorAll("[data-path]"),function(b){
    b.addEventListener("click",function(){path=b.getAttribute("data-path");renderPaths();});
  });
  var p=s.participate.paths[path];
  $("path-detail").innerHTML="<h3>"+esc(p.title)+"</h3><ol>"+
    p.steps.map(function(st){return "<li><strong>"+esc(st[0])+"</strong>"+esc(st[1])+"</li>";}).join("")+"</ol>"+
    (path==="corredor"?'<a class="btn" href="#inscripcion" style="margin-top:22px">'+esc(s.participate.goForm)+"</a>":
     path==="voluntario"?'<a class="btn" href="#voluntarios" style="margin-top:22px">'+esc(s.vol.goForm)+"</a>":"");
}


function renderInfo(){
  var s=t();
  $("gear-grid").innerHTML=s.info.gearCards.map(function(c){
    return '<article class="info-card"><h3>'+esc(c[0])+'</h3><p class="sub">'+esc(c[1])+"</p><ul>"+
      c[2].map(function(item){return "<li>"+esc(item)+"</li>";}).join("")+"</ul></article>";
  }).join("");
  $("gear-note").innerHTML="<strong>"+esc(s.info.gearNoteStrong)+"</strong>"+esc(s.info.gearNote);
  $("access-grid").innerHTML=s.info.accessCards.map(function(c){
    return '<article class="info-card"><h3>'+esc(c[0])+"</h3><p>"+esc(c[1])+"</p></article>";
  }).join("");
  var openIdx=[];
  Array.prototype.forEach.call($("faq-list").querySelectorAll("details"),function(d,i){if(d.open)openIdx.push(i);});
  $("faq-list").innerHTML=s.info.faqItems.map(function(item,i){
    return "<details"+(openIdx.indexOf(i)>=0?" open":"")+"><summary>"+esc(item[0])+"</summary><p>"+esc(item[1])+"</p></details>";
  }).join("");
}

/* Live: datos de demostración — líderes con los nombres dados por Mathys (Sarai, Alba, David, Claudia, Celia, Miguel, Tanausu, Dominico, Andres, Carmelo, Javi, Pedro, Nieves, Thomas y Mathys) y corredores internacionales ficticios detrás; tiempos inventados */
var LIVE_ORDER=["170","100","50","21","10"];
/* Recorridos proyectados sobre la imagen satelital real de Tenerife (/images/image-11.webp, viewBox 800x661) */
var LIVE_PATHS={
  "170":"M692.7,41.4 C684.5,43.1 657.8,46.3 643.6,51.8 C629.4,57.3 615.3,62.0 607.3,74.6 C599.3,87.2 612.3,117.5 595.5,127.3 C578.7,137.1 527.0,127.5 506.4,133.6 C485.8,139.7 488.5,147.9 471.8,163.6 C455.1,179.3 424.7,208.4 406.4,227.7 C388.1,247.0 375.3,263.8 361.8,279.3 C348.3,294.8 335.1,307.3 325.5,320.7 C315.9,334.1 307.1,346.8 304.5,359.9 C301.9,373.0 310.8,386.4 310.0,399.1 C309.2,411.8 301.2,425.0 300.0,436.3 C298.8,447.6 297.4,458.6 302.7,467.2 C308.0,475.8 322.7,481.4 331.8,487.9 C340.9,494.4 352.8,496.8 357.3,506.4 C361.9,516.0 367.4,535.3 359.1,545.6 C350.8,555.9 323.5,563.7 307.3,568.3 C291.1,572.9 274.8,572.0 261.8,573.4 C248.8,574.8 234.6,576.0 229.1,576.5",
  "100":"M595.5,127.3 C579.9,133.3 532.6,148.2 501.8,163.6 C471.0,178.9 434.2,200.1 410.9,219.4 C387.6,238.7 376.0,262.4 361.8,279.3 C347.6,296.2 335.1,307.3 325.5,320.7 C315.9,334.1 307.1,346.8 304.5,359.9 C301.9,373.0 310.8,386.4 310.0,399.1 C309.2,411.8 301.2,425.0 300.0,436.3 C298.8,447.6 306.0,456.9 302.7,467.2 C299.4,477.5 286.7,487.9 280.0,498.2 C273.3,508.5 269.1,519.5 262.7,529.1 C256.3,538.7 247.4,548.0 241.8,555.9 C236.2,563.8 231.2,573.1 229.1,576.5",
  "50":"M141.8,317.6 C137.9,317.1 123.4,309.2 118.2,314.5 C113.0,319.8 111.4,339.1 110.9,349.6 C110.5,360.1 112.5,368.2 115.5,377.5 C118.5,386.8 124.4,397.2 129.1,405.3 C133.8,413.4 136.0,417.4 143.6,426.0 C151.2,434.6 164.8,446.9 174.5,456.9 C184.2,466.9 193.6,477.9 201.8,485.8 C210.0,493.7 216.3,498.9 223.6,504.4 C230.9,509.9 239.0,514.7 245.5,518.8 C252.0,522.9 263.3,522.9 262.7,529.1 C262.1,535.3 247.4,548.0 241.8,555.9 C236.2,563.8 231.2,573.1 229.1,576.5",
  "21":"M229.1,576.5 C234.6,573.8 252.2,565.7 261.8,560.0 C271.4,554.3 283.7,547.3 286.4,542.5 C289.1,537.7 282.1,533.4 278.2,531.2 C274.2,529.0 268.1,526.7 262.7,529.1 C257.2,531.5 250.2,539.8 245.5,545.6 C240.8,551.5 237.2,559.1 234.5,564.2 C231.8,569.4 230.0,574.5 229.1,576.5",
  "10":"M229.1,576.5 C227.0,575.0 219.4,571.2 216.4,567.3 C213.4,563.3 212.0,557.4 210.9,552.8 C209.8,548.1 207.6,540.2 210.0,539.4 C212.4,538.5 221.7,543.6 225.5,547.7 C229.3,551.8 232.1,559.4 232.7,564.2 C233.3,569.0 229.7,574.5 229.1,576.5"
};
var LIVE_CP_XY={
  "170":[[692.7,41.4],[595.5,127.3],[406.4,227.7],[304.5,359.9],[302.7,467.2],[357.3,506.4],[229.1,576.5]],
  "100":[[595.5,127.3],[304.5,359.9],[302.7,467.2],[262.7,529.1],[229.1,576.5]],
  "50":[[141.8,317.6],[118.2,314.5],[223.6,504.4],[262.7,529.1],[229.1,576.5]],
  "21":[[229.1,576.5],[286.4,542.5],[262.7,529.1],[229.1,576.5]],
  "10":[[229.1,576.5],[216.4,567.3],[210.0,539.4],[229.1,576.5]]
};
var LIVE={
  "170":{cps:[["Anaga",0],["La Laguna",38],["La Orotava",72],["Teide",108],["Vilaflor",138],["Granadilla",155],["FINISH",170]],runners:[
    [1701,"Mathys",5,0.95,"—",["3:48:12","7:12:40","11:05:18","14:02:51","15:58:07"],"🇫🇷 FRA"],
    [1702,"Tanausu",5,0.933,"+9:03",["3:50:03","7:16:19","11:10:45","14:10:06","16:07:10"],"🇪🇸 ESP"],
    [1703,"Carmelo",5,0.916,"+18:12",["3:52:00","7:20:04","11:16:18","14:17:27","16:16:19"],"🇪🇸 ESP"],
    [1704,"Jonas Weber",5,0.899,"+27:27",["3:54:03","7:23:55","11:21:57","14:24:54","16:25:34"],"🇩🇪 GER"],
    [1705,"Pierre Lambert",5,0.882,"+36:48",["3:56:12","7:27:52","11:27:42","14:32:27","16:34:55"],"🇫🇷 FRA"],
    [1706,"Sofia Marino",5,0.865,"+46:15",["3:58:27","7:31:55","11:33:33","14:40:06","16:44:22"],"🇮🇹 ITA"],
    [1707,"Yuki Tanaka",4,0.848,"+55:48",["4:00:48","7:36:04","11:39:30","14:47:51"],"🇯🇵 JPN"],
    [1708,"Yasmine El Amrani",4,0.831,"+65:27",["4:03:15","7:40:19","11:45:33","14:55:42"],"🇲🇦 MAR"],
    [1709,"Emily Carter",4,0.814,"+75:12",["4:05:48","7:44:40","11:51:42","15:03:39"],"🇺🇸 USA"],
    [1710,"Oliver Smith",4,0.797,"+85:03",["4:08:27","7:49:07","11:57:57","15:11:42"],"🇬🇧 GBR"]
  ]},
  "100":{cps:[["La Laguna",0],["Teide",42],["Vilaflor",72],["Arona",88],["FINISH",100]],runners:[
    [1001,"David",3,0.92,"—",["5:12:08","9:04:37","11:18:52"],"🇪🇸 ESP"],
    [1002,"Miguel",3,0.898,"+6:43",["5:14:24","9:09:07","11:25:35"],"🇪🇸 ESP"],
    [1003,"Pedro",3,0.876,"+13:32",["5:16:47","9:13:42","11:32:24"],"🇪🇸 ESP"],
    [1004,"Hugo Perrin",3,0.854,"+20:27",["5:19:15","9:18:24","11:39:19"],"🇫🇷 FRA"],
    [1005,"Nina Fischer",3,0.832,"+27:28",["5:21:49","9:23:12","11:46:20"],"🇩🇪 GER"],
    [1006,"Marco Rossi",2,0.81,"+34:35",["5:24:30","9:28:05"],"🇮🇹 ITA"],
    [1007,"Aiko Sato",2,0.788,"+41:48",["5:27:16","9:33:05"],"🇯🇵 JPN"],
    [1008,"Liam O'Connor",2,0.766,"+49:07",["5:30:08","9:38:11"],"🇮🇪 IRL"],
    [1009,"Grace Thompson",2,0.744,"+56:32",["5:33:07","9:43:22"],"🇦🇺 AUS"],
    [1010,"Lars Johansson",2,0.722,"+64:03",["5:36:11","9:48:40"],"🇸🇪 SWE"]
  ]},
  "50":{cps:[["Santiago del Teide",0],["Masca",14],["Adeje",34],["Arona",44],["FINISH",50]],runners:[
    [501,"Sarai",3,0.93,"—",["1:38:24","3:41:07","4:52:31"],"🇪🇸 ESP"],
    [502,"Claudia",3,0.906,"+4:23",["1:39:54","3:44:03","4:56:54"],"🇪🇸 ESP"],
    [503,"Andres",3,0.882,"+8:52",["1:41:29","3:47:06","5:01:23"],"🇪🇸 ESP"],
    [504,"Louis Martin",3,0.858,"+13:27",["1:43:11","3:50:14","5:05:58"],"🇫🇷 FRA"],
    [505,"Emma Schneider",3,0.834,"+18:08",["1:44:59","3:53:28","5:10:39"],"🇨🇭 SUI"],
    [506,"Giulia Romano",2,0.81,"+22:55",["1:46:52","3:56:49"],"🇮🇹 ITA"],
    [507,"Noah Williams",2,0.786,"+27:48",["1:48:52","4:00:15"],"🇺🇸 USA"],
    [508,"Fatima Benali",2,0.762,"+32:47",["1:50:58","4:03:47"],"🇲🇦 MAR"],
    [509,"Lucas Silva",2,0.738,"+37:52",["1:53:09","4:07:26"],"🇧🇷 BRA"],
    [510,"Freya Nielsen",2,0.714,"+43:03",["1:55:27","4:11:10"],"🇩🇰 DEN"]
  ]},
  "21":{cps:[["Los Cristianos",0],["Valle San Lorenzo",9],["Arona",16],["FINISH",21]],runners:[
    [2101,"Alba",3,0.99,"—",["0:47:19","1:24:52","1:51:36"],"🇪🇸 ESP"],
    [2102,"Celia",3,0.972,"+2:43",["0:48:15","1:26:42","1:54:19"],"🇪🇸 ESP"],
    [2103,"Javi",3,0.954,"+5:32",["0:49:18","1:28:37","1:57:08"],"🇪🇸 ESP"],
    [2104,"Mia Laurent",3,0.936,"+8:27",["0:50:26","1:30:39","2:00:03"],"🇧🇪 BEL"],
    [2105,"Noah Braun",2,0.918,"+11:28",["0:51:40","1:32:47"],"🇩🇪 GER"],
    [2106,"Isla Campbell",2,0.9,"+14:35",["0:53:01","1:35:00"],"🇬🇧 GBR"],
    [2107,"Kenji Nakamura",2,0.882,"+17:48",["0:54:27","1:37:20"],"🇯🇵 JPN"],
    [2108,"Camila Torres",2,0.864,"+21:07",["0:55:59","1:39:46"],"🇲🇽 MEX"],
    [2109,"Elin Karlsson",1,0.846,"+24:32",["0:57:38"],"🇸🇪 SWE"],
    [2110,"Mateusz Nowak",1,0.828,"+28:03",["0:59:22"],"🇵🇱 POL"]
  ]},
  "10":{cps:[["Los Cristianos",0],["Playa de las Américas",4],["Costa Adeje",7],["FINISH",10]],runners:[
    [101,"Nieves",3,0.99,"—",["0:19:42","0:34:18","0:48:57"],"🇪🇸 ESP"],
    [102,"Thomas",3,0.97,"+1:18",["0:20:10","0:35:11","0:50:15"],"🇪🇸 ESP"],
    [103,"Dominico",3,0.95,"+2:42",["0:20:44","0:36:10","0:51:39"],"🇪🇸 ESP"],
    [104,"Tom Becker",3,0.93,"+4:12",["0:21:24","0:37:15","0:53:09"],"🇩🇪 GER"],
    [105,"Sara Lindqvist",3,0.91,"+5:48",["0:22:10","0:38:26","0:54:45"],"🇸🇪 SWE"],
    [106,"Adam Novak",2,0.89,"+7:30",["0:23:02","0:39:43"],"🇨🇿 CZE"],
    [107,"Chloé Petit",2,0.87,"+9:18",["0:24:00","0:41:06"],"🇫🇷 FRA"],
    [108,"Ethan Miller",2,0.85,"+11:12",["0:25:04","0:42:35"],"🇨🇦 CAN"],
    [109,"Amara Diallo",2,0.83,"+13:12",["0:26:14","0:44:10"],"🇸🇳 SEN"],
    [110,"Ivan Petrov",2,0.81,"+15:18",["0:27:30","0:45:51"],"🇧🇬 BUL"]
  ]}
};
var liveDist="170", liveHighlight=null;
var LEADER_COLORS=["#ffb03a","#f2ead9","#ff8a3d"];
function liveCpName(s,name){return name==="FINISH"?s.live.finish+" · Los Cristianos":name;}
function liveRunnerObj(dist,r,i){return {dist:dist,pos:i+1,bib:r[0],name:r[1],cp:r[2],prog:r[3],gap:r[4],splits:r[5],country:r[6]||""};}
function liveAllRunners(){var out=[];LIVE_ORDER.forEach(function(d){LIVE[d].runners.forEach(function(r,i){out.push(liveRunnerObj(d,r,i));});});return out;}
function normSearch(v){return String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();}

function renderLive(){
  var s=t(), data=LIVE[liveDist];
  $("live-q").placeholder=s.live.searchPh;
  $("live-clear").textContent=s.live.clear;
  $("live-tabs").setAttribute("aria-label",s.live.distAria);
  $("live-tabs").innerHTML=LIVE_ORDER.map(function(d){
    return '<button class="tab" type="button" data-live-dist="'+d+'" aria-pressed="'+(liveDist===d)+'">'+d+' km</button>';
  }).join("");
  Array.prototype.forEach.call($("live-tabs").querySelectorAll("[data-live-dist]"),function(b){
    b.addEventListener("click",function(){liveDist=b.getAttribute("data-live-dist");liveHighlight=null;renderLive();});
  });
  // Mapa esquemático de Tenerife (demostración)
  var others=LIVE_ORDER.filter(function(d){return d!==liveDist;}).map(function(d){
    return '<path class="route-all" d="'+LIVE_PATHS[d]+'"/>';
  }).join("");
  var cpDots=data.cps.map(function(cp,i){
    var cls=i===0?"start-dot":(i===data.cps.length-1?"finish-dot":"cp-dot");
    var r=i===0||i===data.cps.length-1?9:6;
    var xy=LIVE_CP_XY[liveDist][i];
    return '<circle class="'+cls+'" cx="'+xy[0]+'" cy="'+xy[1]+'" r="'+r+'"><title>'+esc(liveCpName(s,cp[0])+" · km "+cp[1])+"</title></circle>";
  }).join("");
  var leaders=data.runners.slice(0,3).map(function(r,i){
    return '<circle class="leader-dot" data-frac="'+r[3]+'" r="14" fill="'+LEADER_COLORS[i]+'"/><text class="leader-num" data-frac="'+r[3]+'">'+(i+1)+"</text>";
  }).join("");
  $("live-map").innerHTML=
    '<svg viewBox="0 0 800 661" role="img" aria-label="'+esc(s.live.mapTitle+" · "+liveDist+" km")+'">'+
    '<image href="/images/image-11.webp" x="0" y="0" width="800" height="661" preserveAspectRatio="none"/>'+
    '<rect x="0" y="0" width="800" height="661" fill="rgba(10,15,13,.14)"/>'+
    others+'<path class="route-case" d="'+LIVE_PATHS[liveDist]+'"/><path class="route-sel" id="live-route" d="'+LIVE_PATHS[liveDist]+'"/>'+cpDots+leaders+
    '<text class="place" x="724" y="26" text-anchor="middle">Anaga</text>'+
    '<text class="place place-small" x="656" y="170" text-anchor="middle">Santa Cruz</text>'+
    '<text class="place" x="584" y="110" text-anchor="middle">La Laguna</text>'+
    '<text class="place place-small" x="406" y="210" text-anchor="middle">La Orotava</text>'+
    '<text class="place place-teide" x="298" y="330" text-anchor="middle">▲ Teide</text>'+
    '<text class="place place-small" x="126" y="298" text-anchor="middle">Masca</text>'+
    '<text class="place place-small" x="152" y="344" text-anchor="middle">Santiago del Teide</text>'+
    '<text class="place place-small" x="316" y="462" text-anchor="start">Vilaflor</text>'+
    '<text class="place place-small" x="357" y="530" text-anchor="middle">Granadilla</text>'+
    '<text class="place place-small" x="208" y="490" text-anchor="end">Adeje</text>'+
    '<text class="place place-small" x="278" y="520" text-anchor="start">Arona</text>'+
    '<text class="place" x="229" y="608" text-anchor="middle">Los Cristianos</text>'+
    '<text class="map-ui" x="762" y="122" text-anchor="middle">N ↑</text>'+
    '<g class="map-ui"><rect x="24" y="630" width="93" height="6" fill="#fff" stroke="none"/><text x="24" y="622">0</text><text x="117" y="622" text-anchor="end">10 km</text></g>'+
    "</svg>";
  var routeEl=$("live-route");
  if(routeEl&&routeEl.getTotalLength){
    var placeLeaders=function(){
      var len=routeEl.getTotalLength();
      Array.prototype.forEach.call($("live-map").querySelectorAll("[data-frac]"),function(el){
        var pt=routeEl.getPointAtLength(len*parseFloat(el.getAttribute("data-frac")));
        if(el.tagName.toLowerCase()==="circle"){el.setAttribute("cx",pt.x);el.setAttribute("cy",pt.y);}
        else{el.setAttribute("x",pt.x);el.setAttribute("y",pt.y+1);}
      });
    };
    if(window.requestAnimationFrame)requestAnimationFrame(placeLeaders);else placeLeaders();
  }
  $("live-legend").innerHTML=data.runners.slice(0,3).map(function(r,i){
    return '<li><span class="dot" style="background:'+LEADER_COLORS[i]+'">'+(i+1)+'</span>'+esc(r[1])+' <span class="bib">'+esc(r[6]||"")+' · #'+r[0]+" · "+liveDist+" km</span></li>";
  }).join("");
  // Clasificación
  var head='<div class="stand-head"><span>'+esc(s.live.pos)+'</span><span>'+esc(s.live.runner+" · "+s.live.lastCp)+'</span><span class="sh-time">'+esc(s.live.time+" · "+s.live.gap)+"</span></div>";
  $("live-standings").innerHTML=head+data.runners.map(function(r,i){
    var cp=data.cps[r[2]], finished=r[2]===data.cps.length-1;
    return '<div class="stand-row'+(liveHighlight===r[0]?" highlight":"")+'">'+
      '<span class="stand-pos'+(i<3?" p"+(i+1):"")+'">'+(i+1)+"</span>"+
      '<span><span class="stand-name"><span class="bib">#'+r[0]+"</span> "+esc(r[1])+" "+esc(r[6]||"")+'</span>'+
      '<span class="stand-meta">'+esc(liveCpName(s,cp[0])+" · km "+cp[1])+' · <span class="stand-status">'+esc(finished?s.live.finished:s.live.running)+"</span></span></span>"+
      '<span class="stand-time"><b>'+esc(r[5][r[5].length-1])+"</b><span>"+esc(r[4])+"</span></span></div>";
  }).join("");
  renderLiveSearch();
}

function renderLiveSearch(){
  var s=t(), q=normSearch($("live-q").value), box=$("live-results");
  if(!q){box.innerHTML="";return;}
  var matches=liveAllRunners().filter(function(r){
    return String(r.bib).indexOf(q)>=0||normSearch(r.name).indexOf(q)>=0||normSearch(r.country).indexOf(q)>=0;
  }).slice(0,6);
  if(!matches.length){box.innerHTML='<p class="live-noresult">'+esc(s.live.noResults)+"</p>";return;}
  box.innerHTML=matches.map(function(r){
    var data=LIVE[r.dist], cp=data.cps[r.cp], finished=r.cp===data.cps.length-1;
    var chips=r.splits.map(function(time,i){
      var c=data.cps[i+1];
      return "<li><b>"+esc(liveCpName(s,c[0]))+"</b> · km "+c[1]+" · "+esc(time)+"</li>";
    }).join("");
    return '<article class="live-result"><div class="lr-top"><span class="lr-name">#'+r.bib+" · "+esc(r.name)+" "+esc(r.country)+'</span><span class="lr-dist">'+r.dist+" km</span></div>"+
      "<p><strong>"+esc(s.live.pos)+" "+r.pos+"</strong> · "+esc(liveCpName(s,cp[0])+" · km "+cp[1])+" · <strong>"+esc(r.splits[r.splits.length-1])+"</strong> · "+esc(s.live.gap)+" "+esc(r.gap)+" · "+esc(finished?s.live.finished:s.live.running)+"</p>"+
      "<p>"+esc(s.live.splitsTitle)+'</p><ul class="split-chips">'+chips+"</ul>"+
      '<button type="button" class="btn ghost" data-live-view="'+r.dist+'" data-live-bib="'+r.bib+'">'+esc(s.live.viewBtn)+"</button></article>";
  }).join("");
}
$("live-q").addEventListener("input",renderLiveSearch);
$("live-clear").addEventListener("click",function(){$("live-q").value="";liveHighlight=null;renderLive();$("live-q").focus();});
$("live-results").addEventListener("click",function(ev){
  var b=ev.target.closest("[data-live-view]"); if(!b)return;
  liveDist=b.getAttribute("data-live-view");
  liveHighlight=parseInt(b.getAttribute("data-live-bib"),10);
  renderLive();
  $("live-standings").scrollIntoView({behavior:"smooth",block:"center"});
});

function renderAll(){renderLangSwitch();renderStatic();renderRaces();renderRoutes();renderProgram();if(!$("view-live").hidden||location.hash==="#live")renderLive();renderPaths();renderInfo();if(!$("view-shop").hidden||location.hash==="#tienda")renderShop();}
function setLang(l){lang=l;try{window.localStorage.setItem("teide-ultra-week-lang",l);}catch(e){}clearErrors();clearVolErrors();clearShopErrors();renderAll();}

function goToForm(key){
  $("f-carrera").value=RACE_VALUES[key]; updateSubmitLabel();
  $("success").hidden=true; $("reg-form").hidden=false; lastSuccess=null;
  document.getElementById("inscripcion").scrollIntoView({behavior:"smooth"});
}
$("mini-btn").addEventListener("click",function(){goToForm("mini");});
$("f-carrera").addEventListener("change",updateSubmitLabel);
$("f-prefijo").addEventListener("change",function(){phoneCountry=this.options[this.selectedIndex].getAttribute("data-iso")||"ES";});
$("f-prefijo-contacto").addEventListener("change",function(){emPhoneCountry=this.options[this.selectedIndex].getAttribute("data-iso")||"ES";});
$("v-prefijo").addEventListener("change",function(){volPhoneCountry=this.options[this.selectedIndex].getAttribute("data-iso")||"ES";});
$("v-dia-todo").addEventListener("change",function(){
  var todo=this;
  Array.prototype.forEach.call(document.querySelectorAll("#vol-form .vol-day"),function(d){d.checked=todo.checked;});
});
Array.prototype.forEach.call(document.querySelectorAll("#vol-form .vol-day"),function(d){
  d.addEventListener("change",function(){if(!d.checked)$("v-dia-todo").checked=false;});
});

function tick(){
  var diff=Math.max(0,Date.UTC(2027,2,26,10,0,0)-Date.now());
  var pad=function(n){return (n<10?"0":"")+n;};
  $("cd-d").textContent=String(Math.floor(diff/86400000));
  $("cd-h").textContent=pad(Math.floor(diff/3600000)%24);
  $("cd-m").textContent=pad(Math.floor(diff/60000)%60);
  $("cd-s").textContent=pad(Math.floor(diff/1000)%60);
}
setInterval(tick,1000); tick();

function showErr(id,msg,input){
  var el=$(id); el.textContent=msg||""; el.hidden=!msg;
  if(input)input.setAttribute("aria-invalid",msg?"true":"false");
}
function clearErrors(){
  ["err-nombre","err-email","err-telefono","err-fecha","err-talla","err-contacto-nombre","err-contacto-telefono","err-consent","err-f-card-number","err-f-card-expiry","err-f-card-cvc","err-f-card-holder","err-f-bizum-phone"].forEach(function(id){showErr(id,"");});
  $("form-error").hidden=true;
}
function digits(v){return (v.match(/\d/g)||[]).length;}

/* Pago online seguro simulado: los campos de tarjeta no tienen atributo name,
   así que nunca viajan en el envío al servidor; solo viajan importe y estado. */
function cardBrand(d){
  if(/^4/.test(d))return "Visa";
  if(/^(5[1-5]|2[2-7])/.test(d))return "Mastercard";
  if(/^3[47]/.test(d))return "Amex";
  return "";
}
/* Métodos de pago: tarjeta, PayPal o Bizum. Solo viaja al servidor el método
   elegido (metodo_pago: Tarjeta / PayPal / Bizum), el importe y el estado;
   ningún dato de tarjeta ni número de Bizum sale de la página. */
var PAY_METHOD_VALUES={tarjeta:"Tarjeta",paypal:"PayPal",bizum:"Bizum"};
function payMethod(pfx){
  var r=document.querySelector('input[name="'+pfx+'-pay-method"]:checked');
  return r?r.value:"tarjeta";
}
function payMethodKey(value){
  return Object.keys(PAY_METHOD_VALUES).filter(function(k){return PAY_METHOD_VALUES[k]===value;})[0]||"tarjeta";
}
function payMethodName(key){return key==="tarjeta"?t().pay.methodCard:PAY_METHOD_VALUES[key];}
function payAmount(pfx){
  return pfx==="f"?fmtRacePrice(raceKeyFromValue($("f-carrera").value)):fmtPrice(cartTotal());
}
function processingLabel(pfx){
  var s=t(), m=payMethod(pfx);
  return m==="paypal"?s.pay.processingPaypal:(m==="bizum"?s.pay.processingBizum:s.pay.processing);
}
function syncPayMethod(pfx){
  var m=payMethod(pfx);
  ["tarjeta","paypal","bizum"].forEach(function(k){$(pfx+"-pay-panel-"+k).hidden=k!==m;});
  $(pfx+"-metodo-pago").value=PAY_METHOD_VALUES[m];
  ["err-"+pfx+"-card-number","err-"+pfx+"-card-expiry","err-"+pfx+"-card-cvc","err-"+pfx+"-card-holder","err-"+pfx+"-bizum-phone"].forEach(function(id){showErr(id,"");});
}
function renderPayPanels(pfx){
  var s=t(), amount=payAmount(pfx);
  var busy=pfx==="f"?submitting:(shopSubmitting||!cart.length);
  $(pfx+"-paypal-text").textContent=tpl(s.pay.paypalText,{amount:amount});
  $(pfx+"-bizum-text").textContent=tpl(s.pay.bizumText,{amount:amount});
  $(pfx+"-paypal-btn").innerHTML=esc(tpl(s.pay.paypalBtn,{amount:amount})).replace("PayPal",'<span class="paypal-word">PayPal</span>');
  $(pfx+"-bizum-btn").innerHTML=esc(tpl(s.pay.bizumBtn,{amount:amount})).replace("Bizum",'<span class="bizum-word">Bizum</span>');
  $(pfx+"-paypal-btn").disabled=busy;
  $(pfx+"-bizum-btn").disabled=busy;
  $(pfx+"-metodo-pago").value=PAY_METHOD_VALUES[payMethod(pfx)];
}
function bizumDigits(v){
  var d=String(v||"").replace(/\D/g,"");
  if(d.indexOf("0034")===0&&d.length===13)d=d.slice(4);
  else if(d.indexOf("34")===0&&d.length===11)d=d.slice(2);
  return d;
}
function setupPayment(pfx){
  var num=$(pfx+"-card-number"), exp=$(pfx+"-card-expiry"), cvc=$(pfx+"-card-cvc"), bizum=$(pfx+"-bizum-phone");
  num.addEventListener("input",function(){
    var d=num.value.replace(/\D/g,"").slice(0,16);
    num.value=d.replace(/(\d{4})(?=\d)/g,"$1 ");
    $(pfx+"-card-brand").textContent=cardBrand(d);
  });
  exp.addEventListener("input",function(){
    var d=exp.value.replace(/\D/g,"").slice(0,4);
    exp.value=d.length>2?d.slice(0,2)+"/"+d.slice(2):d;
  });
  cvc.addEventListener("input",function(){cvc.value=cvc.value.replace(/\D/g,"").slice(0,4);});
  bizum.addEventListener("input",function(){
    var d=bizumDigits(bizum.value).slice(0,9);
    bizum.value=d.replace(/(\d{3})(?=\d)/g,"$1 ");
  });
  Array.prototype.forEach.call(document.querySelectorAll('input[name="'+pfx+'-pay-method"]'),function(r){
    r.addEventListener("change",function(){
      syncPayMethod(pfx);
      if(pfx==="f")updateSubmitLabel();else updateShopSubmitLabel();
    });
  });
}
setupPayment("f"); setupPayment("s");
function validatePayment(pfx,check){
  var s=t(), method=payMethod(pfx);
  if(method==="bizum"){
    var phone=$(pfx+"-bizum-phone");
    check(/^[67]\d{8}$/.test(bizumDigits(phone.value)),"err-"+pfx+"-bizum-phone",s.pay.errors.bizum,phone);
    return;
  }
  if(method==="paypal")return;
  var num=$(pfx+"-card-number"), exp=$(pfx+"-card-expiry"), cvc=$(pfx+"-card-cvc"), holder=$(pfx+"-card-holder");
  var d=num.value.replace(/\D/g,"");
  check(d.length>=15&&d.length<=16,"err-"+pfx+"-card-number",s.pay.errors.number,num);
  var m=exp.value.match(/^(\d{2})\/(\d{2})$/), expOk=false;
  if(m){
    var mm=parseInt(m[1],10), yy=2000+parseInt(m[2],10), now=new Date();
    expOk=mm>=1&&mm<=12&&(yy>now.getFullYear()||(yy===now.getFullYear()&&mm>=now.getMonth()+1));
  }
  check(expOk,"err-"+pfx+"-card-expiry",s.pay.errors.expiry,exp);
  check(/^\d{3,4}$/.test(cvc.value.trim()),"err-"+pfx+"-card-cvc",s.pay.errors.cvc,cvc);
  check(holder.value.trim().length>=3,"err-"+pfx+"-card-holder",s.pay.errors.holder,holder);
}
function clearCardFields(pfx){
  ["card-number","card-expiry","card-cvc","card-holder","bizum-phone"].forEach(function(k){$(pfx+"-"+k).value="";});
  $(pfx+"-card-brand").textContent="";
}
function stripCardData(data){
  Object.keys(data).forEach(function(k){if(/tarjeta|card|cvc|bizum|paypal|pay-method/i.test(k))delete data[k];});
  return data;
}

function validate(){
  var s=t(), ok=true, first=null;
  function check(cond,id,msg,input){showErr(id,cond?"":msg,input);if(!cond){ok=false;if(!first)first=input||$(id);}}
  var nombre=$("f-nombre"),email=$("f-email"),tel=$("f-telefono"),fecha=$("f-fecha"),contactoNombre=$("f-contacto-nombre"),contactoTel=$("f-contacto-telefono");
  check(nombre.value.trim().length>=3,"err-nombre",s.errors.fullName,nombre);
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),"err-email",s.errors.email,email);
  check(validPhone($("f-prefijo").value,tel.value),"err-telefono",s.errors.phone,tel);
  if(!fecha.value)check(false,"err-fecha",s.errors.birth,fecha);
  else check(new Date(fecha.value+"T00:00:00")<new Date(),"err-fecha",s.errors.birthPast,fecha);
  var size=document.querySelector('#reg-form input[name="talla_camiseta"]:checked');
  check(!!size,"err-talla",s.errors.size,null);
  check(contactoNombre.value.trim().length>=3,"err-contacto-nombre",s.errors.emName,contactoNombre);
  check(validPhone($("f-prefijo-contacto").value,contactoTel.value),"err-contacto-telefono",s.errors.emPhone,contactoTel);
  validatePayment("f",check);
  check($("f-consent").checked,"err-consent",s.errors.consent,$("f-consent"));
  if(first&&first.focus)first.focus();
  return ok;
}

function renderSuccess(data){
  var s=t();
  var raceKey=Object.keys(RACE_VALUES).filter(function(k){return RACE_VALUES[k]===data.carrera;})[0]||"10";
  $("success").innerHTML='<p class="kicker" style="color:#b7e39a">'+esc(s.success.kicker)+"</p>"+
    "<h3>"+esc(tpl(s.success.greeting,{name:data.nombre.trim().split(" ")[0]}))+"</h3>"+
    "<p>"+esc(s.success.textA)+"<strong>"+esc(data.talla_camiseta)+"</strong>"+esc(s.success.textB)+"</p>"+
    "<p><strong>"+esc(tpl(raceKey==="mini"?s.success.paymentFree:s.success.paymentText,{amount:fmtRacePrice(raceKey),method:s.pay.paidPhrase[payMethodKey(data.metodo_pago)]}))+"</strong></p>"+
    "<dl><dt>"+esc(s.success.name)+"</dt><dd>"+esc(data.nombre)+"</dd>"+
    "<dt>"+esc(s.success.race)+"</dt><dd>"+esc(s.raceLabels[raceKey])+"</dd>"+
    "<dt>"+esc(s.success.payment)+"</dt><dd>"+esc(fmtRacePrice(raceKey)+" · "+payMethodName(payMethodKey(data.metodo_pago)))+"</dd>"+
    "<dt>"+esc(s.success.size)+"</dt><dd>"+esc(data.talla_camiseta)+"</dd>"+
    "<dt>"+esc(s.success.email)+"</dt><dd>"+esc(data.email)+"</dd></dl>"+
    '<button type="button" class="btn ghost" id="again-btn">'+esc(s.success.again)+"</button>";
  $("again-btn").addEventListener("click",function(){
    lastSuccess=null; $("success").hidden=true;
    var f=$("reg-form"); f.reset(); phoneCountry="ES"; emPhoneCountry="ES"; renderDialSelects(); f.hidden=false; clearErrors(); syncPayMethod("f"); updateSubmitLabel();
  });
}

$("reg-form").addEventListener("submit",function(ev){
  ev.preventDefault();
  if(submitting)return;
  clearErrors();
  if(!validate())return;
  var form=ev.target;
  var data={};
  new FormData(form).forEach(function(v,k){data[k]=v;});
  data.telefono=completePhone(data.prefijo_telefono,data.telefono);
  data.telefono_completo=data.telefono;
  data.telefono_contacto_emergencia=completePhone(data.prefijo_contacto_emergencia,data.telefono_contacto_emergencia);
  data.contacto_emergencia=data.contacto_emergencia_nombre+" · "+data.telefono_contacto_emergencia;
  data.metodo_pago=PAY_METHOD_VALUES[payMethod("f")];
  data.estado_pago="Pagado online";
  delete data["f-pay-method"];
  stripCardData(data);
  submitting=true; updateSubmitLabel();
  new Promise(function(resolve){setTimeout(resolve,900);}).then(function(){
    clearCardFields("f");
    return fetch("/api/inscripciones",{
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams(data).toString()
    });
  }).then(function(res){
    if(!res.ok)throw new Error("HTTP "+res.status);
    lastSuccess=data;
    form.hidden=true;
    renderSuccess(data);
    $("success").hidden=false;
    $("success").scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(){
    $("form-error-text").textContent=t().form.failure;
    $("form-error").hidden=false;
    $("form-error").scrollIntoView({behavior:"smooth",block:"center"});
  }).then(function(){submitting=false;updateSubmitLabel();});
});

function clearVolErrors(){
  ["err-v-nombre","err-v-email","err-v-telefono","err-v-fecha","err-v-talla","err-v-disponibilidad","err-v-idiomas","err-v-consent"].forEach(function(id){showErr(id,"");});
  $("vol-form-error").hidden=true;
}

function validateVol(){
  var s=t(), ok=true, first=null;
  function check(cond,id,msg,input){showErr(id,cond?"":msg,input);if(!cond){ok=false;if(!first)first=input||$(id);}}
  var nombre=$("v-nombre"),email=$("v-email"),tel=$("v-telefono"),fecha=$("v-fecha"),idiomas=$("v-idiomas");
  check(nombre.value.trim().length>=3,"err-v-nombre",s.errors.fullName,nombre);
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),"err-v-email",s.errors.email,email);
  check(validPhone($("v-prefijo").value,tel.value),"err-v-telefono",s.errors.phone,tel);
  if(!fecha.value)check(false,"err-v-fecha",s.errors.birth,fecha);
  else check(new Date(fecha.value+"T00:00:00")<new Date(),"err-v-fecha",s.errors.birthPast,fecha);
  var size=document.querySelector('#vol-form input[name="talla_camiseta"]:checked');
  check(!!size,"err-v-talla",s.errors.size,null);
  var days=document.querySelectorAll('#vol-form input[name="disponibilidad"]:checked');
  check(days.length>0,"err-v-disponibilidad",s.vol.errors.availability,null);
  check(idiomas.value.trim().length>=2,"err-v-idiomas",s.vol.errors.languages,idiomas);
  check($("v-consent").checked,"err-v-consent",s.errors.consent,$("v-consent"));
  if(first&&first.focus)first.focus();
  return ok;
}

function renderVolSuccess(data){
  var s=t();
  var daysLabel=data.disponibilidad.split(", ").map(function(v){
    var i=VOL_DAY_VALUES.indexOf(v); return i>=0?s.vol.days[i]:v;
  }).join(" · ");
  var areaIdx=VOL_AREA_VALUES.indexOf(data.area_preferida);
  var areaLabel=areaIdx>=0?s.vol.areas[areaIdx]:data.area_preferida;
  $("vol-success").innerHTML='<p class="kicker" style="color:#b7e39a">'+esc(s.vol.success.kicker)+"</p>"+
    "<h3>"+esc(tpl(s.vol.success.greeting,{name:data.nombre.trim().split(" ")[0]}))+"</h3>"+
    "<p>"+esc(s.vol.success.textA)+"<strong>"+esc(data.talla_camiseta)+"</strong>"+esc(s.vol.success.textB)+"</p>"+
    "<dl><dt>"+esc(s.vol.success.name)+"</dt><dd>"+esc(data.nombre)+"</dd>"+
    "<dt>"+esc(s.vol.success.availability)+"</dt><dd>"+esc(daysLabel)+"</dd>"+
    "<dt>"+esc(s.vol.success.area)+"</dt><dd>"+esc(areaLabel)+"</dd>"+
    "<dt>"+esc(s.vol.success.size)+"</dt><dd>"+esc(data.talla_camiseta)+"</dd>"+
    "<dt>"+esc(s.vol.success.email)+"</dt><dd>"+esc(data.email)+"</dd></dl>"+
    '<button type="button" class="btn ghost" id="vol-again-btn">'+esc(s.vol.success.again)+"</button>";
  $("vol-again-btn").addEventListener("click",function(){
    lastVolSuccess=null; $("vol-success").hidden=true;
    var f=$("vol-form"); f.reset(); volPhoneCountry="ES"; renderDialSelects(); f.hidden=false; clearVolErrors(); updateVolSubmitLabel();
  });
}

$("vol-form").addEventListener("submit",function(ev){
  ev.preventDefault();
  if(volSubmitting)return;
  clearVolErrors();
  if(!validateVol())return;
  var form=ev.target;
  var fd=new FormData(form);
  var data={};
  fd.forEach(function(v,k){data[k]=v;});
  data.disponibilidad=fd.getAll("disponibilidad").join(", ");
  data.telefono=completePhone(data.prefijo_telefono,data.telefono);
  volSubmitting=true; updateVolSubmitLabel();
  fetch("/api/voluntarios",{
    method:"POST",
    headers:{"Content-Type":"application/x-www-form-urlencoded"},
    body:new URLSearchParams(data).toString()
  }).then(function(res){
    if(!res.ok)throw new Error("HTTP "+res.status);
    lastVolSuccess=data;
    form.hidden=true;
    renderVolSuccess(data);
    $("vol-success").hidden=false;
    $("vol-success").scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(){
    $("vol-form-error-text").textContent=t().form.failure;
    $("vol-form-error").hidden=false;
    $("vol-form-error").scrollIntoView({behavior:"smooth",block:"center"});
  }).then(function(){volSubmitting=false;updateVolSubmitLabel();});
});


/* Tienda supporter */
var SHOP_SIZES=["XS","S","M","L","XL","XXL"];
var SHOP_PRODUCTS=[
  {key:"hoodie",w:640,h:800,price:39,img:"/images/image-12.webp",sizes:SHOP_SIZES},
  {key:"tee",w:640,h:800,price:25,img:"/images/image-13.webp",sizes:SHOP_SIZES},
  {key:"cap",w:640,h:640,price:20,img:"/images/image-14.webp",sizes:null},
  {key:"buff",w:640,h:800,price:12,img:"/images/image-15.webp",sizes:null},
  {key:"bag",w:640,h:640,price:15,img:"/images/image-16.webp",sizes:null},
  {key:"bottle",w:720,h:900,price:14,img:"/images/image-17.webp",sizes:null},
  {key:"socks",w:720,h:900,price:12,img:"/images/image-18.webp",sizes:["S","M","L"]},
  {key:"mug",w:720,h:900,price:12,img:"/images/image-19.webp",sizes:null},
  {key:"poster",w:720,h:900,price:10,img:"/images/image-20.webp",sizes:null},
  {key:"belt",w:800,h:600,price:10,img:"/images/image-21.webp",sizes:null},
  {key:"towel",w:720,h:900,price:15,img:"/images/image-22.webp",sizes:null},
  {key:"magnet",w:720,h:900,price:5,img:"/images/image-23.webp",sizes:null}
];
var SHOP_PACKS=[
  {key:"pack-trail",price:35,was:41,items:["bag","bottle","buff"],sizedItem:null},
  {key:"pack-supporter",price:49,was:59,items:["hoodie","cap"],sizedItem:"hoodie"},
  {key:"pack-village",price:49,was:59,items:["tee","cap","bottle"],sizedItem:"tee"},
  {key:"pack-village-premium",price:65,was:78,items:["hoodie","tee","bottle"],sizedItems:["hoodie","tee"]}
];
var PICKUP_VALUES=["Viernes 26 de marzo","Sábado 27 de marzo","Domingo 28 de marzo"];
var shopSel={};
SHOP_PRODUCTS.concat(SHOP_PACKS).forEach(function(it){shopSel[it.key]={size:"",sizes:{},qty:1};});
var cart=[], addedKey="", sizeErrorKey="", addedTimer=null;

function shopProduct(key){return SHOP_PRODUCTS.filter(function(p){return p.key===key;})[0];}
function shopPack(key){return SHOP_PACKS.filter(function(p){return p.key===key;})[0];}
function shopItem(key){return shopProduct(key)||shopPack(key);}
function itemSizes(item){if(item.sizes)return item.sizes;if(item.sizedItem)return shopProduct(item.sizedItem).sizes;return null;}
function itemName(s,key){
  var pack=shopPack(key);
  if(pack)return s.shop.packs[SHOP_PACKS.indexOf(pack)][0];
  return s.shop.products[SHOP_PRODUCTS.indexOf(shopProduct(key))][0];
}
function packContents(s,pack){return pack.items.map(function(k){return itemName(s,k);}).join(" + ");}
function lineSizeParts(s,l){
  var pack=shopPack(l.key);
  if(pack&&pack.sizedItems&&l.sizes)return pack.sizedItems.filter(function(k){return l.sizes[k];}).map(function(k){return itemName(s,k)+" · "+tpl(s.shop.sizeLine,{size:l.sizes[k]});});
  return l.size?[tpl(s.shop.sizeLine,{size:l.size})]:[];
}
function cartTotal(){return cart.reduce(function(sum,l){return sum+shopItem(l.key).price*l.qty;},0);}
function fmtPrice(n){return n+" €";}

function sizeHtml(s,item,name){
  var sel=shopSel[item.key];
  if(item.sizedItems){
    return item.sizedItems.map(function(k){
      var sizes=shopProduct(k).sizes, label=s.shop.size+" · "+itemName(s,k);
      return '<div><span class="p-label">'+esc(label)+'</span><div class="size-row" role="group" aria-label="'+esc(label+" · "+name)+'" style="margin-top:8px">'+
        sizes.map(function(z){return '<button type="button" class="size-btn" data-size="'+z+'" data-key="'+item.key+'" data-sized-item="'+k+'" aria-pressed="'+(sel.sizes[k]===z)+'">'+z+"</button>";}).join("")+"</div></div>";
    }).join("")+(sizeErrorKey===item.key?'<p class="p-err">'+esc(s.shop.chooseSize)+"</p>":"");
  }
  var sizes=itemSizes(item);
  if(!sizes)return item.items?"":'<div><span class="p-label">'+esc(s.shop.oneSize)+"</span></div>";
  var label=item.sizedItem?s.shop.size+" · "+itemName(s,item.sizedItem):s.shop.size;
  return '<div><span class="p-label">'+esc(label)+'</span><div class="size-row" role="group" aria-label="'+esc(label+" · "+name)+'" style="margin-top:8px">'+
    sizes.map(function(z){return '<button type="button" class="size-btn" data-size="'+z+'" data-key="'+item.key+'" aria-pressed="'+(sel.size===z)+'">'+z+"</button>";}).join("")+"</div>"+
    (sizeErrorKey===item.key?'<p class="p-err" style="margin-top:8px">'+esc(s.shop.chooseSize)+"</p>":"")+"</div>";
}
function actionsHtml(s,item,name){
  var sel=shopSel[item.key];
  return '<div class="p-actions"><span class="qty" role="group" aria-label="'+esc(s.shop.qty+" · "+name)+'">'+
    '<button type="button" class="qty-btn" data-qty="-1" data-key="'+item.key+'" aria-label="'+esc(s.shop.qty+" − · "+name)+'">−</button>'+
    '<span class="qty-val">'+sel.qty+"</span>"+
    '<button type="button" class="qty-btn" data-qty="1" data-key="'+item.key+'" aria-label="'+esc(s.shop.qty+" + · "+name)+'">+</button></span>'+
    '<button type="button" class="btn add-btn'+(addedKey===item.key?" added":"")+'" data-add="'+item.key+'">'+esc(addedKey===item.key?s.shop.added:s.shop.add+" · "+fmtPrice(item.price*sel.qty))+"</button></div>";
}

function renderShop(){
  var s=t();
  $("shop-grid").innerHTML=SHOP_PRODUCTS.map(function(p,i){
    var info=s.shop.products[i];
    return '<article class="product"><img src="'+p.img+'" alt="'+esc(info[2])+'" loading="lazy" decoding="async" width="'+p.w+'" height="'+p.h+'" />'+
      '<div class="p-body"><div class="p-top"><h3>'+esc(info[0])+'</h3><span class="p-price">'+fmtPrice(p.price)+"</span></div>"+
      '<p class="p-desc">'+esc(info[1])+"</p>"+sizeHtml(s,p,info[0])+actionsHtml(s,p,info[0])+
      "</div></article>";
  }).join("");
  $("pack-grid").innerHTML=SHOP_PACKS.map(function(pack,i){
    var info=s.shop.packs[i];
    var thumbs=pack.items.map(function(k){
      var prod=shopProduct(k), pi=SHOP_PRODUCTS.indexOf(prod);
      return '<img src="'+prod.img+'" alt="'+esc(s.shop.products[pi][2])+'" loading="lazy" decoding="async" width="'+prod.w+'" height="'+prod.h+'" />';
    }).join("");
    var contents='<ul class="pack-contents">'+pack.items.map(function(k){
      var prod=shopProduct(k);
      return "<li>"+esc(itemName(s,k))+" · "+fmtPrice(prod.price)+"</li>";
    }).join("")+"</ul>";
    return '<article class="pack"><div class="pack-thumbs">'+thumbs+"</div>"+
      '<div class="p-body"><div class="p-top"><h3>'+esc(info[0])+"</h3></div>"+
      '<div class="pack-price-row"><span class="p-was">'+fmtPrice(pack.was)+'</span><span class="p-price">'+fmtPrice(pack.price)+'</span>'+
      '<span class="p-save">'+esc(tpl(s.shop.save,{n:pack.was-pack.price}))+"</span></div>"+
      '<p class="p-desc">'+esc(info[1])+"</p>"+contents+sizeHtml(s,pack,info[0])+actionsHtml(s,pack,info[0])+
      "</div></article>";
  }).join("");
  // Resumen del carrito
  if(!cart.length){
    $("cart-summary").innerHTML='<p class="cart-empty">'+esc(s.shop.cartEmpty)+"</p>"+
      '<div class="cart-total"><span>'+esc(s.shop.total)+"</span><b>"+fmtPrice(0)+"</b></div>"+
      '<p class="cart-note">'+esc(s.shop.pickupNote)+"</p>";
  }else{
    $("cart-summary").innerHTML=cart.map(function(l,idx){
      var item=shopItem(l.key), pack=shopPack(l.key), name=itemName(s,l.key);
      var parts=[];
      if(pack)parts.push(packContents(s,pack));
      parts=parts.concat(lineSizeParts(s,l));
      parts.push("× "+l.qty);
      return '<div class="cart-line"><div><span class="cl-name">'+esc(name)+'</span><span class="cl-meta">'+esc(parts.join(" · "))+"</span></div>"+
        '<span class="cl-price">'+fmtPrice(item.price*l.qty)+"</span>"+
        '<button type="button" class="cl-remove" data-remove="'+idx+'" aria-label="'+esc(s.shop.remove+" · "+name)+'">×</button></div>';
    }).join("")+
    '<div class="cart-total"><span>'+esc(s.shop.total)+"</span><b>"+fmtPrice(cartTotal())+"</b></div>"+
    '<p class="cart-note">'+esc(s.shop.pickupNote)+"</p>";
  }
  // Campos ocultos para el servidor: artículos en español para la organización
  $("s-articulos").value=cart.map(function(l){
    var item=shopItem(l.key), pack=shopPack(l.key);
    var sizeText=lineSizeParts(STRINGS.es,l).join(" · ");
    return itemName(STRINGS.es,l.key)+(pack?" ("+packContents(STRINGS.es,pack)+")":"")+(sizeText?" · "+sizeText:"")+" × "+l.qty+" · "+fmtPrice(item.price*l.qty);
  }).join("\n");
  $("s-total").value=String(cartTotal());
  updateShopSubmitLabel();
}

function updateShopSubmitLabel(){
  var s=t(), btn=$("shop-submit-btn");
  btn.textContent=shopSubmitting?processingLabel("s"):(cart.length?tpl(s.pay.payShop,{amount:fmtPrice(cartTotal())}):s.shop.submit);
  btn.disabled=shopSubmitting||!cart.length;
  renderPayPanels("s");
}

function shopClick(ev){
  var sizeBtn=ev.target.closest("[data-size]"), qtyBtn=ev.target.closest("[data-qty]"), addBtn=ev.target.closest("[data-add]");
  if(sizeBtn){
    var sel0=shopSel[sizeBtn.getAttribute("data-key")], sizedItem=sizeBtn.getAttribute("data-sized-item");
    if(sizedItem)sel0.sizes[sizedItem]=sizeBtn.getAttribute("data-size");
    else sel0.size=sizeBtn.getAttribute("data-size");
    if(sizeErrorKey===sizeBtn.getAttribute("data-key"))sizeErrorKey="";
    renderShop(); return;
  }
  if(qtyBtn){
    var sel=shopSel[qtyBtn.getAttribute("data-key")];
    sel.qty=Math.min(9,Math.max(1,sel.qty+parseInt(qtyBtn.getAttribute("data-qty"),10)));
    renderShop(); return;
  }
  if(addBtn){
    var key=addBtn.getAttribute("data-add"), item=shopItem(key), sel2=shopSel[key];
    if(item.sizedItems?item.sizedItems.some(function(k){return !sel2.sizes[k];}):(itemSizes(item)&&!sel2.size)){sizeErrorKey=key;renderShop();return;}
    sizeErrorKey="";
    var sizesCopy=item.sizedItems?Object.assign({},sel2.sizes):null;
    var line=cart.filter(function(l){return l.key===key&&l.size===sel2.size&&JSON.stringify(l.sizes||null)===JSON.stringify(sizesCopy);})[0];
    if(line)line.qty=Math.min(99,line.qty+sel2.qty);
    else cart.push({key:key,size:sel2.size,sizes:sizesCopy,qty:sel2.qty});
    showErr("err-s-cart","");
    addedKey=key; renderShop();
    if(addedTimer)clearTimeout(addedTimer);
    addedTimer=setTimeout(function(){addedKey="";renderShop();},1600);
  }
}
$("shop-grid").addEventListener("click",shopClick);
$("pack-grid").addEventListener("click",shopClick);
$("cart-summary").addEventListener("click",function(ev){
  var rm=ev.target.closest("[data-remove]");
  if(!rm)return;
  cart.splice(parseInt(rm.getAttribute("data-remove"),10),1);
  renderShop();
});
$("s-prefijo").addEventListener("change",function(){shopPhoneCountry=this.options[this.selectedIndex].getAttribute("data-iso")||"ES";});

function clearShopErrors(){
  ["err-s-cart","err-s-nombre","err-s-email","err-s-telefono","err-s-dia","err-s-consent","err-s-card-number","err-s-card-expiry","err-s-card-cvc","err-s-card-holder","err-s-bizum-phone"].forEach(function(id){showErr(id,"");});
  $("shop-form-error").hidden=true;
}

function validateShop(){
  var s=t(), ok=true, first=null;
  function check(cond,id,msg,input){showErr(id,cond?"":msg,input);if(!cond){ok=false;if(!first)first=input||$(id);}}
  check(cart.length>0,"err-s-cart",s.shop.errors.cart,null);
  var nombre=$("s-nombre"),email=$("s-email"),tel=$("s-telefono");
  check(nombre.value.trim().length>=3,"err-s-nombre",s.errors.fullName,nombre);
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),"err-s-email",s.errors.email,email);
  check(validPhone($("s-prefijo").value,tel.value),"err-s-telefono",s.errors.phone,tel);
  var dia=document.querySelector('#shop-form input[name="dia_recogida"]:checked');
  check(!!dia,"err-s-dia",s.shop.errors.day,null);
  validatePayment("s",check);
  check($("s-consent").checked,"err-s-consent",s.errors.consent,$("s-consent"));
  if(first&&first.focus)first.focus();
  return ok;
}

function renderShopSuccess(data){
  var s=t();
  var dayIdx=PICKUP_VALUES.indexOf(data.dia_recogida);
  var dayLabel=dayIdx>=0?s.shop.days[dayIdx]:data.dia_recogida;
  var items=data._lines.map(function(l){
    var pack=shopPack(l.key);
    var sizeText=lineSizeParts(s,l).join(" · ");
    return esc(itemName(s,l.key))+(pack?" ("+esc(packContents(s,pack))+")":"")+(sizeText?" · "+esc(sizeText):"")+" × "+l.qty;
  }).join("<br />");
  $("shop-success").innerHTML='<p class="kicker" style="color:#b7e39a">'+esc(s.shop.success.kicker)+"</p>"+
    "<h3>"+esc(tpl(s.shop.success.greeting,{name:data.nombre.trim().split(" ")[0]}))+"</h3>"+
    "<p>"+esc(tpl(s.shop.success.text,{day:dayLabel,total:fmtPrice(Number(data.total_eur)),method:s.pay.paidPhrase[payMethodKey(data.metodo_pago)]}))+"</p>"+
    "<dl><dt>"+esc(s.shop.success.items)+"</dt><dd>"+items+"</dd>"+
    "<dt>"+esc(s.shop.success.total)+"</dt><dd>"+esc(fmtPrice(Number(data.total_eur))+" · "+payMethodName(payMethodKey(data.metodo_pago)))+"</dd>"+
    "<dt>"+esc(s.shop.success.day)+"</dt><dd>"+esc(dayLabel)+"</dd>"+
    "<dt>"+esc(s.shop.success.email)+"</dt><dd>"+esc(data.email)+"</dd></dl>"+
    '<button type="button" class="btn ghost" id="shop-again-btn">'+esc(s.shop.success.again)+"</button>";
  $("shop-again-btn").addEventListener("click",function(){
    lastShopSuccess=null; cart=[]; addedKey=""; sizeErrorKey="";
    $("shop-success").hidden=true;
    var f=$("shop-form"); f.reset(); shopPhoneCountry="ES"; renderDialSelects();
    $("cart-card").hidden=false; f.hidden=false; clearShopErrors(); syncPayMethod("s"); renderShop();
  });
}

$("shop-form").addEventListener("submit",function(ev){
  ev.preventDefault();
  if(shopSubmitting)return;
  clearShopErrors();
  if(!validateShop())return;
  var form=ev.target;
  var data={};
  new FormData(form).forEach(function(v,k){data[k]=v;});
  data.telefono=completePhone(data.prefijo_telefono,data.telefono);
  data._lines=cart.map(function(l){return {key:l.key,size:l.size,sizes:l.sizes?Object.assign({},l.sizes):null,qty:l.qty};});
  data.metodo_pago=PAY_METHOD_VALUES[payMethod("s")];
  delete data["s-pay-method"];
  data.estado_pago="Pagado online";
  var payload={};
  Object.keys(data).forEach(function(k){if(k!=="_lines")payload[k]=data[k];});
  stripCardData(payload);
  shopSubmitting=true; updateShopSubmitLabel();
  new Promise(function(resolve){setTimeout(resolve,900);}).then(function(){
    clearCardFields("s");
    return fetch("/api/tienda",{
      method:"POST",
      headers:{"Content-Type":"application/x-www-form-urlencoded"},
      body:new URLSearchParams(payload).toString()
    });
  }).then(function(res){
    if(!res.ok)throw new Error("HTTP "+res.status);
    lastShopSuccess=data;
    form.hidden=true; $("cart-card").hidden=true;
    renderShopSuccess(data);
    $("shop-success").hidden=false;
    $("shop-success").scrollIntoView({behavior:"smooth",block:"center"});
  }).catch(function(){
    $("shop-form-error-text").textContent=t().form.failure;
    $("shop-form-error").hidden=false;
    $("shop-form-error").scrollIntoView({behavior:"smooth",block:"center"});
  }).then(function(){shopSubmitting=false;updateShopSubmitLabel();});
});

/* Guía de tallas internacional */
var SIZE_ROWS=[
  ["XS","44","34","34","S","84–89 cm · 33–35″","66 cm · 26″"],
  ["S","46","36","36","M","89–94 cm · 35–37″","68 cm · 26.8″"],
  ["M","48–50","38–40","38–40","L","94–99 cm · 37–39″","70 cm · 27.6″"],
  ["L","52","42","42","XL","99–104 cm · 39–41″","72 cm · 28.3″"],
  ["XL","54","44","44","XXL","104–109 cm · 41–43″","74 cm · 29.1″"],
  ["XXL","56","46","46","3XL","109–114 cm · 43–45″","76 cm · 29.9″"]
];
var SOCK_ROWS=[["S","35–38"],["M","39–42"],["L","43–46"]];
function renderSizeGuide(){
  var g=t().shop.sizeGuide;
  function table(cols,rows){
    return '<div class="sg-scroll"><table'+(cols.length>2?' class="sg-main"':"")+'><thead><tr>'+cols.map(function(c){return "<th>"+esc(c)+"</th>";}).join("")+"</tr></thead><tbody>"+
      rows.map(function(r){return "<tr><th>"+esc(r[0])+"</th>"+r.slice(1).map(function(c){return "<td>"+esc(c)+"</td>";}).join("")+"</tr>";}).join("")+
      "</tbody></table></div>";
  }
  $("sg-in").innerHTML='<div class="sg-head"><h3 id="sg-title">'+esc(g.title)+'</h3>'+
    '<button type="button" class="sg-close" id="sg-close" aria-label="'+esc(g.close)+'">×</button></div>'+
    "<p>"+esc(g.intro)+"</p>"+table(g.cols,SIZE_ROWS)+
    "<p><strong>"+esc(g.fit)+"</strong></p><p>"+esc(g.measure)+"</p>"+
    "<h4>"+esc(g.socksTitle)+"</h4>"+table(g.socksCols,SOCK_ROWS);
  $("sg-close").addEventListener("click",function(){$("size-guide").close();});
}
document.addEventListener("click",function(ev){
  var btn=ev.target.closest?ev.target.closest("[data-size-guide]"):null;
  if(!btn)return;
  renderSizeGuide();
  var d=$("size-guide");
  if(d.showModal)d.showModal();else d.setAttribute("open","");
});
$("size-guide").addEventListener("click",function(ev){
  if(ev.target===this)this.close();
});

/* Vistas: sitio principal / tienda (#tienda) / live (#live) */
function applyRoute(fromHashChange){
  var shop=location.hash==="#tienda";
  var live=location.hash==="#live";
  $("view-shop").hidden=!shop;
  $("view-live").hidden=!live;
  $("view-main").hidden=shop||live;
  document.title=shop?t().shop.pageTitle:(live?t().live.pageTitle:DEFAULT_TITLE);
  if(shop||live){
    window.scrollTo(0,0);
    if(live)renderLive();
    if(shop)renderShop();
    if(fromHashChange)$(shop?"shop-h":"live-h").focus({preventScroll:true});
  }else if(fromHashChange&&location.hash.length>1){
    var el=null;
    try{el=document.querySelector(location.hash);}catch(e){}
    if(el)el.scrollIntoView();
  }
}
window.addEventListener("hashchange",function(){applyRoute(true);});

renderAll();
applyRoute(false);
