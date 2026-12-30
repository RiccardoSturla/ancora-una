import type { MixTopic } from './types';

export const finance: MixTopic = {
  id: 'finance',
  name: 'Finanza e rischio',
  color: '#0a5a60',
  ink: '#ffffff',
  art: 'curves',
  mode: 'mix',
  concepts: [
    {
      id: 'fin-duration',
      lesson: {
        title: 'La duration in una riga',
        body: 'Se un’obbligazione ha duration modificata 7 e i tassi salgono di 1 punto, il prezzo scende di circa il 7%. È un’approssimazione lineare: buona per mosse piccole, meno per quelle grandi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un’obbligazione ha duration 5 e i tassi salgono di 2 punti. Il prezzo fa circa…',
          options: ['−10%', '−5%', '−2,5%', '+10%'],
          why: 'Variazione ≈ −duration × variazione dei tassi = −5 × 2%.',
        },
      ],
    },
    {
      id: 'fin-convexity',
      lesson: {
        title: 'La convexity è dalla tua parte',
        body: 'Per un’obbligazione senza opzioni la curva prezzo-tasso è convessa. Se i tassi salgono perdi un po’ meno di quanto dice la duration, se scendono guadagni un po’ di più.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Due obbligazioni hanno la stessa duration. Con grandi mosse dei tassi, la più convessa…',
          options: [
            'va meglio in entrambe le direzioni',
            'va peggio se i tassi salgono',
            'si comporta allo stesso modo',
            'va meglio solo se i tassi scendono',
          ],
          why: 'Il termine di convexity è sempre positivo. Di solito però la paghi con un rendimento più basso.',
        },
      ],
    },
    {
      id: 'fin-value-at-risk',
      lesson: {
        title: 'Il VaR non dice quanto può andare male',
        body: 'Un VaR al 99% di 10 milioni dice che la perdita supera quella cifra nell’1% dei casi. Non dice di quanto. L’expected shortfall risponde proprio a questo: è la perdita media in quei casi peggiori.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale misura usa Basilea per il modello interno sul rischio di mercato, dopo la FRTB?',
          options: ['Expected shortfall al 97,5%', 'VaR al 95%', 'VaR al 99,9%', 'Deviazione standard'],
          why: 'La FRTB ha sostituito il VaR con l’expected shortfall per i requisiti dei modelli interni.',
        },
      ],
    },
    {
      id: 'fin-rule-of-72',
      lesson: {
        title: 'La regola del 72',
        body: 'Per sapere in quanti anni raddoppia un capitale, dividi 72 per il tasso annuo. All’8% servono circa 9 anni. Funziona bene per tassi tra il 4 e il 12%.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un capitale rende il 6% annuo. In quanto tempo raddoppia?',
          options: ['Circa 12 anni', 'Circa 9 anni', 'Circa 16 anni', 'Circa 6 anni'],
          why: '72 / 6 = 12.',
        },
      ],
    },
    {
      id: 'fin-eve-and-nii',
      lesson: {
        title: 'EVE e NII guardano due orologi diversi',
        body: 'Nell’IRRBB l’EVE misura quanto cambia il valore economico del patrimonio se i tassi si muovono, su tutta la vita delle poste. L’NII misura l’effetto sul margine di interesse, di solito a un anno. Una banca può migliorare l’uno e peggiorare l’altro.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'I tassi si muovono. Quale misura dice l’effetto sugli utili di una banca nel prossimo anno?',
          options: ['NII', 'EVE', 'LCR', 'CET1'],
          why: 'L’EVE è una misura di valore, l’NII di reddito.',
        },
      ],
    },
    {
      id: 'fin-svb-run',
      lesson: {
        title: '42 miliardi in un giorno',
        body: 'Il 9 marzo 2023 i clienti di Silicon Valley Bank ritirarono circa 42 miliardi di dollari. La banca aveva molti titoli a lungo termine, svalutati dal rialzo dei tassi, e depositi in gran parte non assicurati. Chiuse il giorno dopo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quali due rischi si sommarono nel crollo di Silicon Valley Bank, nel 2023?',
          options: ['Tasso e liquidità', 'Credito e cambio', 'Operativo e modello', 'Cambio e liquidità'],
          why: 'Le perdite sui titoli sono diventate reali quando la banca ha dovuto venderli per pagare i ritiri.',
        },
      ],
    },
    {
      id: 'fin-loss-recovery',
      lesson: {
        title: 'Perdere il 50% richiede un +100%',
        body: 'Le perdite pesano più dei guadagni perché si riparte da una base più piccola. Da 100 a 50 è −50%, da 50 a 100 è +100%.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un investimento perde il 20%. Quanto deve salire per tornare in pari?',
          options: ['+25%', '+20%', '+22%', '+40%'],
          why: 'Da 80 a 100 servono 20 su 80.',
        },
      ],
    },
    {
      id: 'fin-expected-loss',
      lesson: {
        title: 'Quanto perde in media un prestito',
        body: 'Le banche stimano la perdita attesa con tre numeri: la probabilità che il cliente non paghi (PD), la quota che si perde se succede (LGD) e quanto deve in quel momento (EAD). Basta moltiplicarli.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Prestito da 1 milione, PD 2%, LGD 45%. Qual è la perdita attesa?',
          options: ['9.000', '20.000', '45.000', '90.000'],
          why: 'PD × LGD × EAD = 0,02 × 0,45 × 1.000.000.',
        },
      ],
    },
    {
      id: 'fin-put-call-parity',
      lesson: {
        title: 'Call e put sono parenti stretti',
        body: 'Una call e una put europee con lo stesso prezzo d’esercizio e la stessa scadenza sono legate da una regola. La differenza tra i loro prezzi deve valere quanto il titolo meno il prezzo d’esercizio scontato a oggi. Altrimenti ci sarebbe un guadagno senza rischio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Put-call parity, senza dividendi: C − P è uguale a…',
          options: ['S − K·e^(−rT)', 'K − S', 'S + K·e^(−rT)', 'S·e^(rT) − K²'],
          why: 'Comprare una call e vendere una put equivale a un acquisto a termine al prezzo K.',
        },
      ],
    },
    {
      id: 'fin-sharpe-ratio',
      lesson: {
        title: 'Quanto rende ogni unità di rischio',
        body: 'Lo Sharpe ratio divide il rendimento in più rispetto a un investimento senza rischio per la volatilità. Serve a confrontare: un 8% ottenuto con poche oscillazioni può valere più di un 12% sulle montagne russe.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Rendimento 10%, tasso privo di rischio 2%, volatilità 16%. Lo Sharpe ratio è…',
          options: ['0,5', '0,63', '0,8', '2'],
          why: '(10 − 2) / 16 = 0,5.',
        },
      ],
    },
    {
      id: 'fin-two-heads',
      lesson: {
        title: 'Due teste di fila si fanno aspettare',
        body: 'Se lanci una moneta finché esce testa servono in media 2 lanci. Per due teste di fila non bastano 4: ogni volta che dopo una testa esce croce, si ricomincia da capo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanti lanci servono in media per vedere due teste di fila?',
          options: ['6', '4', '8', '5'],
          why: 'Classica da colloquio: E = 2 + 4 = 6. La sequenza testa-croce invece ne richiede in media 4.',
        },
      ],
    },
    {
      id: 'fin-daily-volatility',
      lesson: {
        title: 'Dall’anno al giorno con una radice',
        body: 'La volatilità cresce con la radice del tempo, non con il tempo. In un anno ci sono circa 252 giorni di borsa, e la radice di 252 è quasi 16. Per passare dalla volatilità annua a quella giornaliera si divide per 16.',
      },
      exercises: [
        {
          type: 'estimate',
          prompt: 'Un titolo ha volatilità annua del 16%. Quanto si muove in un giorno tipico?',
          answer: 1,
          min: 0,
          max: 5,
          step: 0.1,
          unit: '%',
          why: 'Si divide per √252, cioè circa 16. Per questo 16% annuo è circa 1% al giorno.',
        },
      ],
    },
    {
      id: 'fin-compound-interest',
      lesson: {
        title: 'L’interesse sull’interesse',
        body: '1.000 euro al 5% annuo diventano 1.050 dopo un anno. Se gli interessi restano investiti, dopo 30 anni sono circa 4.320 euro, non 2.500: ogni anno guadagni anche sui guadagni passati. Lo stesso meccanismo lavora contro di te nei debiti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un capitale cresce del 5% annuo e reinvesti gli interessi. Dopo 30 anni è circa…',
          options: ['4,3 volte quello iniziale', '2,5 volte quello iniziale', '1,5 volte quello iniziale'],
          why: '1,05 moltiplicato per sé stesso 30 volte fa circa 4,32.',
        },
      ],
    },
    {
      id: 'fin-fees-over-time',
      lesson: {
        title: 'L’1% che pesa un quarto',
        body: 'Un fondo rende il 6% l’anno, ma l’1% va in costi. Sembra poco. In 30 anni però 1.000 euro diventano circa 4.320 invece di 5.740: un quarto in meno. I costi si compongono proprio come i rendimenti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un costo dell’1% annuo su un investimento al 6%, dopo 30 anni, toglie circa…',
          options: ['Un quarto del capitale finale', 'L’1% del capitale finale', 'Metà del capitale finale'],
          why: '1,05³⁰ è circa il 75% di 1,06³⁰.',
        },
      ],
    },
    {
      id: 'fin-real-return',
      lesson: {
        title: 'Quello che guadagni davvero',
        body: 'Se un conto rende il 3% e i prezzi salgono del 2%, il tuo potere d’acquisto cresce solo dell’1% circa. Il primo è il rendimento nominale, il secondo quello reale. Con un’inflazione più alta del tasso, il saldo sale ma compri di meno.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un conto rende il 2% e l’inflazione è al 5%. Che cosa succede al tuo potere d’acquisto?',
          options: ['Cala di circa il 3%', 'Cresce del 2%', 'Resta uguale'],
          why: 'Il rendimento reale è circa 2 − 5 = −3%.',
        },
      ],
    },
    {
      id: 'fin-diversification',
      lesson: {
        title: 'Il pranzo gratis della finanza',
        body: 'Unire titoli che non si muovono insieme riduce le oscillazioni senza ridurre per forza il rendimento atteso. Funziona per i rischi delle singole aziende. Non elimina il rischio di mercato, quello che colpisce tutti nello stesso momento.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale rischio non sparisce nemmeno con un portafoglio molto diversificato?',
          options: [
            'Quello che colpisce tutto il mercato',
            'Il fallimento di una singola azienda',
            'Lo scandalo di un singolo dirigente',
          ],
          why: 'I problemi di una sola azienda si diluiscono, una recessione no.',
        },
      ],
    },
    {
      id: 'fin-bond-prices',
      lesson: {
        title: 'Tassi su, obbligazioni giù',
        body: 'Hai un’obbligazione che paga il 2%. Se le nuove emissioni pagano il 4%, nessuno vuole la tua al prezzo pieno: per venderla devi fare uno sconto. Per questo i prezzi delle obbligazioni già emesse scendono quando i tassi salgono.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché un’obbligazione già emessa perde valore quando i tassi salgono?',
          options: [
            'Le nuove pagano di più, quindi la vecchia va scontata',
            'Chi l’ha emessa smette di pagare gli interessi',
            'La sua scadenza si allunga',
          ],
          why: 'Se la tieni fino alla scadenza, e l’emittente paga, ricevi comunque quanto promesso.',
        },
      ],
    },
    {
      id: 'fin-yield-curve',
      lesson: {
        title: 'Quando la curva si rovescia',
        body: 'Di solito prestare soldi per 10 anni rende più che per 2. A volte succede il contrario: la curva dei rendimenti è «invertita». Negli Stati Uniti ha preceduto quasi tutte le recessioni dagli anni Sessanta, ma con anticipi molto variabili.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa vuol dire che la curva dei rendimenti è invertita?',
          options: [
            'I tassi a breve superano quelli a lungo',
            'I tassi sono tutti negativi',
            'I tassi a lungo superano quelli a breve',
          ],
          why: 'Spesso vuol dire che i mercati si aspettano tassi più bassi in futuro.',
        },
      ],
    },
    {
      id: 'fin-solvency-liquidity',
      lesson: {
        title: 'Ricchi ma senza contanti',
        body: 'Un’azienda è insolvente quando i debiti superano ciò che possiede. È illiquida quando possiede abbastanza ma non riesce a trasformarlo in contanti in tempo. Una crisi di liquidità può diventare insolvenza, se costringe a svendere.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un’azienda vale più dei suoi debiti, ma non ha i contanti per pagarli domani. Com’è?',
          options: ['Illiquida ma solvente', 'Insolvente ma liquida', 'Illiquida e insolvente'],
          why: 'Le manca il tempo, non il valore.',
        },
      ],
    },
    {
      id: 'fin-leverage',
      lesson: {
        title: 'La leva moltiplica in due direzioni',
        body: 'Compri per 100 mettendo 20 di tasca tua e 80 in prestito: è leva 5. Se il valore sale del 10% guadagni il 50% del tuo capitale. Se scende del 20% lo hai perso tutto, e il debito è ancora lì.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Con leva 5, quale calo del valore azzera il capitale che hai messo tu?',
          options: ['20%', '50%', '5%', '100%'],
          why: '20 euro persi su 100 sono esattamente i 20 messi da te.',
        },
      ],
    },
    {
      id: 'fin-moral-hazard',
      lesson: {
        title: 'Rischiare con i soldi degli altri',
        body: 'C’è «moral hazard» quando chi decide non paga tutte le conseguenze. Una banca convinta che lo Stato la salverà può rischiare di più. Per questo le assicurazioni hanno una franchigia: un po’ di danno resta a te.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché le assicurazioni lasciano una franchigia a carico del cliente?',
          options: [
            'Perché abbia ancora un motivo per stare attento',
            'Per obbligo contabile verso lo Stato',
            'Per rimborsare più in fretta',
          ],
          why: 'Se il danno costa qualcosa anche a chi è assicurato, il moral hazard diminuisce.',
        },
      ],
    },
    {
      id: 'fin-lemons',
      lesson: {
        title: 'Il mercato dei bidoni',
        body: 'Chi vende un’auto usata sa se è un bidone, chi compra no. Così chi compra offre un prezzo medio, chi ha un’auto buona non la vende, e restano i bidoni. George Akerlof lo descrisse nel 1970 e nel 2001 ebbe il Nobel per l’economia.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché nel mercato delle auto usate le auto buone rischiano di sparire?',
          options: [
            'Chi compra non le distingue e offre troppo poco',
            'Durano così tanto che nessuno le cambia',
            'Costano troppo di assicurazione',
          ],
          why: 'Garanzie, tagliandi e recensioni servono a riempire proprio quel vuoto di informazione.',
        },
      ],
    },
    {
      id: 'fin-opportunity-cost',
      lesson: {
        title: 'Il prezzo di ciò che non fai',
        body: 'Il costo opportunità è il valore della migliore alternativa a cui rinunci. Un anno di master non costa solo la retta: costa anche lo stipendio che avresti preso lavorando.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Un master costa 10.000 euro e per un anno rinunci a uno stipendio di 25.000. Qual è il costo economico?',
          options: ['35.000 euro', '10.000 euro', '25.000 euro', '15.000 euro'],
          why: 'Si sommano la spesa e l’alternativa a cui rinunci.',
        },
      ],
    },
    {
      id: 'fin-comparative-advantage',
      lesson: {
        title: 'Conviene scambiare anche se sei il migliore',
        body: 'Un’avvocata scrive al computer più in fretta del suo assistente. Le conviene lo stesso delegare: ogni ora passata a scrivere è un’ora di consulenza persa. È il vantaggio comparato, spiegato da David Ricardo nel 1817 per il commercio tra Paesi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa decide chi dovrebbe fare un lavoro, secondo il vantaggio comparato?',
          options: [
            'Chi rinuncia a meno per farlo',
            'Chi lo fa più in fretta di tutti',
            'Chi costa meno all’ora, sempre',
          ],
          why: 'Conta il costo opportunità, non la bravura assoluta.',
        },
      ],
    },
    {
      id: 'fin-gdp',
      lesson: {
        title: 'Che cosa il PIL non vede',
        body: 'Il PIL somma il valore dei beni e servizi finali prodotti in un Paese in un anno. Se paghi una persona per cucinare, conta. Se cucini tu per la famiglia, no. Non misura nemmeno come il reddito è distribuito.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale attività non entra nel calcolo del PIL?',
          options: [
            'Cucinare per la propria famiglia',
            'Una cena al ristorante',
            'Una visita medica a pagamento',
          ],
          why: 'Il lavoro domestico non pagato vale molto, ma non passa da un mercato.',
        },
      ],
    },
    {
      id: 'fin-inflation-basket',
      lesson: {
        title: 'L’inflazione è un carrello della spesa',
        body: 'L’inflazione si misura seguendo il prezzo di un paniere di beni e servizi, pesati per quanto si spende in media. La tua può essere diversa: se guidi molto, un rincaro della benzina ti colpisce più della media.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'L’inflazione ufficiale è al 2% ma la tua spesa è cresciuta del 5%. Com’è possibile?',
          options: [
            'Compri cose diverse dal paniere medio',
            'Il dato ufficiale è per forza falso',
            'L’inflazione conta solo i beni di lusso',
          ],
          why: 'Il paniere descrive una famiglia media, che non esiste davvero.',
        },
      ],
    },
    {
      id: 'fin-inflation-slowdown',
      lesson: {
        title: 'Inflazione in calo, prezzi ancora su',
        body: 'Se l’inflazione scende dal 6% al 2% i prezzi non tornano indietro: continuano a salire, ma più piano. Perché calino serve un’inflazione negativa, cioè la deflazione.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'L’inflazione scende dal 6% al 2%. Che cosa fanno i prezzi?',
          options: [
            'Salgono ancora, ma più lentamente',
            'Scendono del 4%',
            'Tornano a quelli dell’anno prima',
          ],
          why: 'L’inflazione è una velocità: rallentare non vuol dire fare retromarcia.',
        },
      ],
    },
    {
      id: 'fin-deposit-guarantee',
      lesson: {
        title: 'I primi 100.000 euro sono protetti',
        body: 'Nell’Unione europea, se una banca fallisce, i depositi sono garantiti fino a 100.000 euro per persona e per banca. La garanzia copre conti e depositi, non azioni, fondi o obbligazioni.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Hai 150.000 euro su un conto in una sola banca dell’UE, che fallisce. Quanti sono garantiti?',
          options: ['100.000 euro', '150.000 euro', '50.000 euro', 'Nessuno'],
          why: 'Il limite vale per ciascuna banca, non per ciascun conto.',
        },
      ],
    },
    {
      id: 'fin-money-creation',
      lesson: {
        title: 'Le banche creano denaro prestando',
        body: 'Quando una banca concede un mutuo non sposta i risparmi di qualcun altro: scrive un nuovo deposito sul conto di chi lo riceve. Gran parte del denaro in circolazione nasce così. A frenarla sono le regole sul capitale, i tassi e il rischio di non essere ripagata.',
        source:
          'https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Da dove viene la maggior parte del denaro che usiamo?',
          options: [
            'Dai prestiti delle banche commerciali',
            'Dalle banconote stampate',
            'Dalle riserve d’oro',
          ],
          why: 'Lo ha spiegato la Banca d’Inghilterra in un articolo del 2014. Quando il prestito si ripaga, il denaro si cancella.',
        },
      ],
    },
    {
      id: 'fin-call-option',
      lesson: {
        title: 'Un’opzione ha un pavimento',
        body: 'Chi compra una call paga un premio per il diritto, non l’obbligo, di comprare un titolo a un prezzo fissato. Se il titolo sale guadagna, se scende lascia perdere. Al massimo perde il premio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Compri una call pagando 3 euro e il titolo crolla. Quanto perdi al massimo?',
          options: ['3 euro', 'Tutto il valore del titolo', 'Una cifra illimitata'],
          why: 'Un diritto si può non esercitare. Chi la call l’ha venduta, invece, può perdere molto di più.',
        },
      ],
    },
    {
      id: 'fin-short-selling',
      lesson: {
        title: 'Vendere ciò che non hai',
        body: 'Nella vendita allo scoperto prendi in prestito un’azione, la vendi e speri di ricomprarla a meno. Se vale 50 e va a zero guadagni 50. Se invece sale non c’è un tetto: più sale, più perdi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché vendere allo scoperto un’azione è più rischioso che comprarla?',
          options: [
            'La perdita possibile non ha un limite',
            'Il guadagno possibile non ha un limite',
            'Il prezzo può scendere sotto zero',
          ],
          why: 'Chi compra può perdere al massimo quanto ha pagato.',
        },
      ],
    },
    {
      id: 'fin-black-monday',
      lesson: {
        title: 'Il giorno che non doveva esistere',
        body: 'Il 19 ottobre 1987 l’indice Dow Jones perse il 22,6% in una seduta. Se i rendimenti seguissero una curva a campana sarebbe quasi impossibile, anche in miliardi di anni. I mercati hanno «code grasse»: i giorni estremi sono più frequenti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa vuol dire che i rendimenti di borsa hanno «code grasse»?',
          options: [
            'I giorni estremi sono più frequenti del previsto',
            'I rendimenti medi sono alti',
            'Ogni crollo è seguito da un rialzo',
          ],
          why: 'Un modello basato sulla curva a campana sottovaluta proprio i giorni che fanno più male.',
        },
      ],
    },
    {
      id: 'fin-volatility-drag',
      lesson: {
        title: 'Più 50 e meno 50 non fa zero',
        body: 'Un investimento sale del 50% e poi scende del 50%: da 100 passa a 150, poi a 75. La media dei due rendimenti è zero, ma hai perso un quarto. Più le oscillazioni sono ampie, più il risultato si allontana dalla media.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un investimento guadagna il 50% e poi perde il 50%. Dove finisce rispetto all’inizio?',
          options: ['Sotto del 25%', 'Alla pari', 'Sotto del 50%', 'Sopra del 25%'],
          why: '1,5 × 0,5 = 0,75. I rendimenti si moltiplicano, non si sommano.',
        },
      ],
    },
    {
      id: 'fin-tax-brackets',
      lesson: {
        title: 'Uno scaglione in più non ti fa perdere',
        body: 'Con le imposte a scaglioni l’aliquota più alta si applica solo alla parte che supera la soglia. Se superi di 100 euro il limite, paghi di più solo su quei 100. Eccezioni a parte, come bonus che spariscono, guadagnare di più conviene.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Superi di 100 euro la soglia di uno scaglione d’imposta. Su che cosa paghi l’aliquota più alta?',
          options: ['Solo sui 100 euro in più', 'Su tutto il reddito', 'Su metà del reddito'],
          why: 'L’aliquota più alta è quella marginale. Quella media resta più bassa.',
        },
      ],
    },
    {
      id: 'fin-market-cap',
      lesson: {
        title: 'Il prezzo di un’azione da solo non dice nulla',
        body: 'Un’azione da 10 euro non è più «economica» di una da 500. Conta quante ce ne sono: prezzo per numero di azioni fa la capitalizzazione, cioè quanto il mercato valuta tutta l’azienda.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'L’azienda A ha 1.000 azioni da 10 euro, la B 100 azioni da 50. Quale vale di più in borsa?',
          options: ['A', 'B', 'Valgono uguale'],
          why: 'A vale 10.000 euro, B 5.000.',
        },
      ],
    },
    {
      id: 'fin-basis-points',
      lesson: {
        title: 'Che cos’è un punto base',
        body: 'Un punto base è un centesimo di punto percentuale: 25 punti base sono lo 0,25%. Evita equivoci. «Il tasso del 4% sale dell’1%» può voler dire 5% oppure 4,04%, mentre «sale di 100 punti base» vuol dire solo 5%.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un tasso del 3% sale di 50 punti base. A quanto arriva?',
          options: ['3,5%', '4,5%', '3,05%', '8%'],
          why: '50 punti base sono 0,50 punti percentuali.',
        },
      ],
    },
    {
      id: 'fin-correlation-crisis',
      lesson: {
        title: 'Nelle crisi tutto scende insieme',
        body: 'Attività che di solito si muovono in modo diverso possono crollare insieme quando tutti vendono per fare cassa. È successo nel 2008 e per alcuni giorni nel marzo 2020. La diversificazione protegge meno proprio quando serve di più.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa succede spesso alle correlazioni tra investimenti durante una crisi?',
          options: ['Aumentano', 'Diminuiscono', 'Diventano tutte negative'],
          why: 'Chi ha bisogno di contanti vende ciò che può, non ciò che vorrebbe.',
        },
      ],
    },
    {
      id: 'fin-externality',
      lesson: {
        title: 'Il costo che paga qualcun altro',
        body: 'Una fabbrica che inquina un fiume scarica un costo su chi vive a valle, e nel prezzo del suo prodotto non compare. Gli economisti la chiamano esternalità negativa. Una tassa pari al danno serve a riportare quel costo nel prezzo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A che cosa serve una tassa sulle emissioni, per un economista?',
          options: [
            'A far entrare il danno nel prezzo',
            'A punire chi guadagna troppo',
            'A far crescere le esportazioni',
          ],
          why: 'L’idea è di Arthur Pigou, all’inizio del Novecento.',
        },
      ],
    },
  ],
};
