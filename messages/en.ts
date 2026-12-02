// Copy only states things that are true: packages, prices and timings come from the Fiverr gigs.
const en = {
  nav: {
    home: 'Home',
    about: 'About',
    work: 'Projects',
    services: 'Services',
    faq: 'FAQ',
    tools: 'Tools',
    contact: 'Contact',
    fiverr: 'Hire me',
    label: 'Sections',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },
  toggles: { lang: 'Language' },
  hero: {
    hello: 'Hello, I’m',
    roles: ['Developer', 'Game Developer', 'Minecraft Developer'],
    lead: 'Custom Minecraft mods, plugins and addons, plus ports of your mods to the version or loader you need. When I’m not coding for clients, I’m building my own game: Porch Pirates.',
    cta: 'Order on Fiverr',
    game: 'Discover Porch Pirates',
    stats: [
      { value: '5.0', label: 'My average rating from clients on Fiverr' },
      { value: '$15', label: 'Smallest package, for a simple port' },
      { value: '3h', label: 'The fastest delivery so far' },
    ],
    scroll: 'Scroll down',
  },
  about: {
    heading: 'About me',
    body: [
      'I write the code that makes Minecraft do exactly what you have in mind. I’m Tommaso, Pigiazza online: an Italian developer working in Java and Kotlin on Fabric, Forge, NeoForge, Quilt and Paper.',
      'On Fiverr I take your idea and turn it into something that actually runs: a new mod, a plugin for your server, an addon for a mod you already use, or a port to another version. I test everything in game before delivering, which is why every review so far has been five stars.',
      'When I’m not working for clients, I’m building my own game, Porch Pirates: a 1–4 player co-op sandbox, coming to Steam Early Access on 27 March 2027.',
    ],
    stepsHeading: 'How an order works',
    steps: [
      { title: 'Pick a package', body: 'Basic, Standard or Premium: price, delivery time and revisions are clear before you pay.' },
      { title: 'Share your idea', body: 'What it should do, which version and which loader. Screenshots and examples get me started faster.' },
      { title: 'Build and test', body: 'I write the code and test it in game, in single player and, when it matters, in multiplayer.' },
      { title: 'Delivery', body: 'You get the files in 2 to 10 days, with 1 to 3 revisions included if you want changes.' },
    ],
  },
  work: {
    heading: 'Projects',
    sub: 'The game I’m building, and the work I’ve done for clients on Fiverr. Every review: five stars.',
    mine: 'My game',
    clients: 'Client work',
    filters: { all: 'All', port: 'Porting', addon: 'Addons' },
    stars: '5 out of 5 stars',
    imageAlt: 'The Rawer block from Create: Raw, a wooden machine with a stone frame',
    game: {
      kind: 'Game',
      title: 'Porch Pirates',
      body: 'By day you deliver parcels, by night you decide which ones to keep. A 1–4 player co-op sandbox in a seaside town on the Romagna coast.',
      tags: ['Co-op 1–4', '3×3 km town', 'Steam 2027'],
      cta: 'porchpirates.site',
      logoAlt: 'Porch Pirates logo',
      shots: [
        'Porto Celeste seen from the sea at sunset',
        'A hooded thief runs off with a parcel while the courier rings at the front door',
        'The Poste Celesti postman in uniform, on a town-centre street',
        'Roy behind the counter of Usato a Modo, under the Compro Oro sign',
        'The Bar Sport, at night',
        'The seafront',
      ],
      gallery: 'Screenshots',
    },
    items: {
      blockbuster: {
        kind: 'Port',
        title: 'Blockbuster',
        body: 'The Blockbuster machinima mod moved from Fabric to Forge 1.20.1, along with the five libraries it bundles. Every feature tested in game, in single player and multiplayer, until it behaved exactly like the original. An issue reported after the first draft? Fixed right away.',
        review: 'Great, fast and efficient delivery, super helpful and skilled.',
      },
      hugMarry: {
        kind: 'Port',
        title: 'Hug & Marry',
        body: 'The Hug & Marry mod brought back from Minecraft 1.21.1 to 1.20: registries, API calls and rendering rewritten for the older version, then tested in game.',
        review: 'Very quick to reply, always polite and available for extra additions and bug fixes even after delivery.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        body: 'An addon for Create with a brand-new block, the Rawer: a furnace in reverse that turns smelted items back into their raw form.',
        review: 'Great mod creator. Definitely recommended.',
      },
    },
  },
  services: {
    heading: 'Services',
    sub: 'Four services, three packages each, clear prices from the start. Plus custom requests.',
    from: 'from ${n}',
    pick: 'Pick a service',
    order: 'Order on Fiverr',
    delivery: 'Delivery',
    revisions: 'Revisions',
    days: '{n} days',
    custom: {
      title: 'Custom',
      lead: 'A special request that doesn’t fit any package? I’ll build it anyway.',
      quote: 'Custom quote',
      body: 'Tell me what you need: I’ll tell you if it can be done, what it costs and how long it takes, before I start.',
      examples: [
        'Datapacks and functions',
        'Resource packs and models',
        'Server setup and configuration',
        'Fixes and changes to existing mods or plugins',
        'Database and Discord bot integrations',
        'Anything else you can think of',
      ],
      cta: 'Ask me for a quote',
    },
    items: {
      mod: {
        title: 'Mods',
        lead: 'New items, blocks, mobs and mechanics, written as a proper mod.',
        packages: {
          basic: { name: 'Simple Mod', desc: 'A simple custom mod: a custom item, block or basic command.' },
          standard: { name: 'Custom Mod', desc: 'A more advanced mod with several features: custom mobs, events, commands or a GUI.' },
          premium: { name: 'Advanced Mod', desc: 'A complex mod with advanced features, full testing and priority support.' },
        },
      },
      plugin: {
        title: 'Plugins',
        lead: 'Server-side features: your players get them without installing anything.',
        packages: {
          basic: { name: 'Simple Plugin', desc: 'A simple custom plugin: a basic command, GUI or feature.' },
          standard: { name: 'Custom Plugin', desc: 'A more advanced plugin with several features: economy, ranks, events or a GUI.' },
          premium: { name: 'Advanced Plugin', desc: 'A complex plugin with advanced features, full testing and priority support.' },
        },
      },
      addon: {
        title: 'Addons',
        lead: 'New content for a mod you already use, like Create, that feels like part of the original.',
        packages: {
          basic: { name: 'Simple Addon', desc: 'A simple addon for an existing mod: one new block, item or recipe type.' },
          standard: { name: 'Custom Addon', desc: 'A more advanced addon: new machines, recipes or compatibility with other mods.' },
          premium: { name: 'Advanced Addon', desc: 'A complex addon with advanced features, full testing and priority support.' },
        },
      },
      port: {
        title: 'Porting',
        lead: 'Your mod or plugin, ported to the version or loader you need.',
        packages: {
          basic: { name: 'Simple Port', desc: 'Port a small mod or plugin, with few features, to one Minecraft version.' },
          standard: { name: 'Standard Port', desc: 'Port a medium-sized mod or plugin with several features to one version.' },
          premium: { name: 'Advanced Port', desc: 'Port a large or complex mod or plugin, including a loader switch and full testing.' },
        },
      },
    },
  },
  faq: {
    heading: 'FAQ',
    sub: 'What people ask me most before ordering.',
    items: [
      {
        q: 'How do I order?',
        a: 'Open the service you need above and pick the package on Fiverr. Not sure which one fits? Message me there before ordering and I’ll tell you.',
      },
      {
        q: 'How much does it cost?',
        a: 'It depends on the service and package: ports from $15, plugins and addons from $20, mods from $25. The most complete package is the Advanced Mod at $60.',
      },
      {
        q: 'How long does it take?',
        a: 'From 2 days for a simple port to 10 days for the Premium mod, plugin and addon packages.',
      },
      {
        q: 'Which loaders and versions do you work with?',
        a: 'Mods for Fabric, Forge, NeoForge and Quilt, plugins for Paper and Spigot. Tell me the exact Minecraft version and I’ll confirm it before you order.',
      },
      {
        q: 'What if something is wrong after delivery?',
        a: 'Every package includes 1 to 3 revisions. And as the reviews say, I also help with fixes and additions after delivery.',
      },
      {
        q: 'Why through Fiverr?',
        a: 'Your payment stays protected until you receive the work, and all my reviews are there for you to read.',
      },
    ],
  },
  tools: {
    heading: 'What I build with',
    sub: 'What I use every day, from mods to my own game.',
    groups: { minecraft: 'Minecraft', game: 'Game dev', data: 'Databases', workflow: 'Tools' },
  },
  contact: {
    also: 'Also find me on',
    heading: 'Got an idea for Minecraft?',
    sub: 'Tell me about it on Fiverr: I usually reply within a day.',
    cta: 'Message me on Fiverr',
    mail: 'Or by email',
  },
  cookies: {
    label: 'Cookies',
    text: 'I use Google Analytics cookies to track visits: how many people stop by, where they come from and what they look at. No ads, and no data sold.',
    note: 'If you decline, the site works just the same. You can change your mind from the Cookies link at the bottom of the page.',
    close: 'Close',
    accept: 'Accept',
    reject: 'Decline',
    manage: 'Cookies',
  },
  footer: { made: 'Made with', by: 'by Pigiazza' },
  notFound: { title: 'Page not found', back: 'Back to the homepage' },
};

export default en;
