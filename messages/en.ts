// PLACEHOLDER: about texts are drafts for Tommaso to correct.
const en = {
  nav: {
    home: 'Home',
    about: 'About me',
    work: 'Work',
    services: 'Services',
    tools: 'Tools',
    fiverr: 'Fiverr',
    label: 'Sections',
  },
  toggles: { lang: 'Language', switchTo: 'Italiano' },
  hero: {
    pre: 'I build',
    words: ['mods', 'plugins', 'addons', 'version ports'],
    post: 'for Minecraft, on commission.',
    cta: 'Order on Fiverr',
    scroll: 'Scroll down',
  },
  about: {
    heading: 'About me',
    body: [
      'Hi! I’m Tommaso, aka ',
      'Pigiazza',
      ', a ',
      'Minecraft developer',
      ' from Italy. I picked up Java to fix something on my own server and never really stopped.',
    ],
    workHeading: 'How I work',
    work: 'Today I build mods, addons and server plugins on commission, and port existing mods to the version you need. Every order goes through Fiverr, so payment and delivery are protected, and I keep helping with fixes after delivery.',
    avatarAlt: "Pigiazza's dog, the closest thing this site has to a team photo",
  },
  work: {
    heading: 'My work',
    sub: 'Fiverr commissions I delivered, and what the clients said about them.',
    reviewFrom: 'Fiverr client',
    stars: '5 out of 5 stars',
    imageAlt: 'The Rawer block from Create: Raw, a wooden machine with a stone frame',
    scores: {
      communication: 'Seller communication level',
      quality: 'Quality of delivery',
      value: 'Value of delivery',
    },
    items: {
      hugMarry: {
        kind: 'Port',
        title: 'Hug & Marry',
        target: '1.21.1 → 1.20',
        body: 'A full port of the Hug & Marry mod from Minecraft 1.21.1 back to 1.20, for my first Fiverr client.',
        points: [
          'Registries and API calls adapted to 1.20',
          'Rendering rewritten for the older version',
          'Tested in game before delivery',
          'Extra additions and bug fixes after delivery',
        ],
        review:
          'Very quick to reply, always polite and available for extra additions and bug fixes even after delivery.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        target: 'Addon for Create',
        body: 'An addon for Create that adds the Rawer, a block that works like a furnace in reverse and turns smelted items back into their raw form.',
        points: [
          'New block: the Rawer',
          'Reverse recipes for smelted items',
          'Plugs into every Create mechanic',
          '100% compatible with Create',
        ],
        review: 'Great mod creator. Definitely recommended.',
      },
    },
  },
  services: {
    heading: 'Services',
    sub: 'Four services, three packages each. Pick one and order it on Fiverr.',
    from: 'from ${n}',
    order: 'Order on Fiverr',
    delivery: 'Delivery',
    revisions: 'Revisions',
    days: '{n} days',
    toggle: 'Show packages',
    items: {
      mod: { title: 'Mods', lead: 'New items, blocks, mobs and mechanics, built as a real mod for Fabric, Forge or NeoForge.' },
      plugin: { title: 'Plugins', lead: 'Server-side features for Paper and Spigot: commands, GUIs, economy, events. Nothing to install for players.' },
      addon: { title: 'Addons', lead: 'Extend a mod you already love, like Create, with new content that fits right in.' },
      port: { title: 'Porting', lead: 'Your mod or plugin moved to the Minecraft version or loader you need, tested in game.' },
    },
    more: {
      title: 'Something else in mind?',
      body: 'Tell me about it on Fiverr. I usually reply within a day.',
    },
  },
  tools: { heading: 'What I build with' },
  footer: { made: 'Made with', by: 'by Pigiazza' },
  notFound: { title: 'Page not found', back: 'Back to the homepage' },
};

export default en;
