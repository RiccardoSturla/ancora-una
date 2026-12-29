import type { MixTopic } from './types';

export const algorithms: MixTopic = {
  id: 'algorithms',
  name: 'Algoritmi',
  color: '#ff7f33',
  ink: '#1c0e04',
  art: 'bars',
  mode: 'mix',
  concepts: [
    {
      id: 'algo-binary-search-bug',
      lesson: {
        title: 'Il bug nascosto nella ricerca binaria',
        body: 'Per anni la ricerca binaria della libreria Java calcolava il centro con (lo + hi) / 2. Con array enormi la somma superava il massimo intero e diventava negativa. Il problema fu raccontato nel 2006 da Joshua Bloch, che l’aveva scritta.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Nella ricerca binaria, come calcoli il centro senza rischiare l’overflow?',
          options: ['lo + (hi - lo) / 2', '(lo * hi) / 2', '(lo + hi) % 2', 'hi - lo / 2'],
          why: 'La differenza hi - lo sta sempre nei limiti. In Python gli interi non vanno in overflow.',
        },
      ],
    },
    {
      id: 'algo-two-heaps',
      lesson: {
        title: 'Una mediana in diretta con due heap',
        body: 'Per seguire la mediana di un flusso di numeri tieni la metà bassa in un max-heap e quella alta in un min-heap, bilanciati. La mediana è sempre in cima.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Segui la mediana di un flusso con due heap. Quanto costa inserire un nuovo numero?',
          options: ['O(log n)', 'O(1)', 'O(n)', 'O(n log n)'],
          why: 'Un inserimento e al massimo uno spostamento tra heap. Leggere la mediana è O(1).',
        },
      ],
    },
    {
      id: 'algo-bloom-filter',
      lesson: {
        title: 'Bloom filter: «no» è certo, «sì» è forse',
        body: 'È un array di bit con alcune funzioni hash. Dice se un elemento è già stato visto usando pochissima memoria. Se risponde no, è sicuro. Se risponde sì, può sbagliarsi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale errore non fa mai un Bloom filter classico?',
          options: ['Falsi negativi', 'Falsi positivi', 'Collisioni', 'Nessuno dei due'],
          why: 'I bit accesi non si spengono, quindi un elemento inserito risulta sempre presente.',
        },
      ],
    },
    {
      id: 'algo-union-find',
      lesson: {
        title: 'Union-Find è quasi gratis',
        body: 'Per sapere se due nodi sono collegati basta seguire i «genitori» fino alla radice. Accorciando i percorsi mentre li percorri e unendo per dimensione, il costo per operazione è in pratica costante.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In quale algoritmo Union-Find è il pezzo centrale?',
          options: ['Kruskal', 'Dijkstra', 'Quicksort', 'KMP'],
          why: 'Kruskal aggiunge un arco solo se collega due componenti diverse.',
        },
      ],
    },
    {
      id: 'algo-reservoir-sampling',
      lesson: {
        title: 'Pescare a caso senza sapere quanti sono',
        body: 'Vuoi una riga casuale da un flusso di lunghezza ignota. Tieni la prima, poi sostituiscila con la i-esima con probabilità 1/i. Alla fine ogni riga ha la stessa probabilità di essere quella rimasta. Si chiama reservoir sampling.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Reservoir sampling di una sola riga: con quale probabilità la quarta sostituisce la riga tenuta finora?',
          options: ['1/4', '1/2', '3/4', '1/3'],
          why: 'Per la i-esima riga è 1/i.',
        },
      ],
    },
    {
      id: 'algo-majority-vote',
      lesson: {
        title: 'Trovare la maggioranza con un contatore',
        body: 'Boyer-Moore tiene un candidato e un contatore: +1 se l’elemento coincide, −1 se è diverso, e a zero si cambia candidato. Se un elemento supera la metà del totale, è lui che resta.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanta memoria extra usa Boyer-Moore per trovare l’elemento di maggioranza?',
          options: ['O(1)', 'O(n)', 'O(log n)', 'O(√n)'],
          why: 'Un candidato e un numero. Se la maggioranza non è garantita, serve una seconda passata di verifica.',
        },
      ],
    },
    {
      id: 'algo-timsort',
      lesson: {
        title: 'Python ordina meglio ciò che è già quasi ordinato',
        body: 'Timsort, nato per Python nel 2002, cerca tratti già in ordine e li fonde. Sui dati reali, spesso ordinati a pezzi, fa molto meno lavoro.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto costa Timsort su una lista già ordinata?',
          options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
          why: 'Trova un unico tratto ordinato e ha finito.',
        },
      ],
    },
    {
      id: 'algo-build-heap',
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto costa costruire un heap da un array di n elementi?',
          options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
          why: 'Quasi tutti i nodi sono vicini alle foglie e scendono di poco: la somma è lineare. Inserirli uno a uno può costare O(n log n).',
        },
      ],
    },
    {
      id: 'algo-bellman-ford',
      exercises: [
        {
          type: 'choice',
          prompt:
            'Il grafo ha archi negativi, ma nessun ciclo negativo. Cosa usi per i cammini minimi da un nodo?',
          options: ['Bellman-Ford', 'Dijkstra', 'BFS', 'Kruskal'],
          why: 'Dijkstra considera definitivo un nodo troppo presto se dopo può arrivare uno sconto.',
        },
      ],
    },
    {
      id: 'algo-sliding-window',
      exercises: [
        {
          type: 'choice',
          prompt: 'La sottostringa più lunga senza caratteri ripetuti: quale tecnica?',
          options: ['Finestra scorrevole', 'Programmazione dinamica 2D', 'Backtracking', 'Ordinamento'],
          why: 'I due estremi avanzano soltanto, quindi il costo è O(n).',
        },
      ],
    },
    {
      id: 'algo-dict-worst-case',
      exercises: [
        {
          type: 'choice',
          prompt: 'Cercare una chiave in un dict Python nel caso peggiore costa…',
          options: ['O(n)', 'O(1)', 'O(log n)', 'O(n log n)'],
          why: 'In media è O(1), ma se tutte le chiavi collidono si scorre tutto.',
        },
      ],
    },
    {
      id: 'algo-quicksort-worst-case',
      exercises: [
        {
          type: 'choice',
          prompt: 'Qual è il caso peggiore di Quicksort?',
          options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(2ⁿ)'],
          why: 'Capita quando il pivot è sempre un estremo. Un pivot casuale lo rende molto improbabile.',
        },
      ],
    },
    {
      id: 'algo-binary-search-steps',
      exercises: [
        {
          type: 'estimate',
          prompt:
            'Quanti confronti servono al massimo, circa, per cercare tra un miliardo di elementi ordinati?',
          answer: 30,
          min: 5,
          max: 150,
          step: 1,
          unit: 'passi',
          why: '2³⁰ è circa 1,07 miliardi: ogni passo dimezza.',
        },
      ],
    },
  ],
};
