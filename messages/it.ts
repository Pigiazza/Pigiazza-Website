import type { Messages } from './types';

// PLACEHOLDER: i testi di "chi sono" sono bozze da correggere.
const it: Messages = {
  nav: {
    home: 'Home',
    about: 'Chi sono',
    work: 'Lavori',
    services: 'Servizi',
    tools: 'Strumenti',
    fiverr: 'Fiverr',
    label: 'Sezioni',
  },
  toggles: { lang: 'Lingua', switchTo: 'English' },
  hero: {
    role: 'Sviluppatore di Mod, Plugin, Addon e Porting per Minecraft',
    cta: 'Ordina su Fiverr',
    scroll: 'Scorri in basso',
  },
  about: {
    heading: 'Chi sono',
    body: [
      'Ciao! Sono Tommaso, aka ',
      'Pigiazza',
      ', uno ',
      'sviluppatore Minecraft',
      ' italiano. Ho imparato Java per sistemare una cosa sul mio server e non mi sono più fermato.',
    ],
    workHeading: 'Come lavoro',
    work: 'Oggi creo mod, addon e plugin per server su commissione, e porto mod esistenti sulla versione che ti serve. Ogni ordine passa da Fiverr, quindi pagamento e consegna sono protetti, e continuo ad aiutarti con le correzioni anche dopo la consegna.',
    avatarAlt: 'Il cane di Pigiazza, la cosa più vicina a una foto del team',
  },
  work: {
    heading: 'I miei lavori',
    sub: 'Commissioni Fiverr che ho consegnato, e cosa ne hanno detto i clienti.',
    reviewFrom: 'Cliente Fiverr',
    stars: '5 stelle su 5',
    imageAlt: 'Il blocco Rawer di Create: Raw, una macchina in legno con cornice in pietra',
    scores: {
      communication: 'Livello di comunicazione del venditore',
      quality: 'Qualità della consegna',
      value: 'Valore della consegna',
    },
    items: {
      hugMarry: {
        kind: 'Porting',
        title: 'Hug & Marry',
        target: '1.21.1 → 1.20',
        body: 'Porting completo della mod Hug & Marry da Minecraft 1.21.1 alla 1.20, per il mio primo cliente su Fiverr.',
        points: [
          'Registri e chiamate API adattati alla 1.20',
          'Rendering riscritto per la versione precedente',
          'Testato in gioco prima della consegna',
          'Aggiunte e bug fix anche dopo la consegna',
        ],
        review:
          'Molto veloce nelle risposte, sempre cortese e disponibile per ulteriori aggiunte e correzioni di bug anche dopo la consegna.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        target: 'Addon per Create',
        body: 'Un addon per Create che aggiunge il Rawer, un blocco che funziona come una fornace al contrario e riporta gli oggetti cotti allo stato grezzo.',
        points: [
          'Nuovo blocco: il Rawer',
          'Ricette inverse per gli oggetti cotti',
          'Si integra con tutte le meccaniche di Create',
          'Compatibile al 100% con Create',
        ],
        review: 'Bravissimo creatore di mod. Lo consiglio sicuramente.',
      },
    },
  },
  services: {
    heading: 'Servizi',
    sub: 'Quattro servizi, tre pacchetti ciascuno. Scegli e ordina su Fiverr.',
    from: 'Da ${n}',
    open: 'Apri su Fiverr',
    packages: 'Pacchetti',
    days: '{n} giorni',
    revisions: '{n} rev.',
    chips: ['Consegna veloce', 'Revisioni incluse', 'Supporto dopo la consegna'],
    items: {
      mod: { title: 'Mod', lead: 'Nuovi oggetti, blocchi, mob e meccaniche, come vera mod per Fabric, Forge o NeoForge.' },
      plugin: { title: 'Plugin', lead: 'Funzioni lato server per Paper e Spigot: comandi, GUI, economia, eventi. I giocatori non installano nulla.' },
      addon: { title: 'Addon', lead: 'Espandi una mod che già ami, come Create, con contenuti che si integrano alla perfezione.' },
      port: { title: 'Porting', lead: 'La tua mod o il tuo plugin portati sulla versione o sul loader che ti serve, testati in gioco.' },
    },
    more: {
      title: 'Hai in mente altro?',
      body: 'Raccontamelo su Fiverr. Di solito rispondo entro un giorno.',
    },
  },
  tools: { heading: 'Con cosa lavoro' },
  footer: { made: 'Fatto con', by: 'da Pigiazza' },
  notFound: { title: 'Pagina non trovata', back: 'Torna alla home' },
};

export default it;
