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
      lesson: {
        title: 'Costruire un heap costa meno di quanto sembri',
        body: 'Un heap è un albero in cui ogni nodo è più piccolo dei suoi figli, quindi il minimo è sempre in cima. Partendo da un array si sistemano i nodi dal basso verso l’alto: metà sono foglie e non richiedono lavoro.',
      },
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
      lesson: {
        title: 'Quando una strada ti fa guadagnare',
        body: 'In alcuni grafi un arco può avere peso negativo, per esempio uno sconto. Bellman-Ford riguarda tutti gli archi più volte e accetta anche questi casi. È più lento di Dijkstra, ma si accorge anche dei cicli che farebbero scendere il costo all’infinito.',
      },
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
      lesson: {
        title: 'Una finestra che scorre sul testo',
        body: 'Per cercare un tratto con una certa proprietà non serve ripartire ogni volta da zero. Si tiene una finestra: si allarga a destra finché la regola vale e si stringe da sinistra quando si rompe.',
      },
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
      lesson: {
        title: 'Il dizionario veloce, quasi sempre',
        body: 'Un dict di Python calcola l’hash della chiave e va dritto alla casella giusta. Se due chiavi finiscono nella stessa casella deve cercare altrove. Di solito capita di rado, e la ricerca non dipende da quanti elementi ci sono.',
      },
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
      lesson: {
        title: 'Il punto debole di Quicksort',
        body: 'Quicksort sceglie un elemento, il pivot, mette i più piccoli da una parte e i più grandi dall’altra, poi ripete. Va veloce se le due parti sono simili. Se il pivot è sempre il più piccolo, ogni giro sistema un solo elemento.',
      },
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
      lesson: {
        title: 'Indovinare un numero tra un miliardo',
        body: 'Se cerchi in un elenco ordinato, guarda nel mezzo: a ogni domanda scarti metà degli elementi. Raddoppiare l’elenco costa solo un passo in più. Con mille elementi bastano circa 10 passi.',
      },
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
    {
      id: 'algo-birthday',
      lesson: {
        title: 'In 23 bastano due compleanni uguali',
        body: 'Con 23 persone in una stanza la probabilità che due compiano gli anni lo stesso giorno supera il 50%. Contano le coppie, che sono 253. Per lo stesso motivo due file diversi possono avere la stessa impronta hash molto prima di quanto sembri.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quante persone bastano per avere più del 50% di probabilità di due compleanni uguali?',
          options: ['23', '183', '57', '365'],
          why: '23 persone formano 253 coppie, e ogni coppia è un’occasione.',
        },
      ],
    },
    {
      id: 'algo-greedy-coins',
      lesson: {
        title: 'Scegliere sempre il meglio può costare caro',
        body: 'Con monete da 1, 3 e 4 devi dare 6 di resto. Prendendo ogni volta la moneta più grande dai 4 + 1 + 1. Bastavano due monete da 3. Un algoritmo «greedy» è veloce, ma va dimostrato che funzioni per quel problema.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Hai monete da 1, 3 e 4 e devi dare 6 di resto. Quante monete servono al minimo?',
          options: ['2', '3', '4', '1'],
          why: '3 + 3. Partire dalla moneta più grande porta a usarne tre.',
        },
      ],
    },
    {
      id: 'algo-memoization',
      lesson: {
        title: 'Non rifare lo stesso conto',
        body: 'Calcolare i numeri di Fibonacci seguendo la definizione ripete gli stessi conti milioni di volte. Se salvi ogni risultato la prima volta che lo trovi, per il cinquantesimo numero bastano circa 50 passi. È la memoization.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa fa la memoization?',
          options: [
            'Salva i risultati già calcolati per riusarli',
            'Ordina i dati prima di usarli',
            'Divide il lavoro tra più computer',
          ],
          why: 'Scambia un po’ di memoria con moltissimo tempo.',
        },
      ],
    },
    {
      id: 'algo-floating-point',
      lesson: {
        title: '0,1 + 0,2 non fa 0,3',
        body: 'In binario 0,1 è un numero periodico, come un terzo in decimale. Il computer lo arrotonda, e in molti linguaggi 0,1 + 0,2 dà 0,30000000000000004. Per il denaro si usano centesimi interi o tipi decimali.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come conviene salvare gli importi in euro in un programma?',
          options: ['In centesimi, con numeri interi', 'In euro, con numeri a virgola mobile', 'Come testo'],
          why: 'Gli interi si sommano senza arrotondamenti.',
        },
      ],
    },
    {
      id: 'algo-p-vs-np',
      lesson: {
        title: 'Controllare è più facile che trovare',
        body: 'Verificare un sudoku risolto è veloce, risolverne uno enorme no. P contro NP chiede se ogni problema facile da controllare sia anche facile da risolvere. Quasi tutti pensano di no, ma nessuno l’ha dimostrato: c’è in palio un milione di dollari.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa chiede il problema P contro NP?',
          options: [
            'Se ciò che si verifica in fretta si risolve in fretta',
            'Se i computer possono pensare',
            'Se esistono numeri primi infiniti',
          ],
          why: 'È uno dei sette problemi del millennio del Clay Mathematics Institute.',
        },
      ],
    },
    {
      id: 'algo-lru-cache',
      lesson: {
        title: 'Butta ciò che non usi da più tempo',
        body: 'Una cache ha poco spazio: quando è piena, qualcosa deve uscire. La regola LRU elimina l’elemento usato meno di recente. Con una tabella hash e una lista collegata, leggere e aggiornare costa O(1).',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Una cache LRU è piena. Quale elemento elimina?',
          options: ['Quello non usato da più tempo', 'Quello più grande', 'L’ultimo inserito'],
          why: 'LRU sta per «least recently used».',
        },
      ],
    },
    {
      id: 'algo-pagerank',
      lesson: {
        title: 'Un link è un voto',
        body: 'Il primo Google ordinava le pagine con PageRank: una pagina conta se la linkano pagine che contano. Sembra un giro vizioso, ma basta ripetere il calcolo e i valori si stabilizzano. È la probabilità di finire lì cliccando a caso.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Secondo PageRank, che cosa rende importante una pagina web?',
          options: [
            'I link da altre pagine importanti',
            'Il numero di parole che contiene',
            'Quanto è recente',
          ],
          why: 'Un link da una pagina importante pesa più di cento link da pagine sconosciute.',
        },
      ],
    },
    {
      id: 'algo-public-key',
      lesson: {
        title: 'Un lucchetto che chiunque può chiudere',
        body: 'Nella crittografia a chiave pubblica distribuisci a tutti un lucchetto aperto e tieni per te la chiave. Chiunque può chiudere un messaggio, solo tu puoi aprirlo. RSA si basa sul fatto che moltiplicare due primi enormi è facile, e tornare indietro no.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Nella crittografia a chiave pubblica, quale chiave serve per leggere un messaggio cifrato per te?',
          options: ['La tua chiave privata', 'La tua chiave pubblica', 'La chiave privata di chi scrive'],
          why: 'Quella pubblica serve a cifrare, e può averla chiunque.',
        },
      ],
    },
    {
      id: 'algo-huffman',
      lesson: {
        title: 'Le lettere frequenti in poco spazio',
        body: 'Nel codice Morse la E è un solo punto. La codifica di Huffman fa lo stesso in modo ottimale: simboli frequenti con pochi bit, rari con molti, e nessun codice è l’inizio di un altro. La usano ancora ZIP e JPEG.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come risparmia spazio la codifica di Huffman?',
          options: [
            'Dà codici corti ai simboli frequenti',
            'Elimina i simboli rari',
            'Mette i simboli in ordine alfabetico',
          ],
          why: 'È senza perdita: si torna esattamente al testo di partenza.',
        },
      ],
    },
    {
      id: 'algo-database-index',
      lesson: {
        title: 'Perché un indice accelera una ricerca',
        body: 'Senza indice un database legge tutte le righe. Con un indice, di solito un albero B, trova una riga tra milioni in pochi passi. In cambio ogni inserimento è un po’ più lento, perché va aggiornato anche l’indice.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa peggiora aggiungendo un indice a una tabella di un database?',
          options: ['La velocità di scrittura', 'La velocità delle ricerche', 'La precisione dei risultati'],
          why: 'Per questo non si mette un indice su ogni colonna.',
        },
      ],
    },
    {
      id: 'algo-stable-sort',
      lesson: {
        title: 'Ordinare senza mescolare i pari',
        body: 'Un ordinamento è stabile se gli elementi uguali restano nell’ordine di prima. Hai una lista per nome e la ordini per città: con un algoritmo stabile, dentro ogni città i nomi restano in ordine alfabetico.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Ordini per città una lista già in ordine di nome, con un ordinamento stabile. Dentro ogni città…',
          options: [
            'i nomi restano in ordine alfabetico',
            'i nomi sono in ordine casuale',
            'i nomi sono al contrario',
          ],
          why: 'Merge sort e Timsort sono stabili, quicksort di solito no.',
        },
      ],
    },
    {
      id: 'algo-topological-sort',
      lesson: {
        title: 'Prima i calzini, poi le scarpe',
        body: 'Se alcune attività dipendono da altre, l’ordinamento topologico trova una sequenza che rispetta tutte le dipendenze. Lo usano i gestori di pacchetti e i fogli di calcolo. Se c’è un ciclo, «A prima di B prima di A», non esiste soluzione.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quando è impossibile ordinare delle attività rispettando le dipendenze?',
          options: [
            'Quando le dipendenze formano un ciclo',
            'Quando sono più di mille',
            'Quando due sono indipendenti',
          ],
          why: 'È l’errore che un foglio di calcolo chiama «riferimento circolare».',
        },
      ],
    },
    {
      id: 'algo-halting',
      lesson: {
        title: 'Il programma che nessuno può scrivere',
        body: 'Nel 1936 Alan Turing dimostrò che nessun programma può dire, per qualsiasi altro programma, se prima o poi si fermerà. Non è questione di computer lenti: è impossibile per principio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa dimostrò Alan Turing sul problema della fermata?',
          options: [
            'Nessun programma può risolverlo in tutti i casi',
            'Serve un computer più veloce',
            'Ogni programma prima o poi si ferma',
          ],
          why: 'Per molti programmi singoli si può rispondere. È la regola generale che non esiste.',
        },
      ],
    },
    {
      id: 'algo-race-condition',
      lesson: {
        title: 'Due prelievi, un solo saldo',
        body: 'Due programmi leggono insieme un saldo di 100, tolgono 30 ciascuno e scrivono 70. Sono usciti 60 euro, ma il saldo è sceso solo di 30. È una race condition: il risultato dipende da chi arriva prima.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Due programmi leggono 100, tolgono 30 ciascuno e salvano 70. Come si evita l’errore?',
          options: [
            'Lasciando lavorare sul saldo uno alla volta',
            'Usando un computer più veloce',
            'Leggendo il saldo due volte',
          ],
          why: 'Lock e transazioni rendono indivisibile la sequenza leggi, calcola, scrivi.',
        },
      ],
    },
    {
      id: 'algo-dijkstra',
      lesson: {
        title: 'La strada più breve, un passo alla volta',
        body: 'L’algoritmo di Dijkstra parte da un punto e visita sempre il luogo non ancora visitato più vicino. Quando ci arriva, quella distanza è definitiva. L’idea venne a Edsger Dijkstra nel 1956, in un bar, in circa venti minuti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale luogo visita ogni volta l’algoritmo di Dijkstra?',
          options: [
            'Il più vicino alla partenza tra quelli non visitati',
            'Il più vicino all’arrivo',
            'Uno a caso',
          ],
          why: 'Così, con distanze mai negative, nessuna strada scoperta dopo può essere più corta.',
        },
      ],
    },
  ],
};
