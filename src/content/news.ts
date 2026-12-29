import type { NewsTopic } from './types';

/**
 * Every item needs a primary source and the date of the event.
 * Items stop appearing 120 days after their date.
 */
export const news: NewsTopic = {
  id: 'news',
  name: 'Novità tech',
  color: '#c62828',
  ink: '#ffffff',
  art: 'waves',
  mode: 'news',
  concepts: [
    {
      id: 'news-opus-5-6',
      date: '2026-12-21',
      lesson: {
        title: 'Escono Claude Opus 5.6 e Sonnet 5.6',
        body: 'Opus 5.6 è pensato per lavori lunghi da agente, Sonnet 5.6 per compiti ben delimitati. Occhio se usi le API: su Sonnet 5.6 il ragionamento è sempre attivo e l’impegno predefinito è «medium», non più «high».',
        source: 'https://platform.claude.com/docs/en/release-notes/overview',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Passi il tuo codice da Sonnet 5.5 a 5.6 e le risposte sono meno approfondite. Cosa controlli?',
          options: [
            'Il livello di impegno, ora «medium»',
            'La lunghezza del prompt',
            'La lingua della richiesta',
            'Il numero di token in ingresso',
          ],
          why: 'Il valore predefinito è cambiato: se ti serviva «high», va impostato a mano.',
        },
      ],
    },
    {
      id: 'news-mcp-skills',
      date: '2026-12-18',
      lesson: {
        title: 'Le skill arrivano anche dai server MCP',
        body: 'Da Claude Code 2.1.353 le skill fornite dai server MCP sono disponibili per tutti, non più in beta. Un server può quindi portare con sé sia gli strumenti sia le istruzioni per usarli bene.',
        source: 'https://code.claude.com/docs/en/changelog',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa può offrire ora un server MCP a Claude Code, oltre agli strumenti?',
          options: ['Skill', 'Modelli', 'Abbonamenti', 'Temi grafici'],
          why: 'Gli strumenti dicono cosa si può fare, le skill spiegano come farlo.',
        },
      ],
    },
    {
      id: 'news-typescript-7-1',
      date: '2026-12-17',
      lesson: {
        title: 'TypeScript 7.1 ritrova la sua API',
        body: 'TypeScript 7, uscito a luglio, è la versione riscritta in codice nativo e circa 10 volte più veloce, ma era arrivata senza API per gli altri programmi. La 7.1 ne porta una nuova, e capisce meglio file misti come quelli di Vue e Astro.',
        source: 'https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa mancava a TypeScript 7.0 e arriva con la 7.1?',
          options: ['Un’API per altri programmi', 'La velocità', 'I tipi generici', 'Il supporto a Windows'],
          why: 'Senza API, linter ed editor che si appoggiano al compilatore non potevano usarlo direttamente.',
        },
      ],
    },
    {
      id: 'news-next-webpack',
      date: '2026-12-16',
      lesson: {
        title: 'Next.js dice addio a webpack',
        body: 'Next.js 17, previsto a inizio 2027, toglierà il supporto a webpack: resterà solo Turbopack. Chi non può migrare subito ha tempo, perché Next.js 16 sarà mantenuto fino a fine 2028.',
        source: 'https://nextjs.org/blog/deprecating-webpack-support-as-nextjs-moves-to-turbopack',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Hai un progetto Next.js con una configurazione webpack complicata. Cosa puoi fare?',
          options: [
            'Restare su Next.js 16 e migrare con calma',
            'Passare subito a Next.js 17',
            'Niente, smetterà di funzionare a gennaio',
            'Tornare a Next.js 12',
          ],
          why: 'La versione 16 riceve supporto a lungo termine fino a fine 2028.',
        },
      ],
    },
    {
      id: 'news-async-tools',
      date: '2026-12-09',
      lesson: {
        title: 'Gli agenti non aspettano più gli strumenti lenti',
        body: 'Con gli «async tools» delle API di Claude puoi rispondere subito a una chiamata lenta dicendo che è in corso, e mandare il risultato vero più tardi. Nel frattempo il modello continua a lavorare.',
        source: 'https://platform.claude.com/docs/en/release-notes/overview',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Uno strumento impiega 3 minuti. Cosa restituisci subito con gli async tools?',
          options: ['Che è ancora in corso', 'Un errore', 'Un risultato inventato', 'Niente, blocchi tutto'],
          why: 'Lo stato è «running». Il risultato arriva in un messaggio successivo.',
        },
      ],
    },
    {
      id: 'news-next-go',
      date: '2026-12-02',
      lesson: {
        title: 'Next.js 16.5 parla anche Go',
        body: 'Con un file route.go puoi scrivere in Go un endpoint di un’app Next.js. È ancora sperimentale. Nella stessa versione è iniziata la riscrittura in Go del server che fa girare l’app in produzione.',
        source: 'https://nextjs.org/blog/native-languages-in-nextjs',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa si può scrivere in Go in Next.js 16.5?',
          options: ['Gli endpoint', 'I componenti React', 'Gli stili', 'I test'],
          why: 'Le pagine restano in JavaScript o TypeScript. Go serve per i route handler.',
        },
      ],
    },
    {
      id: 'news-skills-foundation',
      date: '2026-10-22',
      lesson: {
        title: 'Le Agent Skills non sono più solo di Anthropic',
        body: 'Anthropic dona lo standard delle Agent Skills alla Agentic AI Foundation. Secondo l’annuncio lo hanno già adottato più di 70 piattaforme, tra cui ChatGPT, Cursor, GitHub Copilot e VS Code.',
        source: 'https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa significa in pratica per una skill che hai scritto per Claude?',
          options: [
            'Può funzionare anche in altri strumenti',
            'Diventa a pagamento',
            'Va riscritta da zero',
            'Funziona solo online',
          ],
          why: 'Lo stesso formato è letto da prodotti di aziende diverse.',
        },
      ],
    },
    {
      id: 'news-python-3-15',
      date: '2026-10-09',
      lesson: {
        title: 'Python 3.15 importa solo quando serve',
        body: 'La nuova parola chiave «lazy» davanti a un import rimanda il caricamento del modulo al primo uso, così i programmi partono prima. Funziona solo a livello di modulo, non dentro le funzioni.',
        source: 'https://docs.python.org/3.15/whatsnew/3.15.html',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quando viene caricato un modulo importato con «lazy»?',
          options: [
            'Al primo uso del suo nome',
            'All’avvio del programma',
            'Alla fine del programma',
            'Solo durante i test',
          ],
          why: 'Se in quell’esecuzione non lo usi mai, non viene caricato affatto.',
        },
      ],
    },
    {
      id: 'news-python-frozendict',
      date: '2026-10-09',
      lesson: {
        title: 'Un dizionario che non si può modificare',
        body: 'Python 3.15 aggiunge «frozendict» tra i tipi integrati. Dopo la creazione non cambia più, quindi può fare da chiave in un altro dizionario, se anche il suo contenuto lo permette.',
        source: 'https://docs.python.org/3.15/whatsnew/3.15.html',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa puoi fare con un frozendict e non con un dict?',
          options: [
            'Usarlo come chiave di un dizionario',
            'Aggiungere elementi',
            'Leggere i valori per chiave',
            'Scorrere le chiavi',
          ],
          why: 'Le chiavi devono essere hashable, e un dict normale non lo è.',
        },
      ],
    },
    {
      id: 'news-deno-cloudflare',
      date: '2026-10-09',
      lesson: {
        title: 'Il team di Deno passa a Cloudflare',
        body: 'Tutto il team entra in Cloudflare. Il runtime Deno riceverà ancora un anno di correzioni mensili, Deno Deploy resterà attivo per sei mesi. Il registro di pacchetti JSR invece continua.',
        source: 'https://deno.com/blog/cloudflare',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un tuo progetto gira su Deno Deploy. Cosa conviene fare?',
          options: [
            'Pianificare lo spostamento entro sei mesi',
            'Niente, resta tutto com’è',
            'Riscriverlo in Python',
            'Smettere di usare JSR',
          ],
          why: 'Dall’annuncio del 9 ottobre 2026, il servizio resta attivo solo per sei mesi.',
        },
      ],
    },
    {
      id: 'news-polars-2',
      date: '2026-10-06',
      lesson: {
        title: 'Polars 2.0 non si spaventa se finisce la RAM',
        body: 'La nuova versione usa da sola il disco quando i dati occupano circa l’80% della memoria disponibile. Aggiunge anche un ordinamento che lavora a pezzi, senza caricare tutto insieme.',
        source: 'https://github.com/pola-rs/polars/releases/tag/py-2.0.0',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa fa Polars 2.0 quando la memoria sta per finire?',
          options: [
            'Si appoggia al disco',
            'Si ferma con un errore',
            'Scarta le righe vecchie',
            'Usa la GPU',
          ],
          why: 'Si chiama elaborazione «out-of-core», e ora è attiva senza configurarla.',
        },
      ],
    },
    {
      id: 'news-react-19-3',
      date: '2026-09-09',
      lesson: {
        title: 'React 19.3 rende stabili le View Transitions',
        body: 'Le animazioni tra una schermata e l’altra, gestite dal browser, non sono più sperimentali in React. Diventano stabili anche i Fragment Refs, che permettono di raggiungere gli elementi di un gruppo senza un contenitore in più.',
        source: 'https://react.dev/blog/2026/09/09/react-19-3',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A cosa servono le View Transitions?',
          options: [
            'Animare il passaggio tra due stati della pagina',
            'Tradurre le pagine',
            'Salvare i dati offline',
            'Caricare prima le immagini',
          ],
          why: 'Il browser fotografa il prima e il dopo e anima la differenza.',
        },
      ],
    },
  ],
};
