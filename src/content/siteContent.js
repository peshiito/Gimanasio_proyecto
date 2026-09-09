// Contenido real del sitio ("relleno"). El diseño visual y las animaciones
// se resuelven aparte (Stitch); este módulo es la única fuente de verdad
// para textos, datos y estructura de cada sección.
//
// Sitio multipágina: nav y footer usan rutas ("/planes"), no anclas.
//
// Datos de ejemplo (de muestra), con ambientación Argentina — no son
// datos reales de ningún gimnasio.

export const brand = {
  name: "gimnasio.",
  legalName: "Gimnasio Buenos Aires S.R.L.",
  tagline: "Tu progreso, sin excusas.",
  foundedYear: 2017,
  city: "Buenos Aires",
};

export const contact = {
  whatsapp: {
    displayNumber: "+54 9 11 4567-8901",
    e164: "5491145678901",
    defaultMessage: "Hola! Quiero información sobre los planes de gimnasio.",
  },
  instagram: { handle: "@gimnasio.ar", url: "https://instagram.com/gimnasio.ar" },
  facebook: { handle: "Gimnasio Buenos Aires", url: "https://facebook.com/gimnasio.ar" },
  tiktok: { handle: "@gimnasio.ar", url: "https://tiktok.com/@gimnasio.ar" },
  email: "hola@gimnasio.com.ar",
  reception: [
    { days: "Lunes a Viernes", hours: "07:00 – 22:00" },
    { days: "Sábados", hours: "08:00 – 19:00" },
  ],
};

export function waLink(message = contact.whatsapp.defaultMessage) {
  return `https://wa.me/${contact.whatsapp.e164}?text=${encodeURIComponent(message)}`;
}

// Mapa del sitio: cada página real (no ancla) que va a existir.
export const sitemap = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Disciplinas", href: "/disciplinas" },
  { label: "Sedes", href: "/sedes" },
  { label: "Planes", href: "/planes" },
  { label: "Entrenadores", href: "/entrenadores" },
  { label: "Resultados", href: "/resultados" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contacto", href: "/contacto" },
  { label: "Términos y condiciones", href: "/terminos-y-condiciones" },
];

// Nav principal acotado a las páginas de "hacer" (no las de contenido/soporte
// como Resultados, Blog o FAQ, que quedan accesibles desde el footer y desde
// los links cruzados de cada página) — más limpio, más moderno.
export const nav = sitemap.filter((p) => ["/nosotros", "/disciplinas", "/sedes", "/planes", "/contacto"].includes(p.href));

export const hero = {
  eyebrow: `Gimnasio 24/7 · ${brand.city}`,
  title: "Moldea tu cuerpo ideal",
  rotatingPhrases: [
    "Tu mejor versión es aquí",
    "El cambio empieza hoy",
    "Entrena tu cuerpo, gana tu vida",
    "Supera tus límites",
    "Invertir en tu salud es ganar vida",
    "La constancia le gana a la motivación",
  ],
  description:
    "Transforma tu disciplina en resultados reales. Contamos con tecnología de punta y los mejores profesionales para acompañar tu proceso.",
  primaryCta: { label: "Quiero unirme", action: "whatsapp" },
  secondaryCta: { label: "Ver planes", href: "/planes" },
  stats: [
    { label: "Socios activos", value: "+850" },
    { label: "Instructores certificados", value: "+18" },
    { label: "Máquinas y equipos", value: "+120" },
    { label: "Años de trayectoria", value: `${new Date().getFullYear() - brand.foundedYear}` },
  ],
  // Vidriera de la home: cada bloque linkea a su página completa.
  previews: [
    { title: "Nosotros", description: "Quiénes somos y por qué entrenamos distinto.", href: "/nosotros" },
    { title: "Disciplinas", description: "10 formas de entrenar bajo un mismo techo.", href: "/disciplinas" },
    { title: "Sedes", description: "3 sedes, cada una con su propio equipamiento.", href: "/sedes" },
    { title: "Planes", description: "Básico, Full o Elite: elegís vos.", href: "/planes" },
    { title: "Resultados", description: "Lo que dicen los socios que ya lo hicieron.", href: "/resultados" },
  ],
};

export const marquee = [
  "MUSCULACIÓN",
  "FUNCIONAL",
  "CROSSFIT",
  "SPINNING",
  "YOGA",
  "BOXEO",
  "PILATES",
  "NUTRICIÓN",
  "RECUPERACIÓN",
  "ENTRENAMIENTO 1 A 1",
];

export const about = {
  eyebrow: "Nosotros",
  title: `Nacimos en ${brand.foundedYear} con una idea simple`,
  body: [
    "Sacar al entrenamiento del molde aburrido de la rutina y devolverle la intensidad. Hoy somos una comunidad de más de 850 personas que entrenan con nosotros cada semana, repartidas en 3 sedes, acompañadas por un equipo que se toma tu progreso tan en serio como vos.",
    "No creemos en las membresías que se firman y se olvidan. Creemos en el seguimiento, en medir lo que importa y en un lugar donde dan ganas de volver.",
  ],
  timeline: [
    { year: 2017, milestone: "Abrimos Sede Centro con 300 m² y una sola sala de musculación." },
    { year: 2019, milestone: "Sumamos las primeras clases grupales: funcional, spinning y yoga." },
    { year: 2020, milestone: "Abrimos Sede Norte para acercarnos a más barrios." },
    { year: 2022, milestone: "Abrimos Sede Sur y sumamos el equipo de nutrición deportiva." },
    { year: 2024, milestone: "Superamos los 850 socios activos entre las 3 sedes." },
  ],
  pillars: [
    {
      title: "Equipamiento de primer nivel",
      description:
        "Máquinas importadas, zona de pesas libres completa y área funcional equipada para cualquier objetivo.",
    },
    {
      title: "Profesionales certificados",
      description:
        "Todo nuestro staff tiene formación en Educación Física, Kinesiología o Nutrición Deportiva.",
    },
    {
      title: "Seguimiento real",
      description:
        "Evaluamos tu progreso cada 30 días: mediciones, fotos de proceso y ajuste de plan.",
    },
    {
      title: "Comunidad que empuja",
      description:
        "Desafíos mensuales, salidas grupales y un grupo activo para no entrenar nunca solo.",
    },
  ],
};

export const disciplines = [
  {
    slug: "musculacion",
    name: "Musculación y pesas libres",
    level: "Todos los niveles",
    description:
      "Zona equipada con máquinas de última generación, rack de sentadillas, poleas y más de 40 estaciones de pesas libres.",
    duration: "Libre (acceso durante todo el horario del gimnasio)",
    capacity: "Sin cupo",
    idealFor: "Quienes ya conocen la técnica básica y quieren entrenar a su ritmo.",
    availableAt: ["sede-centro", "sede-norte", "sede-sur"],
  },
  {
    slug: "funcional",
    name: "Entrenamiento funcional",
    level: "Intermedio",
    description:
      "Circuitos con kettlebells, TRX, sogas y cajones pliométricos para fuerza y resistencia real.",
    duration: "50 minutos",
    capacity: "16 personas por clase",
    idealFor: "Quienes buscan variedad y trabajar fuerza y resistencia en la misma sesión.",
    availableAt: ["sede-centro", "sede-norte", "sede-sur"],
  },
  {
    slug: "crossfit",
    name: "CrossFit / WOD",
    level: "Avanzado",
    description:
      "Entrenamiento de alta intensidad con WOD del día, coach dedicado y ranking semanal.",
    duration: "60 minutos",
    capacity: "12 personas por clase",
    idealFor: "Quienes ya tienen base de entrenamiento y buscan superarse en intensidad.",
    availableAt: ["sede-centro"],
  },
  {
    slug: "spinning",
    name: "Spinning / indoor cycling",
    level: "Todos los niveles",
    description:
      "Clases con música en vivo y bicicletas con monitor de potencia y pantalla de ranking.",
    duration: "45 minutos",
    capacity: "20 bicicletas por clase",
    idealFor: "Quienes quieren cardio intenso sin impacto en las articulaciones.",
    availableAt: ["sede-centro", "sede-norte"],
  },
  {
    slug: "yoga",
    name: "Yoga y movilidad",
    level: "Todos los niveles",
    description:
      "Recuperación activa, respiración y flexibilidad para complementar tu trabajo de fuerza.",
    duration: "50 minutos",
    capacity: "20 personas por clase",
    idealFor: "Quienes entrenan fuerte y necesitan un espacio de recuperación activa.",
    availableAt: ["sede-centro", "sede-norte", "sede-sur"],
  },
  {
    slug: "boxeo",
    name: "Boxeo y kickboxing",
    level: "Intermedio",
    description:
      "Técnica, trabajo de saco y sparring controlado con profesores federados.",
    duration: "55 minutos",
    capacity: "14 personas por clase",
    idealFor: "Quienes quieren descargar tensión y mejorar coordinación y reflejos.",
    availableAt: ["sede-centro"],
  },
  {
    slug: "pilates",
    name: "Pilates reformer",
    level: "Todos los niveles",
    description:
      "Fortalecimiento del core y corrección postural en equipos reformer.",
    duration: "50 minutos",
    capacity: "8 personas por clase",
    idealFor: "Quienes buscan trabajar postura y estabilidad, con o sin lesiones previas.",
    availableAt: ["sede-centro"],
  },
  {
    slug: "personalizado",
    name: "Entrenamiento personalizado",
    level: "1 a 1",
    description:
      "Programa 100% adaptado a tu objetivo, con seguimiento semanal de un coach exclusivo.",
    duration: "60 minutos por sesión",
    capacity: "1 a 1",
    idealFor: "Quienes quieren máxima atención o están en proceso de readaptación física.",
    availableAt: ["sede-centro", "sede-norte", "sede-sur"],
  },
  {
    slug: "nutricion",
    name: "Nutrición deportiva",
    level: "Consultas",
    description:
      "Planes alimentarios armados por nutricionistas deportivos, integrados a tu rutina de entrenamiento.",
    duration: "Consulta inicial de 40 minutos + seguimientos mensuales",
    capacity: "1 a 1",
    idealFor: "Quienes quieren que la alimentación acompañe el esfuerzo del entrenamiento.",
    availableAt: ["sede-centro", "sede-norte"],
  },
  {
    slug: "recuperacion",
    name: "Recuperación y bienestar",
    level: "Post-entreno",
    description:
      "Sauna seco, camillas de masajes deportivos y zona de estiramiento asistido.",
    duration: "Según servicio (20 a 45 minutos)",
    capacity: "Con turno previo",
    idealFor: "Quienes entrenan con frecuencia alta y necesitan cuidar la recuperación.",
    availableAt: ["sede-centro"],
  },
];

// Proceso real de alta: acá sí tiene sentido numerar, porque es una secuencia.
export const howItWorks = {
  eyebrow: "Cómo funciona",
  title: "De la idea a tu primera rutina, en cuatro pasos",
  steps: [
    {
      step: 1,
      title: "Escribinos por WhatsApp",
      description: "Contános tu objetivo y te respondemos el mismo día.",
    },
    {
      step: 2,
      title: "Evaluación física gratuita",
      description:
        "Medimos tu punto de partida: composición corporal, movilidad y objetivos.",
    },
    {
      step: 3,
      title: "Elegís tu plan, sede y horario",
      description:
        "Armamos tu rutina y te sumamos a los grupos que más te sirvan en la sede que elijas.",
    },
    {
      step: 4,
      title: "Arrancás con seguimiento",
      description:
        "Revisamos tu progreso cada 30 días y ajustamos lo que haga falta.",
    },
  ],
};

export const plans = {
  eyebrow: "Planes",
  title: "Un plan para cada nivel de compromiso",
  note: `Precios de referencia (septiembre ${new Date().getFullYear()}), válidos para cualquiera de las 3 sedes. Los valores finales están sujetos a promociones vigentes — confirmalos por WhatsApp.`,
  tiers: [
    {
      name: "Básico",
      price: "$45.000",
      period: "/ mes",
      highlight: false,
      description: "Ideal si ya sabés entrenar y querés libertad de horario.",
      features: [
        "Musculación libre en todos los horarios",
        "Acceso a vestuarios y lockers",
        "1 evaluación física por trimestre",
        "Válido en cualquiera de las 3 sedes",
      ],
    },
    {
      name: "Full",
      price: "$68.000",
      period: "/ mes",
      highlight: true,
      description: "El plan más elegido: musculación + todas las clases grupales.",
      features: [
        "Todo lo del plan Básico",
        "Clases grupales ilimitadas (según disponibilidad de cada sede)",
        "Evaluación física mensual",
      ],
    },
    {
      name: "Elite",
      price: "$95.000",
      period: "/ mes",
      highlight: false,
      description: "Para quienes quieren acompañamiento integral. Disponible solo en Sede Centro.",
      features: [
        "Todo lo del plan Full",
        "4 sesiones de entrenamiento personalizado al mes",
        "Plan nutricional con seguimiento",
        "Acceso a zona de recuperación (sauna y masajes)",
      ],
    },
  ],
  cta: { label: "Consultar por WhatsApp", action: "whatsapp" },
};

export const schedule = {
  eyebrow: "Horarios",
  title: "Encontrá tu horario",
  generalHours: [
    { days: "Lunes a Viernes", hours: "06:00 – 23:00" },
    { days: "Sábados", hours: "08:00 – 20:00" },
    { days: "Domingos y feriados", hours: "09:00 – 14:00 (musculación libre, sin clases)" },
  ],
  classes: [
    { time: "07:00", monday: "Spinning", tuesday: "—", wednesday: "Spinning", thursday: "—", friday: "Spinning", saturday: "—" },
    { time: "08:00", monday: "CrossFit", tuesday: "CrossFit", wednesday: "CrossFit", thursday: "CrossFit", friday: "CrossFit", saturday: "CrossFit" },
    { time: "10:00", monday: "—", tuesday: "Yoga", wednesday: "—", thursday: "Yoga", friday: "—", saturday: "Funcional" },
    { time: "18:00", monday: "Funcional", tuesday: "—", wednesday: "Funcional", thursday: "—", friday: "Funcional", saturday: "—" },
    { time: "19:00", monday: "—", tuesday: "Boxeo", wednesday: "—", thursday: "Boxeo", friday: "—", saturday: "—" },
    { time: "20:00", monday: "Pilates", tuesday: "Spinning", wednesday: "Pilates", thursday: "Spinning", friday: "Pilates", saturday: "—" },
  ],
  note: "Horario de Sede Centro. Cada sede tiene su propia grilla de clases — ver el detalle en la página de cada sede.",
};

// Sedes: cada una tiene su propia dirección, equipamiento y disciplinas disponibles.
export const sedes = [
  {
    slug: "sede-centro",
    name: "Sede Centro",
    tagline: "La sede insignia, donde arrancó todo.",
    address: "Av. Corrientes 1850, CABA",
    openedYear: 2017,
    size: "1.200 m²",
    hours: [
      { days: "Lunes a Viernes", hours: "06:00 – 23:00" },
      { days: "Sábados", hours: "08:00 – 20:00" },
      { days: "Domingos y feriados", hours: "09:00 – 14:00" },
    ],
    highlights: [
      "Única sede con ring de boxeo y sala de Pilates reformer",
      "Zona de recuperación completa (sauna seco y masajes)",
      "Estacionamiento propio para 40 vehículos",
    ],
    disciplinesSlugs: ["musculacion", "funcional", "crossfit", "spinning", "yoga", "boxeo", "pilates", "personalizado", "nutricion", "recuperacion"],
    parking: "Playa propia gratuita, 40 vehículos + bicicletero cubierto.",
  },
  {
    slug: "sede-norte",
    name: "Sede Norte",
    tagline: "Pensada para entrenar rápido, cerca de casa.",
    address: "Av. Maipú 2120, Vicente López (Zona Norte)",
    openedYear: 2020,
    size: "650 m²",
    hours: [
      { days: "Lunes a Viernes", hours: "06:30 – 22:00" },
      { days: "Sábados", hours: "09:00 – 18:00" },
      { days: "Domingos", hours: "Cerrado" },
    ],
    highlights: [
      "Sala de musculación renovada en 2024",
      "Clases grupales de funcional, spinning y yoga",
      "Consultorio de nutrición deportiva 3 veces por semana",
    ],
    disciplinesSlugs: ["musculacion", "funcional", "spinning", "yoga", "personalizado", "nutricion"],
    parking: "Sin playa propia. Estacionamiento medido en la cuadra.",
  },
  {
    slug: "sede-sur",
    name: "Sede Sur",
    tagline: "La más nueva, ideal para arrancar sin vueltas.",
    address: "Av. Mitre 1340, Avellaneda (Zona Sur)",
    openedYear: 2022,
    size: "500 m²",
    hours: [
      { days: "Lunes a Viernes", hours: "07:00 – 21:30" },
      { days: "Sábados", hours: "09:00 – 14:00" },
      { days: "Domingos", hours: "Cerrado" },
    ],
    highlights: [
      "Sala de musculación compacta y funcional",
      "Clases grupales de funcional y yoga",
      "Bicicletero cubierto",
    ],
    disciplinesSlugs: ["musculacion", "funcional", "yoga", "personalizado"],
    parking: "Bicicletero cubierto. Sin estacionamiento de autos.",
  },
];

export const trainers = [
  {
    name: "Lucía Fernández",
    role: "Head Coach de Musculación",
    credentials: "Prof. en Educación Física (UBA) · 10 años de experiencia",
    quote: "Cada cuerpo tiene su propio ritmo, mi trabajo es encontrarlo con vos.",
    instagram: "@lu.entrena",
    sedeSlug: "sede-centro",
  },
  {
    name: "Martín Coria",
    role: "CrossFit y Funcional",
    credentials: "CrossFit Level 2 · Ex atleta de rugby",
    quote: "La disciplina no es sufrimiento, es constancia.",
    instagram: "@martincoria.fit",
    sedeSlug: "sede-centro",
  },
  {
    name: "Sofía Ramallo",
    role: "Yoga y Movilidad",
    credentials: "Instructora certificada RYT-500",
    quote: "Moverse bien es tan importante como moverse fuerte.",
    instagram: "@sofia.mueve",
    sedeSlug: "sede-norte",
  },
  {
    name: "Ezequiel Paz",
    role: "Boxeo y Kickboxing",
    credentials: "Ex boxeador amateur · Entrenador federado",
    quote: "El ring te enseña a levantarte, arriba y abajo del gimnasio.",
    instagram: "@ezepaz.box",
    sedeSlug: "sede-centro",
  },
  {
    name: "Camila Duarte",
    role: "Nutrición Deportiva",
    credentials: "Lic. en Nutrición (UBA) · Especialista en deportistas amateurs",
    quote: "No hay rutina que rinda sin un plato que la sostenga.",
    instagram: "@cami.nutredeportiva",
    sedeSlug: "sede-norte",
  },
  {
    name: "Nicolás Beltrán",
    role: "Entrenamiento Personalizado",
    credentials: "Personal Trainer certificado · Especialista en readaptación de lesiones",
    quote: "Trabajamos con lo que tenés hoy para llegar a donde querés estar.",
    instagram: "@nico.pt",
    sedeSlug: "sede-sur",
  },
];

// Tipos de zona que en general vas a encontrar en nuestras sedes.
// El detalle específico de cada sede está en `sedes`.
export const facilities = {
  eyebrow: "Instalaciones",
  title: "Lo que vas a encontrar en nuestras sedes",
  zones: [
    { name: "Sala de musculación", detail: "Máquinas guiadas, rack de sentadillas y zona de pesas libres. En las 3 sedes." },
    { name: "Zona funcional", detail: "Rig, cajones, sogas y kettlebells. En las 3 sedes." },
    { name: "Salas de clases", detail: "Piso flotante, sonido envolvente y climatización. Disponibilidad según sede." },
    { name: "Ciclismo indoor", detail: "Bicicletas con monitor de potencia. Solo Sede Centro y Sede Norte." },
    { name: "Vestuarios", detail: "Lockers individuales, duchas privadas y secador. En las 3 sedes." },
    { name: "Zona de recuperación", detail: "Sauna seco y camillas de masajes. Solo Sede Centro." },
  ],
};

export const results = {
  eyebrow: "Resultados",
  title: "Lo que dicen los que ya lo hicieron",
  aggregateStats: [
    { label: "de socios renueva su membresía", value: "94%" },
    { label: "evaluaciones físicas en el último año", value: "+1.200" },
    { label: "calificación promedio en Google", value: "4.9/5" },
  ],
  testimonials: [
    {
      name: "Julián M.",
      meta: "34 años · socio hace 2 años · Sede Centro",
      quote:
        "Bajé 18 kilos en 10 meses sin dejar de disfrutar el proceso. El seguimiento mensual fue lo que me hizo sostenerlo.",
    },
    {
      name: "Rocío S.",
      meta: "27 años · socia hace 1 año · Sede Norte",
      quote:
        "Empecé sin saber nada de pesas y hoy hago mi propia rutina. Los coaches corrigen técnica todo el tiempo, no te dejan solo.",
    },
    {
      name: "Diego F.",
      meta: "41 años · socio hace 4 años · Sede Centro",
      quote:
        "Volví a entrenar después de una hernia de disco. El plan de readaptación fue clave para no lesionarme de nuevo.",
    },
    {
      name: "Valentina P.",
      meta: "22 años · socia hace 8 meses · Sede Centro",
      quote:
        "El grupo de CrossFit se volvió mi segunda familia. Vengo por los resultados, me quedo por la comunidad.",
    },
    {
      name: "Marcelo A.",
      meta: "55 años · socio hace 3 años · Sede Sur",
      quote:
        "A los 52 pensé que era tarde para empezar. Hoy hago funcional cuatro veces por semana y me siento mejor que a los 40.",
    },
  ],
};

export const blog = {
  eyebrow: "Blog",
  title: "Consejos que sí vas a usar",
  posts: [
    {
      slug: "errores-primera-semana",
      category: "Principiantes",
      title: "5 errores que cometés en tu primera semana de gym (y cómo evitarlos)",
      excerpt:
        "De la sobrecarga inicial a saltarte el descanso: lo que más frena a quien recién arranca.",
      readTime: "6 min",
      body: [
        "La primera semana define si el gimnasio se vuelve un hábito o una anécdota. La mayoría de los abandonos tempranos no pasan por falta de voluntad, sino por errores de arranque que se repiten siempre igual.",
        "1. Entrenar todos los grupos musculares el primer día. Las agujetas de 72 horas después son la razón número uno por la que alguien no vuelve. Empezá con rutinas de cuerpo completo livianas y subí el volumen recién en la segunda o tercera semana.",
        "2. Copiar la rutina de otra persona. Lo que le sirve a alguien con tres años de entrenamiento puede lesionar a alguien que arranca. Por eso hacemos la evaluación física gratuita antes de armar tu plan.",
        "3. Saltarte el descanso. El músculo no crece en el gimnasio, crece mientras dormís y te recuperás. Dos o tres días de descanso activo por semana no son opcionales, son parte del plan.",
        "4. No pedir ayuda con la técnica. Una sentadilla mal ejecutada con poco peso lesiona más que una bien ejecutada con mucho peso. Nuestros coaches corrigen técnica todo el tiempo, no dudes en preguntar.",
        "5. Medir el progreso solo por la balanza. El peso corporal varía por retención de líquidos, comidas y descanso. Por eso en la evaluación mensual medimos composición corporal y sacamos fotos de proceso, no solo un número.",
      ],
    },
    {
      slug: "que-comer-antes-y-despues",
      category: "Nutrición",
      title: "Qué comer antes y después de entrenar, sin complicarte",
      excerpt:
        "Guía simple de qué priorizar según el horario en el que entrenás.",
      readTime: "5 min",
      body: [
        "No hace falta un plan de nutricionista para comer mejor alrededor de tu entreno. Alcanza con entender qué buscás en cada momento: energía antes, recuperación después.",
        "Antes de entrenar (1 a 2 horas): priorizá carbohidratos de fácil digestión con algo de proteína. Un yogur con banana, un pan con queso untable, o avena con fruta funcionan bien. Evitá comidas muy grasosas o muy abundantes justo antes: te van a pesar en pleno WOD.",
        "Si entrenás a primera hora y no tenés tiempo de comer, un café y una fruta chica alcanzan para la mayoría de los entrenamientos de intensidad moderada.",
        "Después de entrenar (dentro de la hora): buscá proteína para la recuperación muscular y carbohidratos para reponer energía. Pollo con arroz, huevo con pan, o un licuado de proteína con fruta son opciones simples y efectivas.",
        "La regla que más rinde: no hace falta perfección, hace falta consistencia. Comer razonablemente bien todos los días le gana a comer perfecto una vez por semana. Si querés algo armado a tu medida, nuestro equipo de nutrición deportiva te arma un plan real.",
      ],
    },
    {
      slug: "cardio-en-ayunas",
      category: "Mitos y ciencia",
      title: "Cardio en ayunas: qué dice la evidencia (y qué es mito)",
      excerpt: "Repasamos los estudios para separar lo que funciona de lo que es marketing.",
      readTime: "7 min",
      body: [
        "El cardio en ayunas es uno de los mitos más resistentes del fitness: la idea de que entrenar sin comer quema más grasa. La realidad es más aburrida que el mito.",
        "Es cierto que en ayunas el cuerpo usa proporcionalmente más grasa como combustible durante el ejercicio. Pero lo que importa para bajar de peso no es qué quemás durante la hora de cardio, sino tu balance calórico total del día. Y ahí la evidencia es clara: no hay diferencia significativa en pérdida de grasa a largo plazo entre entrenar en ayunas o no.",
        "Lo que sí cambia persona a persona es el rendimiento. Algunos se sienten livianos entrenando en ayunas; otros se marean o rinden peor sin haber comido nada. Ninguna de las dos reacciones es \"la correcta\" — es fisiología individual.",
        "Dónde sí importa: en entrenamientos de alta intensidad o fuerza, entrenar en ayunas suele afectar negativamente el rendimiento, porque el cuerpo tiene menos glucógeno disponible para esfuerzos explosivos.",
        "Conclusión práctica: si entrenar en ayunas te resulta cómodo y no afecta tu rendimiento, no hay ningún problema en hacerlo. Si te marea, te da flojera o bajás el nivel de tus series, comé algo liviano antes. El resultado a fin de mes depende de tu consistencia y tu alimentación total, no del horario de la primera comida.",
      ],
    },
    {
      slug: "movilidad-entrenamiento-invisible",
      category: "Recuperación",
      title: "Movilidad: el entrenamiento invisible que te falta",
      excerpt:
        "Por qué 10 minutos de movilidad pueden hacer más por vos que una serie extra.",
      readTime: "4 min",
      body: [
        "Nadie postea un video haciendo movilidad de cadera. No genera el mismo impacto que un PR en sentadilla. Pero es probablemente el trabajo con mejor retorno que podés sumar a tu semana.",
        "La movilidad no es lo mismo que la flexibilidad. Flexibilidad es cuánto rango de movimiento tiene una articulación de forma pasiva. Movilidad es cuánto de ese rango podés controlar activamente con fuerza. Es la diferencia entre poder tocarte los pies y poder hacer una sentadilla profunda con la espalda neutra.",
        "Cuando te falta movilidad en tobillos, caderas u hombros, el cuerpo compensa: la zona lumbar carga lo que no puede cargar la cadera, o el hombro se lesiona por compensar lo que no puede mover la escápula. Con el tiempo, eso se traduce en dolores crónicos que no tienen una causa evidente.",
        "No hace falta una hora de estiramientos. Con 10 minutos de movilidad dirigida a las zonas que más lo necesitás (generalmente tobillo, cadera y torácica en quienes entrenan sentados todo el día) alcanza para notar diferencia en un par de semanas.",
        "En nuestras clases de Yoga y Movilidad trabajamos exactamente esto: no es relajación, es entrenamiento con otro objetivo. Sumala una o dos veces por semana y vas a sentir que tus otros entrenamientos también mejoran.",
      ],
    },
  ],
};

export const community = {
  eyebrow: "Comunidad",
  title: "Entrenar acompañado rinde más",
  items: [
    {
      title: "Desafío mensual",
      description:
        'Cada mes proponemos un objetivo grupal (por ejemplo, "30 días de sentadillas") con premios para quienes lo completan.',
    },
    {
      title: "Torneo interno de CrossFit",
      description: "Competencia amistosa dos veces al año entre socios, organizada por equipos.",
    },
    {
      title: "Salidas grupales",
      description: "Trekking, running al aire libre y actividades fuera del gimnasio una vez por mes.",
    },
    {
      title: "Alianzas",
      description:
        "Descuentos con nutricionistas, kinesiólogos y tiendas de indumentaria deportiva asociadas.",
    },
  ],
};

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "Todo lo que necesitás saber antes de empezar",
  items: [
    {
      question: "¿Necesito experiencia previa para empezar?",
      answer:
        "No. Hacemos una evaluación física gratuita y armamos un plan según tu nivel, sea cual sea.",
    },
    {
      question: "¿Cuál es la edad mínima para entrenar?",
      answer:
        "16 años con autorización de un adulto responsable. No hay límite máximo de edad.",
    },
    {
      question: "¿Puedo probar una clase antes de anotarme?",
      answer: "Sí, la primera clase de prueba es gratuita. Coordinala por WhatsApp.",
    },
    {
      question: "¿Qué necesito llevar?",
      answer:
        "Ropa cómoda, calzado deportivo cerrado, toalla y una botella de agua. Para yoga y pilates prestamos el mat.",
    },
    {
      question: "¿Puedo congelar mi membresía?",
      answer: "Sí, por viaje o lesión, hasta 30 días al año sin costo adicional.",
    },
    {
      question: "¿Puedo entrenar en cualquier sede con mi membresía?",
      answer:
        "Con los planes Básico y Full sí, en cualquiera de las 3 sedes. El plan Elite es exclusivo de Sede Centro por su equipamiento de recuperación.",
    },
    {
      question: "¿Tienen estacionamiento?",
      answer:
        "Sede Centro tiene playa propia gratuita. Sede Norte y Sede Sur no tienen estacionamiento propio — ver detalle en la página de cada sede.",
    },
    {
      question: "¿Cómo doy de baja mi membresía?",
      answer:
        "Escribiéndonos por WhatsApp con 10 días de anticipación al vencimiento. No hace falta ningún trámite presencial.",
    },
    {
      question: "¿Los planes incluyen todas las clases grupales?",
      answer:
        "Los planes Full y Elite sí incluyen clases ilimitadas, según la disponibilidad de cada sede. El plan Básico es solo musculación libre.",
    },
  ],
};

// Contenido legal específico del negocio (no un genérico de relleno):
// referencia los mismos plazos y reglas ya usados en FAQ y Planes.
export const terms = {
  eyebrow: "Legal",
  title: "Términos y condiciones",
  updatedAt: `Última actualización: septiembre de ${new Date().getFullYear()}`,
  sections: [
    {
      title: "1. Membresías y pagos",
      body: [
        "La membresía se abona por mes adelantado y habilita el acceso a la sede y disciplinas incluidas en el plan contratado (ver comparativa en Planes).",
        "El plan Elite está disponible únicamente en Sede Centro por el equipamiento de recuperación que requiere.",
        "Los valores publicados son de referencia y pueden actualizarse mensualmente. El valor vigente es el informado al momento de la contratación.",
      ],
    },
    {
      title: "2. Cancelación y congelamiento",
      body: [
        "La baja de la membresía debe solicitarse por WhatsApp con al menos 10 días de anticipación a la fecha de vencimiento.",
        "Cada socio puede congelar su membresía hasta 30 días por año calendario, sin costo adicional, por motivos de viaje o lesión acreditada.",
      ],
    },
    {
      title: "3. Edad mínima y menores de edad",
      body: [
        "La edad mínima para entrenar es 16 años, con autorización firmada por un adulto responsable.",
        "Los menores de 18 años deben presentar autorización renovada anualmente.",
      ],
    },
    {
      title: "4. Salud y responsabilidad",
      body: [
        "Cada socio declara, al momento de inscribirse, estar en condiciones físicas de realizar actividad física o contar con autorización médica en caso de tener una condición preexistente.",
        "El gimnasio no se responsabiliza por lesiones derivadas del uso inadecuado de equipos o del incumplimiento de las indicaciones del personal.",
      ],
    },
    {
      title: "5. Uso de instalaciones y convivencia",
      body: [
        "Es obligatorio el uso de calzado deportivo cerrado y toalla propia en todas las áreas de entrenamiento.",
        "El gimnasio se reserva el derecho de admisión y permanencia ante conductas que afecten la convivencia o la seguridad de otros socios.",
      ],
    },
    {
      title: "6. Modificación de horarios y clases",
      body: [
        "La grilla de clases puede modificarse según demanda o disponibilidad de instructores, con aviso previo por los canales oficiales (Instagram y cartelera en sede).",
      ],
    },
    {
      title: "7. Privacidad de datos",
      body: [
        "Los datos personales brindados al inscribirse se utilizan exclusivamente para la gestión de la membresía y el contacto por WhatsApp o email, y no se comparten con terceros ajenos a la operación del gimnasio.",
      ],
    },
    {
      title: "8. Modificaciones a estos términos",
      body: [
        "Estos términos pueden actualizarse. La versión vigente es siempre la publicada en esta página, con la fecha de última actualización indicada arriba.",
      ],
    },
  ],
};

export const finalCta = {
  title: "¿Listo para dejar de postergarlo?",
  description: "Escribinos ahora y arrancamos con tu evaluación física gratuita.",
  cta: { label: "Quiero empezar hoy", action: "whatsapp" },
};

export const footer = {
  columns: [
    {
      title: "Gimnasio",
      links: [
        { label: "Nosotros", href: "/nosotros" },
        { label: "Sedes", href: "/sedes" },
        { label: "Entrenadores", href: "/entrenadores" },
      ],
    },
    {
      title: "Entrená",
      links: [
        { label: "Disciplinas", href: "/disciplinas" },
        { label: "Planes", href: "/planes" },
      ],
    },
    {
      title: "Recursos",
      links: [
        { label: "Blog", href: "/blog" },
        { label: "Preguntas frecuentes", href: "/faq" },
        { label: "Resultados", href: "/resultados" },
      ],
    },
  ],
  legalLinks: [
    { label: "Términos y condiciones", href: "/terminos-y-condiciones" },
  ],
};
