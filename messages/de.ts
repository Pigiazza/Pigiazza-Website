import type { Messages } from './types';

const de: Messages = {
  nav: {
    home: 'Start',
    about: 'Über mich',
    work: 'Projekte',
    services: 'Leistungen',
    faq: 'FAQ',
    tools: 'Werkzeuge',
    contact: 'Kontakt',
    fiverr: 'Beauftragen',
    label: 'Bereiche',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
  },
  toggles: { lang: 'Sprache' },
  hero: {
    hello: 'Hallo, ich bin',
    roles: ['Developer', 'Game Developer', 'Minecraft Developer'],
    lead: 'Minecraft-Mods, Plugins und Addons nach Maß, dazu Ports deiner Mods auf die Version oder den Loader, den du brauchst. Wenn ich nicht für Kunden programmiere, baue ich mein eigenes Spiel: Porch Pirates.',
    cta: 'Auf Fiverr bestellen',
    game: 'Porch Pirates entdecken',
    stats: [
      { value: '5.0', label: 'Meine durchschnittliche Bewertung von Kunden auf Fiverr' },
      { value: '$15', label: 'Das kleinste Paket, für einen einfachen Port' },
      { value: '3h', label: 'Die bisher schnellste Lieferung' },
    ],
    scroll: 'Nach unten scrollen',
  },
  about: {
    heading: 'Über mich',
    body: [
      'Ich schreibe den Code, der Minecraft genau das tun lässt, was du dir vorstellst. Ich bin Tommaso, online Pigiazza: ein italienischer Entwickler, ich arbeite mit Java und Kotlin auf Fabric, Forge, NeoForge, Quilt und Paper.',
      'Auf Fiverr mache ich aus deiner Idee etwas, das wirklich läuft: eine neue Mod, ein Plugin für deinen Server, ein Addon für eine Mod, die du schon nutzt, oder einen Port auf eine andere Version. Ich teste alles im Spiel, bevor ich liefere, und deshalb hat bisher jede Bewertung fünf Sterne.',
      'Wenn ich nicht für Kunden arbeite, baue ich mein eigenes Spiel, Porch Pirates: ein Koop-Sandbox für 1 bis 4 Spieler, ab dem 27. März 2027 im Early Access auf Steam.',
    ],
    stepsHeading: 'So läuft ein Auftrag',
    steps: [
      { title: 'Paket wählen', body: 'Basic, Standard oder Premium: Preis, Lieferzeit und Revisionen stehen fest, bevor du zahlst.' },
      { title: 'Idee teilen', body: 'Was es tun soll, welche Version und welcher Loader. Screenshots und Beispiele helfen mir, schneller loszulegen.' },
      { title: 'Bauen und testen', body: 'Ich schreibe den Code und teste ihn im Spiel, im Einzelspieler und, wenn es darauf ankommt, im Mehrspieler.' },
      { title: 'Lieferung', body: 'Du bekommst die Dateien in 2 bis 10 Tagen, mit 1 bis 3 Revisionen inklusive, falls du Änderungen willst.' },
    ],
  },
  work: {
    heading: 'Projekte',
    sub: 'Das Spiel, an dem ich baue, und Arbeiten für Kunden auf Fiverr. Jede Bewertung: fünf Sterne.',
    mine: 'Mein Spiel',
    clients: 'Kundenprojekte',
    filters: { all: 'Alle', port: 'Porting', addon: 'Addons' },
    stars: '5 von 5 Sternen',
    imageAlt: 'Der Rawer-Block aus Create: Raw, eine Holzmaschine mit Steinrahmen',
    game: {
      kind: 'Spiel',
      title: 'Porch Pirates',
      body: 'Tagsüber lieferst du Pakete aus, nachts entscheidest du, welche du behältst. Eine Koop-Sandbox für 1 bis 4 Spieler in einer Küstenstadt an der Romagna.',
      tags: ['Koop 1–4', '3×3 km Stadt', 'Steam 2027'],
      cta: 'porchpirates.site',
      logoAlt: 'Porch-Pirates-Logo',
      shots: [
        'Porto Celeste vom Meer aus bei Sonnenuntergang',
        'Ein Dieb mit Kapuze rennt mit einem Paket davon, während der Kurier an der Haustür klingelt',
        'Der Postbote von Poste Celesti in Uniform, in einer Straße im Zentrum',
        'Roy hinter der Theke von Usato a Modo, unter dem Schild Compro Oro',
        'Die Bar Sport bei Nacht',
        'Die Strandpromenade',
      ],
      gallery: 'Screenshots',
    },
    items: {
      blockbuster: {
        kind: 'Port',
        title: 'Blockbuster',
        body: 'Der Machinima-Mod Blockbuster von Fabric auf Forge 1.20.1 portiert, zusammen mit den fünf Bibliotheken, die er mitbringt. Jede Funktion im Spiel getestet, im Einzel- und Mehrspieler, bis alles genau wie im Original lief. Ein Problem nach dem ersten Entwurf? Sofort behoben.',
        review: 'Super, schnelle und effiziente Lieferung, sehr hilfsbereit und kompetent.',
      },
      hugMarry: {
        kind: 'Port',
        title: 'Hug & Marry',
        body: 'Der Mod Hug & Marry von Minecraft 1.21.1 auf 1.20 zurückgebracht: Registries, API-Aufrufe und Rendering für die ältere Version neu geschrieben, dann im Spiel getestet.',
        review: 'Antwortet sehr schnell, immer freundlich und auch nach der Lieferung für Ergänzungen und Bugfixes da.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        body: 'Ein Addon für Create mit einem ganz neuen Block, dem Rawer: ein umgekehrter Ofen, der geschmolzene Items wieder in ihre Rohform verwandelt.',
        review: 'Toller Mod-Entwickler. Absolut empfehlenswert.',
      },
    },
  },
  services: {
    heading: 'Leistungen',
    sub: 'Vier Leistungen, je drei Pakete, klare Preise von Anfang an. Dazu Wünsche nach Maß.',
    from: 'ab ${n}',
    pick: 'Leistung wählen',
    order: 'Auf Fiverr bestellen',
    delivery: 'Lieferung',
    revisions: 'Revisionen',
    days: '{n} Tage',
    custom: {
      title: 'Custom',
      lead: 'Ein besonderer Wunsch, der in kein Paket passt? Ich setze ihn trotzdem um.',
      quote: 'Auf Anfrage',
      body: 'Erzähl mir, was du brauchst: Ich sage dir, ob es machbar ist, was es kostet und wie lange es dauert, bevor ich anfange.',
      examples: [
        'Datapacks und Funktionen',
        'Resource Packs und Modelle',
        'Server-Setup und Konfiguration',
        'Fixes und Änderungen an bestehenden Mods oder Plugins',
        'Anbindungen an Datenbanken und Discord-Bots',
        'Alles andere, was dir einfällt',
      ],
      cta: 'Frag mich nach einem Angebot',
    },
    items: {
      mod: {
        title: 'Mods',
        lead: 'Neue Items, Blöcke, Mobs und Mechaniken, als richtiger Mod geschrieben.',
        packages: {
          basic: { name: 'Einfacher Mod', desc: 'Ein einfacher Mod nach Maß: ein eigenes Item, ein Block oder ein einfacher Befehl.' },
          standard: { name: 'Individueller Mod', desc: 'Ein umfangreicherer Mod mit mehreren Funktionen: eigene Mobs, Events, Befehle oder eine GUI.' },
          premium: { name: 'Erweiterter Mod', desc: 'Ein komplexer Mod mit erweiterten Funktionen, vollständigen Tests und bevorzugtem Support.' },
        },
      },
      plugin: {
        title: 'Plugins',
        lead: 'Serverseitige Funktionen: deine Spieler bekommen sie, ohne etwas zu installieren.',
        packages: {
          basic: { name: 'Einfaches Plugin', desc: 'Ein einfaches Plugin nach Maß: ein Befehl, eine GUI oder eine Grundfunktion.' },
          standard: { name: 'Individuelles Plugin', desc: 'Ein umfangreicheres Plugin mit mehreren Funktionen: Wirtschaft, Ränge, Events oder eine GUI.' },
          premium: { name: 'Erweitertes Plugin', desc: 'Ein komplexes Plugin mit erweiterten Funktionen, vollständigen Tests und bevorzugtem Support.' },
        },
      },
      addon: {
        title: 'Addons',
        lead: 'Neue Inhalte für einen Mod, den du schon nutzt, wie Create, die sich wie ein Teil des Originals anfühlen.',
        packages: {
          basic: { name: 'Einfaches Addon', desc: 'Ein einfaches Addon für einen bestehenden Mod: ein neuer Block, ein Item oder ein Rezepttyp.' },
          standard: { name: 'Individuelles Addon', desc: 'Ein umfangreicheres Addon: neue Maschinen, Rezepte oder Kompatibilität mit anderen Mods.' },
          premium: { name: 'Erweitertes Addon', desc: 'Ein komplexes Addon mit erweiterten Funktionen, vollständigen Tests und bevorzugtem Support.' },
        },
      },
      port: {
        title: 'Porting',
        lead: 'Dein Mod oder Plugin, portiert auf die Version oder den Loader, den du brauchst.',
        packages: {
          basic: { name: 'Einfacher Port', desc: 'Port eines kleinen Mods oder Plugins mit wenigen Funktionen auf eine Minecraft-Version.' },
          standard: { name: 'Standard-Port', desc: 'Port eines mittelgroßen Mods oder Plugins mit mehreren Funktionen auf eine Version.' },
          premium: { name: 'Erweiterter Port', desc: 'Port eines großen oder komplexen Mods oder Plugins, inklusive Loader-Wechsel und vollständigen Tests.' },
        },
      },
    },
  },
  faq: {
    heading: 'FAQ',
    sub: 'Was mich die Leute vor einer Bestellung am häufigsten fragen.',
    items: [
      {
        q: 'Wie bestelle ich?',
        a: 'Öffne oben die Leistung, die du brauchst, und wähle das Paket auf Fiverr. Nicht sicher, welches passt? Schreib mir dort vor der Bestellung und ich sage es dir.',
      },
      {
        q: 'Was kostet es?',
        a: 'Das hängt von Leistung und Paket ab: Ports ab $15, Plugins und Addons ab $20, Mods ab $25. Das umfangreichste Paket ist der Erweiterte Mod für $60.',
      },
      {
        q: 'Wie lange dauert es?',
        a: 'Von 2 Tagen für einen einfachen Port bis zu 10 Tagen für die Premium-Pakete bei Mods, Plugins und Addons.',
      },
      {
        q: 'Mit welchen Loadern und Versionen arbeitest du?',
        a: 'Mods für Fabric, Forge, NeoForge und Quilt, Plugins für Paper und Spigot. Nenn mir die genaue Minecraft-Version und ich bestätige sie dir vor der Bestellung.',
      },
      {
        q: 'Was, wenn nach der Lieferung etwas nicht stimmt?',
        a: 'Jedes Paket enthält 1 bis 3 Revisionen. Und wie die Bewertungen zeigen, helfe ich auch nach der Lieferung bei Fixes und Ergänzungen.',
      },
      {
        q: 'Warum über Fiverr?',
        a: 'Deine Zahlung bleibt geschützt, bis du die Arbeit erhältst, und alle meine Bewertungen kannst du dort nachlesen.',
      },
    ],
  },
  tools: {
    heading: 'Womit ich arbeite',
    sub: 'Was ich jeden Tag nutze, von Mods bis zu meinem eigenen Spiel.',
    groups: { minecraft: 'Minecraft', game: 'Spieleentwicklung', data: 'Datenbanken', workflow: 'Werkzeuge' },
  },
  contact: {
    also: 'Du findest mich auch auf',
    heading: 'Eine Idee für Minecraft?',
    sub: 'Erzähl mir davon auf Fiverr: Ich antworte meist innerhalb eines Tages.',
    cta: 'Schreib mir auf Fiverr',
    mail: 'Oder per E-Mail',
  },
  cookies: {
    label: 'Cookies',
    text: 'Ich nutze Cookies von Google Analytics, um Besuche zu erfassen: wie viele Leute vorbeischauen, woher sie kommen und was sie sich ansehen. Keine Werbung, keine verkauften Daten.',
    note: 'Wenn du ablehnst, funktioniert die Seite genauso. Du kannst deine Wahl jederzeit über den Cookies-Link unten auf der Seite ändern.',
    close: 'Schließen',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
    manage: 'Cookies',
  },
  footer: { made: 'Gemacht mit', by: 'von Pigiazza' },
  notFound: { title: 'Seite nicht gefunden', back: 'Zurück zur Startseite' },
};

export default de;
