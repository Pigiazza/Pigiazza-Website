import type { Messages } from './types';

const fr: Messages = {
  nav: {
    home: 'Accueil',
    about: 'À propos',
    work: 'Projets',
    services: 'Services',
    faq: 'FAQ',
    tools: 'Outils',
    contact: 'Contact',
    fiverr: 'Engage-moi',
    label: 'Sections',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
  },
  toggles: { lang: 'Langue' },
  hero: {
    hello: 'Salut, moi c’est',
    roles: ['Developer', 'Game Developer', 'Minecraft Developer'],
    lead: 'Des mods, plugins et addons Minecraft sur mesure, et le portage de tes mods vers la version ou le loader dont tu as besoin. Quand je ne code pas pour des clients, je construis mon propre jeu : Porch Pirates.',
    cta: 'Commander sur Fiverr',
    game: 'Découvrir Porch Pirates',
    stats: [
      { value: '5.0', label: 'La note moyenne que me donnent mes clients sur Fiverr' },
      { value: '$15', label: 'Le plus petit pack, pour un portage simple' },
      { value: '3h', label: 'La livraison la plus rapide jusqu’ici' },
    ],
    scroll: 'Fais défiler vers le bas',
  },
  about: {
    heading: 'À propos',
    body: [
      'J’écris le code qui fait faire à Minecraft exactement ce que tu as en tête. Je suis Tommaso, Pigiazza en ligne : développeur italien, je travaille en Java et Kotlin sur Fabric, Forge, NeoForge, Quilt et Paper.',
      'Sur Fiverr, je prends ton idée et j’en fais quelque chose qui tourne vraiment : un nouveau mod, un plugin pour ton serveur, un addon pour un mod que tu utilises déjà, ou un portage vers une autre version. Je teste tout en jeu avant de livrer, et c’est pour ça que jusqu’ici chaque avis est à cinq étoiles.',
      'Quand je ne travaille pas pour des clients, je construis mon propre jeu, Porch Pirates : un sandbox coopératif de 1 à 4 joueurs, en Early Access sur Steam dès le 27 mars 2027.',
    ],
    stepsHeading: 'Comment se passe une commande',
    steps: [
      { title: 'Choisis un pack', body: 'Basic, Standard ou Premium : prix, délai et révisions sont clairs avant de payer.' },
      { title: 'Partage ton idée', body: 'Ce qu’il doit faire, quelle version et quel loader. Captures et exemples m’aident à démarrer plus vite.' },
      { title: 'Code et tests', body: 'J’écris le code et je le teste en jeu, en solo et, quand ça compte, en multijoueur.' },
      { title: 'Livraison', body: 'Tu reçois les fichiers en 2 à 10 jours, avec 1 à 3 révisions incluses si tu veux des changements.' },
    ],
  },
  work: {
    heading: 'Projets',
    sub: 'Le jeu que je construis, et les travaux réalisés pour des clients sur Fiverr. Chaque avis : cinq étoiles.',
    mine: 'Mon jeu',
    clients: 'Travaux pour des clients',
    filters: { all: 'Tous', port: 'Portages', addon: 'Addons' },
    stars: '5 étoiles sur 5',
    imageAlt: 'Le bloc Rawer de Create: Raw, une machine en bois avec un cadre en pierre',
    game: {
      kind: 'Jeu',
      title: 'Porch Pirates',
      body: 'Le jour tu livres des colis, la nuit tu décides lesquels garder. Un sandbox coopératif de 1 à 4 joueurs dans une ville balnéaire de la côte romagnole.',
      tags: ['Co-op 1–4', 'Ville de 3×3 km', 'Steam 2027'],
      cta: 'porchpirates.site',
      logoAlt: 'Logo de Porch Pirates',
      shots: [
        'Porto Celeste vu depuis la mer au coucher du soleil',
        'Un voleur encapuchonné s’enfuit avec un colis pendant que le livreur sonne à la porte',
        'Le facteur de Poste Celesti en uniforme, dans une rue du centre',
        'Roy derrière le comptoir d’Usato a Modo, sous l’enseigne Compro Oro',
        'Le Bar Sport, la nuit',
        'Le front de mer',
      ],
      gallery: 'Captures d’écran',
    },
    items: {
      blockbuster: {
        kind: 'Port',
        title: 'Blockbuster',
        body: 'Le mod de machinima Blockbuster porté de Fabric vers Forge 1.20.1, avec les cinq bibliothèques qu’il embarque. Chaque fonction testée en jeu, en solo et en multijoueur, jusqu’à se comporter exactement comme l’original. Un souci signalé après la première version ? Corrigé aussitôt.',
        review: 'Super, livraison rapide et efficace, très disponible et compétent.',
      },
      hugMarry: {
        kind: 'Port',
        title: 'Hug & Marry',
        body: 'Le mod Hug & Marry ramené de Minecraft 1.21.1 à 1.20 : registres, appels d’API et rendu réécrits pour l’ancienne version, puis testés en jeu.',
        review: 'Répond très vite, toujours poli et disponible pour des ajouts et des corrections, même après la livraison.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        body: 'Un addon pour Create avec un tout nouveau bloc, le Rawer : un four à l’envers qui ramène les objets fondus à leur forme brute.',
        review: 'Excellent créateur de mods. Je recommande vivement.',
      },
    },
  },
  services: {
    heading: 'Services',
    sub: 'Quatre services, trois packs chacun, des prix clairs dès le départ. Plus les demandes sur mesure.',
    from: 'dès ${n}',
    pick: 'Choisis le service',
    order: 'Commander sur Fiverr',
    delivery: 'Livraison',
    revisions: 'Révisions',
    days: '{n} jours',
    custom: {
      title: 'Custom',
      lead: 'Une demande particulière qui ne rentre dans aucun pack ? Je la réalise quand même.',
      quote: 'Sur devis',
      body: 'Dis-moi ce qu’il te faut : je te dis si c’est faisable, combien ça coûte et en combien de temps, avant de commencer.',
      examples: [
        'Datapacks et fonctions',
        'Resource packs et modèles',
        'Installation et configuration de serveurs',
        'Corrections et modifications de mods ou plugins existants',
        'Liens avec des bases de données et des bots Discord',
        'Tout ce qui te passe par la tête',
      ],
      cta: 'Demande-moi un devis',
    },
    items: {
      mod: {
        title: 'Mods',
        lead: 'Nouveaux objets, blocs, mobs et mécaniques, écrits comme un vrai mod.',
        packages: {
          basic: { name: 'Mod simple', desc: 'Un mod simple sur mesure : un objet, un bloc ou une commande de base.' },
          standard: { name: 'Mod sur mesure', desc: 'Un mod plus avancé avec plusieurs fonctions : mobs, événements, commandes ou une GUI.' },
          premium: { name: 'Mod avancé', desc: 'Un mod complexe avec des fonctions avancées, des tests complets et un support prioritaire.' },
        },
      },
      plugin: {
        title: 'Plugins',
        lead: 'Des fonctions côté serveur : tes joueurs en profitent sans rien installer.',
        packages: {
          basic: { name: 'Plugin simple', desc: 'Un plugin simple sur mesure : une commande, une GUI ou une fonction de base.' },
          standard: { name: 'Plugin sur mesure', desc: 'Un plugin plus avancé avec plusieurs fonctions : économie, grades, événements ou une GUI.' },
          premium: { name: 'Plugin avancé', desc: 'Un plugin complexe avec des fonctions avancées, des tests complets et un support prioritaire.' },
        },
      },
      addon: {
        title: 'Addons',
        lead: 'Du nouveau contenu pour un mod que tu utilises déjà, comme Create, qui semble faire partie de l’original.',
        packages: {
          basic: { name: 'Addon simple', desc: 'Un addon simple pour un mod existant : un nouveau bloc, objet ou type de recette.' },
          standard: { name: 'Addon sur mesure', desc: 'Un addon plus avancé : nouvelles machines, recettes ou compatibilité avec d’autres mods.' },
          premium: { name: 'Addon avancé', desc: 'Un addon complexe avec des fonctions avancées, des tests complets et un support prioritaire.' },
        },
      },
      port: {
        title: 'Porting',
        lead: 'Ton mod ou plugin, porté vers la version ou le loader dont tu as besoin.',
        packages: {
          basic: { name: 'Portage simple', desc: 'Portage d’un petit mod ou plugin, avec peu de fonctions, vers une version de Minecraft.' },
          standard: { name: 'Portage standard', desc: 'Portage d’un mod ou plugin de taille moyenne avec plusieurs fonctions vers une version.' },
          premium: { name: 'Portage avancé', desc: 'Portage d’un mod ou plugin grand ou complexe, changement de loader et tests complets inclus.' },
        },
      },
    },
  },
  faq: {
    heading: 'FAQ',
    sub: 'Ce qu’on me demande le plus avant de commander.',
    items: [
      {
        q: 'Comment commander ?',
        a: 'Ouvre plus haut le service qu’il te faut et choisis le pack sur Fiverr. Tu ne sais pas lequel choisir ? Écris-moi là-bas avant de commander et je te le dirai.',
      },
      {
        q: 'Combien ça coûte ?',
        a: 'Ça dépend du service et du pack : portages dès $15, plugins et addons dès $20, mods dès $25. Le pack le plus complet est le Mod avancé à $60.',
      },
      {
        q: 'Combien de temps ça prend ?',
        a: 'De 2 jours pour un portage simple à 10 jours pour les packs Premium de mods, plugins et addons.',
      },
      {
        q: 'Avec quels loaders et versions travailles-tu ?',
        a: 'Des mods pour Fabric, Forge, NeoForge et Quilt, des plugins pour Paper et Spigot. Donne-moi la version exacte de Minecraft et je te la confirme avant que tu commandes.',
      },
      {
        q: 'Et si quelque chose ne va pas après la livraison ?',
        a: 'Chaque pack inclut 1 à 3 révisions. Et comme le disent les avis, j’aide aussi pour les corrections et les ajouts après la livraison.',
      },
      {
        q: 'Pourquoi passer par Fiverr ?',
        a: 'Ton paiement reste protégé jusqu’à ce que tu reçoives le travail, et tous mes avis sont là pour que tu les lises.',
      },
    ],
  },
  tools: {
    heading: 'Avec quoi je travaille',
    sub: 'Ce que j’utilise chaque jour, des mods à mon propre jeu.',
    groups: { minecraft: 'Minecraft', game: 'Jeu vidéo', data: 'Bases de données', workflow: 'Outils' },
  },
  contact: {
    also: 'Tu me trouves aussi sur',
    heading: 'Une idée pour Minecraft ?',
    sub: 'Raconte-la-moi sur Fiverr : je réponds en général sous un jour.',
    cta: 'Écris-moi sur Fiverr',
    mail: 'Ou par e-mail',
  },
  cookies: {
    label: 'Cookies',
    text: 'J’utilise les cookies de Google Analytics pour suivre les visites : combien de personnes passent, d’où elles viennent et ce qu’elles regardent. Pas de pub, et aucune donnée vendue.',
    note: 'Si tu refuses, le site marche pareil. Tu peux changer d’avis via le lien Cookies en bas de la page.',
    close: 'Fermer',
    accept: 'Accepter',
    reject: 'Refuser',
    manage: 'Cookies',
  },
  footer: { made: 'Fait avec', by: 'par Pigiazza' },
  notFound: { title: 'Page introuvable', back: 'Retour à l’accueil' },
};

export default fr;
