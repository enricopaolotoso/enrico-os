export const site = {
  name: 'Enrico Toso',
  fullName: 'Enrico Paolo Toso',
  alternateName: 'Enrico Paolo Toso',
  disambiguatingDescription: 'Enrico Toso, creatore di Raviez, lavora in Netmarket a Padova.',
  shortName: 'Enrico',
  title: 'Enrico Toso | Digital Builder tra Milano e Padova',
  description: 'Sono Enrico Paolo Toso. Sul mio desktop trovi il mio lavoro in Netmarket, le magliette di Raviez e i miei primi video su YouTube.',
  url: 'https://enricotoso.com',
  email: 'enricopaolotoso@gmail.com' as string | null,
  location: 'Milano / Padova, Italia',
  role: 'Digital Builder',
  socials: {
    instagram: 'https://instagram.com/enricotosoo',
    tiktok: 'https://tiktok.com/@enricotosoo',
    linkedin: 'https://linkedin.com/in/enricopaolotoso',
    youtube: 'https://youtube.com/@enricopaolotoso',
    spotify: 'https://open.spotify.com/user/31hw2lkqvzpj6ydjolecujt5xewy?si=N2NqBLwXQC-NCCcnK7sc7Q',
    raviez: null,
    netmarket: null
  } as Record<string, string | null>,
  affiliations: [
    { name: 'Netmarket', url: 'https://www.netmarket.it' },
    { name: 'Raviez', url: 'https://raviez.com' }
  ],
  knowsAbout: [
    'Branding',
    'Web Design',
    'E-commerce',
    'Digital Marketing',
    'Content Creation',
    'Artificial Intelligence',
    'WooCommerce',
    'Social Media',
    'Brand Strategy'
  ],
  projects: [
    {
      name: 'Raviez', kind: 'Abbigliamento', date: 'Dal 19 marzo 2025', image: '/photos/raviez/RAVIEZ_BLONDES-2.jpg',
      description: 'Ho iniziato a stampare sulle magliette le frasi che mi facevano ridere. Oggi seguo anche le foto, lo shop e le vendite.',
      stats: ['Circa 1.600 magliette vendute', 'Circa 7.000 follower su Instagram'], item: 'raviez'
    },
    {
      name: 'Netmarket', kind: 'Agenzia a Padova', date: 'Oggi', image: '/images/favicon-netmarket.png',
      description: 'Creo siti e negozi online. Mi occupo anche di come arrivano le richieste ai clienti e di quali passaggi si possono automatizzare.',
      stats: ['WooCommerce', 'CRM', 'Automazioni'], item: 'netmarket'
    },
    {
      name: 'JoyLife', kind: 'Eventi', date: '', image: '/images/joylife.jpg',
      description: 'Abbiamo messo insieme un calendario per chi cercava qualcosa da fare la sera. Poi siamo passati dall’altra parte e abbiamo organizzato anche noi degli eventi.',
      stats: ['Calendario', 'Eventi dal vivo'], item: 'joylife'
    },
    {
      name: 'Video e filtri', kind: 'Archivio', date: 'Dal 2014', image: '/images/copertina-video.jpg',
      description: 'Ho cominciato su YouTube. Poi ho creato filtri per Instagram e girato un corto con gli amici. Qui ho raccolto i file di quegli anni.',
      stats: ['Oltre 50 milioni di impression sui filtri', '300 persone al corto'], item: 'history'
    }
  ],
  notes: [
    {
      id: 'about', folder: 'Profilo', title: 'Chi sono',
      body: `Sono Enrico Paolo Toso, classe 2004. Online mi trovi come Enrico Toso. Vivo tra Milano e Padova.\n\nHo cominciato con i video. Oggi faccio siti in Netmarket e vendo magliette con Raviez. Per vedere come ci sono arrivato, sul desktop c’è la cartella “La mia storia”.`
    },
    {
      id: 'manifesto', folder: 'Profilo', title: 'Perché un Mac?',
      body: `Volevo farti curiosare tra i miei file. In una pagina con il curriculum non avrei mai saputo dove mettere un video del 2016 o la playlist che ascolto mentre scrivo codice. Qui stanno benissimo uno accanto all’altra.`
    },
    {
      id: 'timeline', folder: 'Archivio', title: 'Come nella vita',
      body: `Nel 2022, con il mio gruppo di amici, ho girato un cortometraggio di circa quindici minuti. Si chiamava “Come nella vita”.\n\nAbbiamo imparato sul set cosa vuol dire dirigere e coordinare le riprese. Alla proiezione abbiamo riempito un teatro. Trecento persone per vedere un quarto d’ora di film :)`
    },
    {
      id: 'principles', folder: 'Profilo', title: 'Dopo il clic',
      body: `Quando progetto un modulo, provo a seguirne il percorso fino a chi deve rispondere. Se per richiamare una persona bisogna ricopiare la sua email in tre posti, ho ancora del lavoro da fare.`
    },
    {
      id: 'raviez-results', folder: 'Raviez', title: 'Raviez in numeri',
      body: `Dal 19 marzo 2025, giorno in cui ho lanciato Raviez, ho venduto circa 1.600 magliette. Su Instagram siamo arrivati a circa 7.000 follower.\n\nQueste cifre si riferiscono a tutto il brand e non si aggiornano in tempo reale.\n\nAl prossimo lancio voglio capire meglio quanto resta su ogni maglietta una volta pagate produzione e spedizione.`
    }
  ]
};
