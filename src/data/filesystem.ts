export type FileSystemItemType =
  | 'folder'
  | 'image'
  | 'video'
  | 'document'
  | 'pdf'
  | 'link'
  | 'note'
  | 'app'
  | 'audio'
  | 'playlist';

export type FileSystemItemAspectRatio =
  | 'square'
  | 'horizontal'
  | 'vertical'
  | 'wide'
  | 'portrait'
  | 'auto';

export type FileSystemItem = {
  id: string;
  name: string;
  type: FileSystemItemType;
  path: string;
  icon?: string;
  thumbnail?: string;
  favicon?: string;
  aspectRatio?: FileSystemItemAspectRatio;
  width?: number;
  height?: number;
  mimeType?: string;
  description?: string;
  url?: string;
  link?: string;
  external?: boolean;
  app?: string;
  noteId?: string;
  children?: FileSystemItem[];
  content?: string;
};

export const fileSystem: FileSystemItem = {
  id: 'desktop',
  name: 'Desktop',
  type: 'folder',
  path: '/Desktop',
  description: 'Il desktop del mio portfolio.',
  children: [
    {
      id: 'readme',
      name: 'README.md',
      type: 'document',
      path: '/Desktop/README.md',
      icon: 'MD',
      aspectRatio: 'portrait',
      mimeType: 'text/markdown',
      description: 'Da dove cominciare se hai appena aperto il mio Mac.',
      content: `Ciao, sono Enrico.

Sul desktop c’è un video che ho pubblicato su YouTube nel 2016. Avevo dodici anni, più o meno. È uno dei file più vecchi che ho lasciato qui.

Nel 2020 ho iniziato a creare filtri per le mie storie su Instagram. Poi li ho proposti anche a locali, eventi e artisti. Qualche anno dopo, con un gruppo di amici, ho riempito un teatro per un corto di un quarto d’ora.

Oggi passo da Padova a Milano, dai siti che realizzo in Netmarket alle magliette di Raviez. A volte il lavoro è scegliere una frase da stampare. Altre volte è capire dove finisce la richiesta che hai appena inviato da un sito.

Ho lasciato le cose un po’ sparse, come sul mio Mac.

Apri “La mia storia” per andare in ordine. In “Raviez” trovi le foto e i numeri del brand. Se invece vuoi sapere cosa ascolto mentre lavoro, c’è Spotify nel Dock.

Per scrivermi apri Mail. E se ti piacciono i vecchi video, prova a digitare 2016 nel Terminale.`
    },
    {
      id: 'raviez',
      name: 'Raviez',
      type: 'folder',
      path: '/Desktop/Raviez',
      description:
        'Le magliette che disegno e vendo dal 19 marzo 2025.',
      children: [
        {
          id: 'raviez-results',
          name: 'Risultati.note',
          type: 'note',
          path: '/Desktop/Raviez/Risultati.note',
          aspectRatio: 'portrait',
          mimeType: 'text/plain',
          noteId: 'raviez-results',
          description:
            'Quante magliette ho venduto dal 19 marzo 2025.'
        },
        {
          id: 'raviez-overview',
          name: 'La storia di Raviez.md',
          type: 'document',
          path: '/Desktop/Raviez/La storia di Raviez.md',
          icon: 'MD',
          aspectRatio: 'portrait',
          mimeType: 'text/markdown',
          description:
            'Dalla prima frase stampata alle foto per lo shop.',
          content: `Raviez, dal 19 marzo 2025

“Pausa Terea”. Due parole che di solito si dicono prima di uscire dall’ufficio. Io le ho messe su una maglietta.

Mi piace quando basta leggere la scritta per pensare a una persona precisa. È questo che intendo quando scrivo “clothing freedom of speech”.

Se apri Foto trovi Pausa Terea, Blondes e altri pezzi che abbiamo scattato per il sito. Per ogni uscita scelgo cosa stampare, come fotografarlo e come presentarlo sullo shop. Poi guardo gli ordini e faccio i conti con taglie, spedizioni e margini.

Nella nota Risultati ho lasciato i numeri complessivi di Raviez. Per vedere cosa è disponibile oggi, apri raviez.com dalla cartella.`
        },
        {
          id: 'raviez-photos',
          name: 'Foto',
          type: 'folder',
          path: '/Desktop/Raviez/Foto',
          description: 'Cartella dedicata alle immagini e agli scatti del progetto Raviez.',
          children: [
            {
              id: 'raviez-photo',
              name: 'raviez ok.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/raviez ok.jpg',
              thumbnail: '/photos/raviez%20ok.jpg',
              aspectRatio: 'vertical',
              width: 1000,
              height: 1250,
              mimeType: 'image/jpeg',
              url: '/photos/raviez%20ok.jpg',
              description: 'Immagine dall’archivio visuale di Raviez.'
            },
            {
              id: 'raviez-photo-blondes',
              name: 'RAVIEZ_BLONDES-2.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/RAVIEZ_BLONDES-2.jpg',
              thumbnail: '/photos/raviez/RAVIEZ_BLONDES-2.jpg',
              aspectRatio: 'square',
              width: 1000,
              height: 1000,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/RAVIEZ_BLONDES-2.jpg',
              description: 'Visual Raviez dall’archivio fotografico del brand.'
            },
            {
              id: 'raviez-photo-not-rude',
              name: 'RAVIEZ_NOT-RUDE-1.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/RAVIEZ_NOT-RUDE-1.jpg',
              thumbnail: '/photos/raviez/RAVIEZ_NOT-RUDE-1.jpg',
              aspectRatio: 'square',
              width: 1000,
              height: 1000,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/RAVIEZ_NOT-RUDE-1.jpg',
              description: 'Visual Raviez dall’archivio fotografico del brand.'
            },
            {
              id: 'raviez-photo-salepepe',
              name: 'RAVIEZ_SALEPEPE-1.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/RAVIEZ_SALEPEPE-1.jpg',
              thumbnail: '/photos/raviez/RAVIEZ_SALEPEPE-1.jpg',
              aspectRatio: 'square',
              width: 1000,
              height: 1000,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/RAVIEZ_SALEPEPE-1.jpg',
              description: 'Visual Raviez dall’archivio fotografico del brand.'
            },
            {
              id: 'raviez-photo-tiktok-repost',
              name: 'RAVIEZ_TIKTOK-REPOST-2.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/RAVIEZ_TIKTOK-REPOST-2.jpg',
              thumbnail: '/photos/raviez/RAVIEZ_TIKTOK-REPOST-2.jpg',
              aspectRatio: 'square',
              width: 1000,
              height: 1000,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/RAVIEZ_TIKTOK-REPOST-2.jpg',
              description: 'Visual Raviez dall’archivio fotografico del brand.'
            },
            {
              id: 'raviez-photo-guilty-pleasure-hero',
              name: 'guilty-pleasure-raviez-hero.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/guilty-pleasure-raviez-hero.jpg',
              thumbnail: '/photos/raviez/guilty-pleasure-raviez-hero.jpg',
              aspectRatio: 'wide',
              width: 1920,
              height: 1080,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/guilty-pleasure-raviez-hero.jpg',
              description: 'Hero visual Raviez dall’archivio fotografico del brand.'
            },
            {
              id: 'raviez-photo-laure-ad-honorem-hero',
              name: 'hero-raviez-laure-ad-honorem.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/hero-raviez-laure-ad-honorem.jpg',
              thumbnail: '/photos/raviez/hero-raviez-laure-ad-honorem.jpg',
              aspectRatio: 'wide',
              width: 1920,
              height: 1080,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/hero-raviez-laure-ad-honorem.jpg',
              description: 'Hero visual Raviez dall’archivio fotografico del brand.'
            },
            {
              id: 'raviez-photo-pausa-terea',
              name: 'img-002-tshirt-pausa-terea-raviez-2.webp',
              type: 'image',
              path: '/Desktop/Raviez/Foto/img-002-tshirt-pausa-terea-raviez-2.webp',
              thumbnail: '/photos/raviez/img-002-tshirt-pausa-terea-raviez-2.webp',
              aspectRatio: 'square',
              width: 1024,
              height: 1024,
              mimeType: 'image/webp',
              url: '/photos/raviez/img-002-tshirt-pausa-terea-raviez-2.webp',
              description: 'Foto prodotto Raviez dall’archivio del brand.'
            },
            {
              id: 'raviez-photo-dirty-dancing',
              name: 'raviez-dirty-dancing.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/raviez-dirty-dancing.jpg',
              thumbnail: '/photos/raviez/raviez-dirty-dancing.jpg',
              aspectRatio: 'vertical',
              width: 1000,
              height: 1250,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/raviez-dirty-dancing.jpg',
              description: 'Foto prodotto Raviez dall’archivio del brand.'
            },
            {
              id: 'raviez-photo-felpe-menu',
              name: 'raviez-felpe-menu.webp',
              type: 'image',
              path: '/Desktop/Raviez/Foto/raviez-felpe-menu.webp',
              thumbnail: '/photos/raviez/raviez-felpe-menu.webp',
              aspectRatio: 'vertical',
              width: 1200,
              height: 1600,
              mimeType: 'image/webp',
              url: '/photos/raviez/raviez-felpe-menu.webp',
              description: 'Foto prodotto Raviez dall’archivio del brand.'
            },
            {
              id: 'raviez-photo-tappeto',
              name: 'tappeto-1-web-e1746633138911.jpg',
              type: 'image',
              path: '/Desktop/Raviez/Foto/tappeto-1-web-e1746633138911.jpg',
              thumbnail: '/photos/raviez/tappeto-1-web-e1746633138911.jpg',
              aspectRatio: 'horizontal',
              width: 1250,
              height: 1000,
              mimeType: 'image/jpeg',
              url: '/photos/raviez/tappeto-1-web-e1746633138911.jpg',
              description: 'Foto prodotto Raviez dall’archivio del brand.'
            }
          ]
        },
        {
          id: 'raviez-shop',
          name: 'raviez.com',
          type: 'link',
          path: '/Desktop/Raviez/raviez.com',
          aspectRatio: 'horizontal',
          favicon: '/images/favicon-raviez.png',
          description: 'Sito ufficiale di Raviez.',
          url: 'https://raviez.com',
          external: true
        },
        {
          id: 'raviez-instagram',
          name: 'Instagram',
          type: 'link',
          path: '/Desktop/Raviez/Instagram',
          aspectRatio: 'square',
          favicon: '/apple-icons/app_instagram.webp',
          description: 'Profilo Instagram ufficiale di Raviez.',
          url: 'https://www.instagram.com/raviez.co/',
          external: true
        },
        {
          id: 'raviez-tiktok',
          name: 'TikTok',
          type: 'link',
          path: '/Desktop/Raviez/TikTok',
          aspectRatio: 'square',
          favicon: '/apple-icons/app_tiktok.webp',
          description: 'Profilo TikTok ufficiale di Raviez.',
          url: 'https://www.tiktok.com/@raviez.co',
          external: true
        }
      ]
    },
    {
      id: 'netmarket',
      name: 'Netmarket',
      type: 'folder',
      path: '/Desktop/Netmarket',
      description:
        'L’agenzia di Padova in cui sono cresciuto.',
      children: [
        {
          id: 'netmarket-profile',
          name: 'Netmarket.md',
          type: 'document',
          path: '/Desktop/Netmarket/Netmarket.md',
          icon: 'MD',
          aspectRatio: 'portrait',
          mimeType: 'text/markdown',
          description:
            'Come lavoro in agenzia, dal primo bozzetto alle automazioni.',
          content: `Netmarket · Padova

Sono cresciuto dentro Netmarket. Qui mi occupo dei siti dei clienti e di quello che succede dopo che una persona li ha visitati.

Prendi una richiesta di preventivo. Chi la riceve? Dove la ritrova il giorno dopo? Come fa il collega che richiama il cliente a sapere cosa si sono già detti?

È la parte che mi porta a lavorare sui processi, a scrivere software e a collegare tra loro moduli, CRM ed email. Uso anche l’AI per scrivere e rivedere il codice.

Gli strumenti che uso

Siti e negozi
WordPress, WooCommerce, Elementor, Astro

Codice
Visual Studio Code, GitHub, HTML, CSS, JavaScript, PHP

Grafica e video
Illustrator, Photoshop, Canva, CapCut, DaVinci Resolve, Higgsfield

Campagne e dati
Meta Ads, Google Ads, TikTok Ads, GA4, GTM, Brevo

AI
ChatGPT, Codex, Claude`
        },
        {
          id: 'netmarket-app',
          name: 'Progetti.app',
          type: 'app',
          path: '/Desktop/Netmarket/Progetti.app',
          icon: 'P',
          aspectRatio: 'square',
          app: 'projects',
          description: 'Apre l’app Progetti del portfolio.'
        },
        {
          id: 'netmarket-link',
          name: 'netmarket.it',
          type: 'link',
          path: '/Desktop/Netmarket/netmarket.it',
          icon: '↗',
          aspectRatio: 'horizontal',
          url: 'https://www.netmarket.it',
          favicon: '/images/favicon-netmarket.png',
          description: 'Sito ufficiale di Netmarket.'
        }
      ]
    },
    {
      id: 'youtube-2016',
      name: 'youtube2016.mp4',
      type: 'video',
      path: '/Desktop/youtube2016.mp4',
      thumbnail: '/images/copertina-video.jpg',
      aspectRatio: 'wide',
      width: 816,
      height: 452,
      mimeType: 'video/mp4',
      url: 'https://youtu.be/hTxmt7l1pao',
      external: true,
      description: 'Uno dei miei primi video YouTube, pubblicato nel 2016.'
    },
    {
      id: 'intervista-podcast',
      name: 'intervista podcast',
      type: 'video',
      path: '/Desktop/intervista podcast',
      thumbnail: '/images/intervista%20youtube%20podcast%20enrico%20toso%20enrico%20paolo%20toso.jpg',
      aspectRatio: 'wide',
      width: 320,
      height: 180,
      mimeType: 'video/mp4',
      url: 'https://www.youtube.com/watch?v=GGhU2WUxayk',
      external: true,
      description: 'Mi hanno invitato a raccontare il mio percorso in un podcast.'
    },
    {
      id: 'joylife',
      name: 'joylife.jpg',
      type: 'image',
      path: '/Desktop/joylife.jpg',
      thumbnail: '/images/joylife.jpg',
      aspectRatio: 'square',
      width: 1169,
      height: 1155,
      mimeType: 'image/jpeg',
      url: '/images/joylife.jpg',
      description:
        'Con JoyLife abbiamo raccolto gli eventi in un unico posto e ne abbiamo organizzati alcuni insieme ad altri gruppi.'
    },
    {
      id: 'filtri-mm',
      name: 'filtri-mm.jpg',
      type: 'image',
      path: '/Desktop/filtri-mm.jpg',
      thumbnail: '/images/filtri-mm.jpg',
      aspectRatio: 'vertical',
      width: 640,
      height: 1260,
      mimeType: 'image/jpeg',
      url: '/images/filtri-mm.jpg',
      description:
        'Ho iniziato con i miei filtri Instagram nel 2020. Poi li ho creati per discoteche, eventi, brand e influencer. In totale hanno superato 50 milioni di impression.'
    },
    {
      id: 'cir-come-nella-vita',
      name: 'cir-comenellavita.jpg',
      type: 'image',
      path: '/Desktop/cir-comenellavita.jpg',
      thumbnail: '/images/cir-comenellavita.jpg',
      aspectRatio: 'square',
      width: 1163,
      height: 1156,
      mimeType: 'image/jpeg',
      url: '/images/cir-comenellavita.jpg',
      description:
        'Nel 2022 io e i miei amici abbiamo girato “Come nella vita”. Quindici minuti di corto, un teatro pieno e 300 persone in sala.'
    }
  ]
};

// Reuse the original media so the chronological folder stays in sync.
const milestones = [
  ['youtube-2016', '2016 · YouTube'],
  ['filtri-mm', '2020 · I filtri Instagram'],
  ['cir-come-nella-vita', '2022 · Il corto in teatro'],
  ['raviez-photo', '19 marzo 2025 · Nasce Raviez'],
  ['netmarket-profile', 'Oggi · Netmarket']
];
fileSystem.children?.push({
  id: 'history', name: 'La mia storia', type: 'folder', path: '/Desktop/La mia storia',
  description: 'Dai primi video a quello che faccio oggi.',
  children: milestones.map(([id, name]) => {
    const item = flattenFileSystem().find(entry => entry.id === id);
    if (!item) throw new Error(`Missing milestone: ${id}`);
    return { ...item, id: `history-${id}`, name, path: `/Desktop/La mia storia/${name}` };
  })
});

export function flattenFileSystem(root: FileSystemItem = fileSystem): FileSystemItem[] {
  return [root, ...(root.children ?? []).flatMap((item) => flattenFileSystem(item))];
}

export function getFileSystemItemByPath(path: string): FileSystemItem | undefined {
  return flattenFileSystem().find((item) => item.path === path);
}
