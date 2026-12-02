import type { Messages } from './types';

// I testi dicono solo cose vere: pacchetti, prezzi e tempi vengono dai gig su Fiverr.
const it: Messages = {
  nav: {
    home: 'Home',
    about: 'Chi sono',
    work: 'Progetti',
    services: 'Servizi',
    faq: 'FAQ',
    tools: 'Strumenti',
    contact: 'Contatti',
    fiverr: 'Assumimi',
    label: 'Sezioni',
    menuOpen: 'Apri il menu',
    menuClose: 'Chiudi il menu',
  },
  toggles: { lang: 'Lingua' },
  hero: {
    hello: 'Ciao, sono',
    roles: ['Developer', 'Game Developer', 'Minecraft Developer'],
    lead: 'Mod, plugin e addon per Minecraft fatti su misura, e porting delle tue mod sulla versione o sul loader che ti serve. Quando non programmo per i clienti, costruisco il mio gioco: Porch Pirates.',
    cta: 'Ordina su Fiverr',
    game: 'Scopri Porch Pirates',
    stats: [
      { value: '5.0', label: 'La valutazione media che mi danno i clienti su Fiverr' },
      { value: '$15', label: 'Il pacchetto più piccolo, per un porting semplice' },
      { value: '3h', label: 'La consegna più veloce finora' },
    ],
    scroll: 'Scorri in basso',
  },
  about: {
    heading: 'Chi sono',
    body: [
      'Scrivo il codice che fa fare a Minecraft esattamente quello che hai in mente. Sono Tommaso, in rete Pigiazza: sviluppatore italiano, lavoro in Java e Kotlin su Fabric, Forge, NeoForge, Quilt e Paper.',
      'Su Fiverr prendo la tua idea e la trasformo in qualcosa che gira davvero: una mod nuova, un plugin per il tuo server, un addon per una mod che usi già, o il porting su un’altra versione. Prima di consegnare provo tutto in gioco, ed è per questo che finora ogni recensione è da cinque stelle.',
      'Quando non lavoro per i clienti costruisco il mio gioco, Porch Pirates: un sandbox co-op da 1 a 4 giocatori, in Early Access su Steam dal 27 marzo 2027.',
    ],
    stepsHeading: 'Come funziona un ordine',
    steps: [
      { title: 'Scegli il pacchetto', body: 'Basic, Standard o Premium: prezzo, tempi e revisioni li vedi prima di pagare.' },
      { title: 'Raccontami l’idea', body: 'Cosa deve fare, su che versione e con quale loader. Screenshot ed esempi mi fanno partire più veloce.' },
      { title: 'Sviluppo e test', body: 'Scrivo il codice e lo provo in gioco, in single player e, se serve, in multiplayer.' },
      { title: 'Consegna', body: 'Ricevi i file in 2–10 giorni, con 1–3 revisioni incluse se vuoi cambiare qualcosa.' },
    ],
  },
  work: {
    heading: 'Progetti',
    sub: 'Il gioco che sto costruendo e i lavori fatti per i clienti su Fiverr. Ogni recensione: cinque stelle.',
    mine: 'Il mio gioco',
    clients: 'Lavori per i clienti',
    filters: { all: 'Tutti', port: 'Porting', addon: 'Addon' },
    stars: '5 stelle su 5',
    imageAlt: 'Il blocco Rawer di Create: Raw, una macchina in legno con cornice in pietra',
    game: {
      kind: 'Gioco',
      title: 'Porch Pirates',
      body: 'Di giorno consegni pacchi, di notte decidi quali tenerti. Un sandbox co-op da 1 a 4 giocatori in una città di mare romagnola.',
      tags: ['Co-op 1–4', 'Città di 3×3 km', 'Steam 2027'],
      cta: 'porchpirates.site',
      logoAlt: 'Logo di Porch Pirates',
      shots: [
        'Porto Celeste vista dal mare al tramonto',
        'Un ladro incappucciato scappa con un pacco mentre il corriere suona alla porta',
        'Il postino di Poste Celesti in divisa, su una via del centro',
        'Roy al bancone di Usato a Modo, sotto l’insegna Compro Oro',
        'Il Bar Sport, di notte',
        'La passeggiata sul mare',
      ],
      gallery: 'Screenshot',
    },
    items: {
      blockbuster: {
        kind: 'Porting',
        title: 'Blockbuster',
        body: 'La mod per machinima Blockbuster portata da Fabric a Forge 1.20.1, insieme alle cinque librerie che si porta dietro. Ogni funzione provata in gioco, in single player e in multiplayer, finché non si comportava come l’originale. Un problema segnalato dopo la prima consegna? Sistemato subito.',
        review: 'Ottimo, consegna veloce ed efficiente, super disponibile e competente.',
      },
      hugMarry: {
        kind: 'Porting',
        title: 'Hug & Marry',
        body: 'La mod Hug & Marry riportata da Minecraft 1.21.1 alla 1.20: registri, chiamate API e rendering riscritti per la versione precedente, poi provati in gioco.',
        review:
          'Molto veloce nelle risposte, sempre cortese e disponibile per ulteriori aggiunte e correzioni di bug anche dopo la consegna.',
      },
      createRaw: {
        kind: 'Addon',
        title: 'Create: Raw',
        body: 'Un addon per Create con un blocco nuovo, il Rawer: una fornace al contrario, che riporta gli oggetti cotti allo stato grezzo.',
        review: 'Bravissimo creatore di mod. Lo consiglio sicuramente.',
      },
    },
  },
  services: {
    heading: 'Servizi',
    sub: 'Quattro servizi, tre pacchetti ciascuno, prezzi chiari da subito. Più le richieste su misura.',
    from: 'da ${n}',
    pick: 'Scegli il servizio',
    order: 'Ordina su Fiverr',
    delivery: 'Consegna',
    revisions: 'Revisioni',
    days: '{n} giorni',
    custom: {
      title: 'Custom',
      lead: 'Una richiesta particolare che non sta in nessun pacchetto? La realizzo lo stesso.',
      quote: 'Su preventivo',
      body: 'Raccontami cosa ti serve: ti dico se si può fare, quanto costa e in quanto tempo, prima di cominciare.',
      examples: [
        'Datapack e funzioni',
        'Resource pack e modelli',
        'Setup e configurazione di server',
        'Fix e modifiche a mod o plugin esistenti',
        'Collegamenti a database e bot Discord',
        'Tutto il resto che ti viene in mente',
      ],
      cta: 'Chiedimi un preventivo',
    },
    items: {
      mod: {
        title: 'Mod',
        lead: 'Item, blocchi, mob e meccaniche nuove, scritti come una mod vera e propria.',
        packages: {
          basic: { name: 'Simple Mod', desc: 'Una mod semplice: un item, un blocco o un comando base.' },
          standard: { name: 'Custom Mod', desc: 'Una mod più avanzata con più funzioni: mob personalizzati, eventi, comandi o GUI.' },
          premium: { name: 'Advanced Mod', desc: 'Una mod complessa con funzioni avanzate, test completi e supporto prioritario.' },
        },
      },
      plugin: {
        title: 'Plugin',
        lead: 'Funzioni lato server: i tuoi giocatori le hanno senza installare niente.',
        packages: {
          basic: { name: 'Simple Plugin', desc: 'Un plugin semplice: un comando base, una GUI o una funzione.' },
          standard: { name: 'Custom Plugin', desc: 'Un plugin più avanzato con più funzioni: economia, gradi, eventi o GUI.' },
          premium: { name: 'Advanced Plugin', desc: 'Un plugin complesso con funzioni avanzate, test completi e supporto prioritario.' },
        },
      },
      addon: {
        title: 'Addon',
        lead: 'Contenuti nuovi per una mod che già usi, come Create, che sembrano parte dell’originale.',
        packages: {
          basic: { name: 'Simple Addon', desc: 'Un addon semplice per una mod esistente: un blocco, un item o un tipo di ricetta.' },
          standard: { name: 'Custom Addon', desc: 'Un addon più avanzato: nuove macchine, ricette o compatibilità con altre mod.' },
          premium: { name: 'Advanced Addon', desc: 'Un addon complesso con funzioni avanzate, test completi e supporto prioritario.' },
        },
      },
      port: {
        title: 'Porting',
        lead: 'La tua mod o il tuo plugin, portati sulla versione o sul loader che ti serve.',
        packages: {
          basic: { name: 'Simple Port', desc: 'Porting di una mod o di un plugin piccolo, con poche funzioni, a una versione.' },
          standard: { name: 'Standard Port', desc: 'Porting di una mod o di un plugin di medie dimensioni, con più funzioni.' },
          premium: { name: 'Advanced Port', desc: 'Porting di una mod o di un plugin grande, incluso il cambio di loader e test completi.' },
        },
      },
    },
  },
  faq: {
    heading: 'Domande frequenti',
    sub: 'Le domande che mi fanno più spesso prima di ordinare.',
    items: [
      {
        q: 'Come si ordina?',
        a: 'Apri il servizio che ti serve qui sopra e scegli il pacchetto su Fiverr. Non sai quale fa per te? Scrivimi lì prima di ordinare e te lo dico io.',
      },
      {
        q: 'Quanto costa?',
        a: 'Dipende dal servizio e dal pacchetto: porting da $15, plugin e addon da $20, mod da $25. Il pacchetto più completo è l’Advanced Mod a $60.',
      },
      {
        q: 'In quanto tempo consegni?',
        a: 'Da 2 giorni per un porting semplice fino a 10 giorni per i pacchetti Premium di mod, plugin e addon.',
      },
      {
        q: 'Con quali loader e versioni lavori?',
        a: 'Mod per Fabric, Forge, NeoForge e Quilt, plugin per Paper e Spigot. Dimmi la versione esatta di Minecraft e te la confermo prima dell’ordine.',
      },
      {
        q: 'E se dopo la consegna qualcosa non va?',
        a: 'Ogni pacchetto include da 1 a 3 revisioni. E come dicono le recensioni, aiuto anche con correzioni e aggiunte dopo la consegna.',
      },
      {
        q: 'Perché passare da Fiverr?',
        a: 'Il pagamento resta protetto finché non ricevi il lavoro, e lì trovi tutte le mie recensioni.',
      },
    ],
  },
  tools: {
    heading: 'Con cosa lavoro',
    sub: 'Quello che uso ogni giorno, dalle mod al mio gioco.',
    groups: { minecraft: 'Minecraft', game: 'Videogiochi', data: 'Database', workflow: 'Strumenti' },
  },
  contact: {
    also: 'Trovami anche su',
    heading: 'Hai un’idea da far girare in Minecraft?',
    sub: 'Raccontamela su Fiverr: di solito rispondo entro un giorno.',
    cta: 'Scrivimi su Fiverr',
    mail: 'Oppure via email',
  },
  cookies: {
    label: 'Cookie',
    text: 'Uso i cookie di Google Analytics per tracciare le visite: quante persone passano, da dove arrivano e cosa guardano. Niente pubblicità, e niente dati venduti.',
    note: 'Se rifiuti, il sito funziona lo stesso. Puoi cambiare idea dal link Cookie in fondo alla pagina.',
    close: 'Chiudi',
    accept: 'Accetta',
    reject: 'Rifiuta',
    manage: 'Cookie',
  },
  footer: { made: 'Fatto con', by: 'da Pigiazza' },
  notFound: { title: 'Pagina non trovata', back: 'Torna alla home' },
};

export default it;
