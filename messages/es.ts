import type { Messages } from './types';

const es: Messages = {
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    work: 'Proyectos',
    services: 'Servicios',
    faq: 'FAQ',
    tools: 'Herramientas',
    contact: 'Contacto',
    fiverr: 'Contrátame',
    label: 'Secciones',
    menuOpen: 'Abrir el menú',
    menuClose: 'Cerrar el menú',
  },
  toggles: { lang: 'Idioma' },
  hero: {
    hello: 'Hola, soy',
    roles: ['Developer', 'Game Developer', 'Minecraft Developer'],
    lead: 'Mods, plugins y addons de Minecraft hechos a medida, y ports de tus mods a la versión o al loader que necesites. Cuando no programo para clientes, construyo mi propio juego: Porch Pirates.',
    cta: 'Pedir en Fiverr',
    game: 'Descubre Porch Pirates',
    stats: [
      { value: '5.0', label: 'La valoración media que me dan los clientes en Fiverr' },
      { value: '$15', label: 'El paquete más pequeño, para un port sencillo' },
      { value: '3h', label: 'La entrega más rápida hasta ahora' },
    ],
    scroll: 'Desplázate hacia abajo',
  },
  about: {
    heading: 'Sobre mí',
    body: [
      'Escribo el código que hace que Minecraft haga exactamente lo que tienes en mente. Soy Tommaso, Pigiazza en la red: desarrollador italiano, trabajo en Java y Kotlin con Fabric, Forge, NeoForge, Quilt y Paper.',
      'En Fiverr tomo tu idea y la convierto en algo que funciona de verdad: un mod nuevo, un plugin para tu servidor, un addon para un mod que ya usas o un port a otra versión. Lo pruebo todo en el juego antes de entregarlo, y por eso hasta ahora todas las reseñas son de cinco estrellas.',
      'Cuando no trabajo para clientes, construyo mi propio juego, Porch Pirates: un sandbox cooperativo de 1 a 4 jugadores, en Early Access en Steam desde el 27 de marzo de 2027.',
    ],
    stepsHeading: 'Cómo funciona un pedido',
    steps: [
      { title: 'Elige un paquete', body: 'Basic, Standard o Premium: precio, plazo de entrega y revisiones quedan claros antes de pagar.' },
      { title: 'Cuéntame tu idea', body: 'Qué debe hacer, qué versión y qué loader. Capturas y ejemplos me ayudan a empezar más rápido.' },
      { title: 'Desarrollo y pruebas', body: 'Escribo el código y lo pruebo en el juego, en un jugador y, cuando importa, en multijugador.' },
      { title: 'Entrega', body: 'Recibes los archivos en 2 a 10 días, con 1 a 3 revisiones incluidas si quieres cambios.' },
    ],
  },
  work: {
    heading: 'Proyectos',
    sub: 'El juego que estoy construyendo y los trabajos que he hecho para clientes en Fiverr. Todas las reseñas: cinco estrellas.',
    mine: 'Mi juego',
    clients: 'Trabajos para clientes',
    filters: { all: 'Todos', port: 'Porting', addon: 'Addons' },
    stars: '5 de 5 estrellas',
    imageAlt: 'El bloque Rawer de Create: Raw, una máquina de madera con marco de piedra',
    game: {
      kind: 'Juego',
      title: 'Porch Pirates',
      body: 'De día repartes paquetes, de noche decides cuáles quedarte. Un sandbox cooperativo de 1 a 4 jugadores en una ciudad costera de la Romaña.',
      tags: ['Co-op 1–4', 'Ciudad de 3×3 km', 'Steam 2027'],
      cta: 'porchpirates.site',
      logoAlt: 'Logo de Porch Pirates',
      shots: [
        'Porto Celeste visto desde el mar al atardecer',
        'Un ladrón encapuchado huye con un paquete mientras el repartidor llama a la puerta',
        'El cartero de Poste Celesti de uniforme, en una calle del centro',
        'Roy tras el mostrador de Usato a Modo, bajo el cartel Compro Oro',
        'El Bar Sport, de noche',
        'El paseo marítimo',
      ],
      gallery: 'Capturas',
    },
    items: {
      blockbuster: {
        kind: 'Port',
        title: 'Blockbuster',
        body: 'El mod de machinima Blockbuster llevado de Fabric a Forge 1.20.1, junto con las cinco librerías que incluye. Cada función probada en el juego, en un jugador y multijugador, hasta comportarse exactamente como el original. ¿Un problema tras el primer borrador? Resuelto al momento.',
        review: 'Genial, entrega rápida y eficiente, súper disponible y competente.',
      },
      hugMarry: {
        kind: 'Port',
        title: 'Hug & Marry',
        body: 'El mod Hug & Marry llevado de Minecraft 1.21.1 a 1.20: registros, llamadas a la API y renderizado reescritos para la versión anterior, y luego probados en el juego.',
        review: 'Responde muy rápido, siempre amable y disponible para añadidos y correcciones incluso después de la entrega.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        body: 'Un addon para Create con un bloque nuevo, el Rawer: un horno al revés que devuelve los objetos fundidos a su forma en bruto.',
        review: 'Gran creador de mods. Totalmente recomendado.',
      },
    },
  },
  services: {
    heading: 'Servicios',
    sub: 'Cuatro servicios, tres paquetes cada uno, precios claros desde el principio. Y además, peticiones a medida.',
    from: 'desde ${n}',
    pick: 'Elige el servicio',
    order: 'Pedir en Fiverr',
    delivery: 'Entrega',
    revisions: 'Revisiones',
    days: '{n} días',
    custom: {
      title: 'Custom',
      lead: '¿Una petición especial que no encaja en ningún paquete? La hago igualmente.',
      quote: 'Bajo presupuesto',
      body: 'Cuéntame qué necesitas: te digo si se puede hacer, cuánto cuesta y cuánto tarda, antes de empezar.',
      examples: [
        'Datapacks y funciones',
        'Resource packs y modelos',
        'Montaje y configuración de servidores',
        'Arreglos y cambios en mods o plugins existentes',
        'Integraciones con bases de datos y bots de Discord',
        'Cualquier otra cosa que se te ocurra',
      ],
      cta: 'Pídeme un presupuesto',
    },
    items: {
      mod: {
        title: 'Mods',
        lead: 'Objetos, bloques, mobs y mecánicas nuevas, escritos como un mod de verdad.',
        packages: {
          basic: { name: 'Mod simple', desc: 'Un mod sencillo a medida: un objeto, un bloque o un comando básico.' },
          standard: { name: 'Mod a medida', desc: 'Un mod más avanzado con varias funciones: mobs, eventos, comandos o una GUI.' },
          premium: { name: 'Mod avanzado', desc: 'Un mod complejo con funciones avanzadas, pruebas completas y soporte prioritario.' },
        },
      },
      plugin: {
        title: 'Plugins',
        lead: 'Funciones del lado del servidor: tus jugadores las tienen sin instalar nada.',
        packages: {
          basic: { name: 'Plugin simple', desc: 'Un plugin sencillo a medida: un comando, una GUI o una función básica.' },
          standard: { name: 'Plugin a medida', desc: 'Un plugin más avanzado con varias funciones: economía, rangos, eventos o una GUI.' },
          premium: { name: 'Plugin avanzado', desc: 'Un plugin complejo con funciones avanzadas, pruebas completas y soporte prioritario.' },
        },
      },
      addon: {
        title: 'Addons',
        lead: 'Contenido nuevo para un mod que ya usas, como Create, que parece parte del original.',
        packages: {
          basic: { name: 'Addon simple', desc: 'Un addon sencillo para un mod existente: un bloque, objeto o tipo de receta nuevo.' },
          standard: { name: 'Addon a medida', desc: 'Un addon más avanzado: máquinas nuevas, recetas o compatibilidad con otros mods.' },
          premium: { name: 'Addon avanzado', desc: 'Un addon complejo con funciones avanzadas, pruebas completas y soporte prioritario.' },
        },
      },
      port: {
        title: 'Porting',
        lead: 'Tu mod o plugin, llevado a la versión o al loader que necesitas.',
        packages: {
          basic: { name: 'Port simple', desc: 'Port de un mod o plugin pequeño, con pocas funciones, a una versión de Minecraft.' },
          standard: { name: 'Port estándar', desc: 'Port de un mod o plugin mediano con varias funciones a una versión.' },
          premium: { name: 'Port avanzado', desc: 'Port de un mod o plugin grande o complejo, incluido el cambio de loader y pruebas completas.' },
        },
      },
    },
  },
  faq: {
    heading: 'FAQ',
    sub: 'Lo que más me preguntan antes de hacer un pedido.',
    items: [
      {
        q: '¿Cómo hago un pedido?',
        a: 'Abre arriba el servicio que necesitas y elige el paquete en Fiverr. ¿No sabes cuál encaja? Escríbeme allí antes de pedir y te lo digo.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Depende del servicio y del paquete: ports desde $15, plugins y addons desde $20, mods desde $25. El paquete más completo es el Mod avanzado a $60.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Desde 2 días para un port sencillo hasta 10 días para los paquetes Premium de mods, plugins y addons.',
      },
      {
        q: '¿Con qué loaders y versiones trabajas?',
        a: 'Mods para Fabric, Forge, NeoForge y Quilt, plugins para Paper y Spigot. Dime la versión exacta de Minecraft y te la confirmo antes de que pidas.',
      },
      {
        q: '¿Y si algo falla después de la entrega?',
        a: 'Cada paquete incluye de 1 a 3 revisiones. Y como dicen las reseñas, también ayudo con correcciones y añadidos después de la entrega.',
      },
      {
        q: '¿Por qué a través de Fiverr?',
        a: 'Tu pago queda protegido hasta que recibes el trabajo, y todas mis reseñas están ahí para que las leas.',
      },
    ],
  },
  tools: {
    heading: 'Con qué trabajo',
    sub: 'Lo que uso cada día, de los mods a mi propio juego.',
    groups: { minecraft: 'Minecraft', game: 'Videojuegos', data: 'Bases de datos', workflow: 'Herramientas' },
  },
  contact: {
    also: 'También estoy en',
    heading: '¿Tienes una idea para Minecraft?',
    sub: 'Cuéntamela en Fiverr: suelo responder en un día.',
    cta: 'Escríbeme en Fiverr',
    mail: 'O por email',
  },
  cookies: {
    label: 'Cookies',
    text: 'Uso cookies de Google Analytics para medir las visitas: cuántas personas pasan, de dónde vienen y qué miran. Sin publicidad y sin vender datos.',
    note: 'Si las rechazas, el sitio funciona igual. Puedes cambiar de idea desde el enlace Cookies al final de la página.',
    close: 'Cerrar',
    accept: 'Aceptar',
    reject: 'Rechazar',
    manage: 'Cookies',
  },
  footer: { made: 'Hecho con', by: 'por Pigiazza' },
  notFound: { title: 'Página no encontrada', back: 'Volver al inicio' },
};

export default es;
