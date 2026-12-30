import type { MixTopic } from './types';

export const mind: MixTopic = {
  id: 'mind',
  name: 'Mente e decisioni',
  color: '#6d2060',
  ink: '#ffffff',
  art: 'network',
  mode: 'mix',
  concepts: [
    {
      id: 'mind-anchoring',
      lesson: {
        title: 'Il primo numero ti trascina',
        body: 'Nel 1974 Tversky e Kahneman fecero girare una ruota truccata e poi chiesero quale quota dei Paesi dell’ONU fosse africana. Chi aveva visto 10 rispondeva di solito 25%, chi aveva visto 65 diceva 45%. Il numero era a caso, ma pesava lo stesso.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un negozio scrive «prima 200 euro, ora 90». Che cosa sfrutta?',
          options: ['L’ancoraggio al primo numero', 'L’avversione alle perdite', 'L’effetto placebo'],
          why: 'Il 90 sembra poco perché lo confronti con 200, non con quanto vale per te.',
        },
      ],
    },
    {
      id: 'mind-sunk-cost',
      lesson: {
        title: 'I soldi già spesi non tornano',
        body: 'Il film è noioso, ma hai pagato il biglietto e resti. Il biglietto però è perso in ogni caso: resta da decidere solo come usare la prossima ora. La trappola dei costi irrecuperabili tiene in vita anche progetti e relazioni.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale domanda aiuta a uscire dalla trappola dei costi irrecuperabili?',
          options: [
            '«Se partissi oggi, lo sceglierei?»',
            '«Quanto ho già speso?»',
            '«Che cosa penseranno gli altri?»',
          ],
          why: 'Conta solo ciò che puoi ancora cambiare.',
        },
      ],
    },
    {
      id: 'mind-confirmation',
      lesson: {
        title: 'Cercare chi ti dà ragione',
        body: 'Peter Wason diceva: «2, 4, 6 segue una regola, scoprila proponendo altre terne». Quasi tutti provavano 8, 10, 12 e si convincevano che fosse «+2». La regola era solo «numeri crescenti». Nessuno aveva provato a smentirsi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come verifichi meglio un’idea di cui sei convinto?',
          options: [
            'Cerco un caso che potrebbe smentirla',
            'Cerco altri esempi che la confermano',
            'La ripeto a più persone',
          ],
          why: 'Le conferme non distinguono la tua idea da altre che darebbero gli stessi risultati.',
        },
      ],
    },
    {
      id: 'mind-availability',
      lesson: {
        title: 'Ciò che ricordi sembra più frequente',
        body: 'Dopo la notizia di un incidente aereo volare sembra pericoloso, anche se per chilometro l’auto uccide molto di più. Giudichiamo la frequenza da quanto è facile ricordare un esempio, e i fatti clamorosi si ricordano meglio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché molti temono più l’aereo dell’auto?',
          options: [
            'Gli incidenti aerei si ricordano più facilmente',
            'L’aereo è più pericoloso per chilometro',
            'Le auto non hanno incidenti gravi',
          ],
          why: 'È l’euristica della disponibilità: la memoria prende il posto della statistica.',
        },
      ],
    },
    {
      id: 'mind-survivorship',
      lesson: {
        title: 'I buchi negli aerei tornati',
        body: 'Nella seconda guerra mondiale si voleva rinforzare gli aerei dove avevano più fori. Lo statistico Abraham Wald suggerì il contrario: quelli erano gli aerei tornati. Le zone senza fori erano quelle dove un colpo non lasciava scampo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: '«Molti miliardari hanno lasciato l’università, quindi conviene». Che cosa manca?',
          options: [
            'Chi l’ha lasciata e non è diventato ricco',
            'Il voto medio dei miliardari',
            'L’età dei miliardari',
          ],
          why: 'È il pregiudizio del sopravvissuto: guardi solo chi ce l’ha fatta.',
        },
      ],
    },
    {
      id: 'mind-testing-effect',
      lesson: {
        title: 'Interrogarsi batte rileggere',
        body: 'Nel 2006 due ricercatori fecero studiare un testo: metà rileggeva, metà provava a ricordarlo. Dopo una settimana ricordava di più chi si era messo alla prova, anche se chi rileggeva si sentiva più sicuro.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale modo di studiare lascia di più dopo una settimana?',
          options: ['Provare a ricordare senza guardare', 'Rileggere più volte', 'Sottolineare'],
          why: 'Richiamare un ricordo lo rinforza. È il motivo per cui ogni tanto l’app ti fa una domanda.',
        },
      ],
    },
    {
      id: 'mind-spacing',
      lesson: {
        title: 'Poco e spesso',
        body: 'Un’ora di studio divisa in quattro giorni lascia molto più di un’ora tutta insieme. Riprendere una cosa quando stai per dimenticarla costa fatica, ed è la fatica a fissarla. Hermann Ebbinghaus lo osservò su di sé già nel 1885.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Hai due ore per imparare dei vocaboli. Come conviene usarle?',
          options: ['20 minuti al giorno per sei giorni', 'Due ore la sera prima', 'Due ore, poi mai più'],
          why: 'La sera prima può bastare per l’esame, ma dopo un mese resta poco.',
        },
      ],
    },
    {
      id: 'mind-fluency',
      lesson: {
        title: 'Scorrevole non vuol dire imparato',
        body: 'Quando rileggi un testo tutto sembra familiare, e la familiarità si confonde con la conoscenza. Chiudi il libro e spiegalo a voce: i buchi saltano fuori subito.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Hai riletto tre volte un capitolo e ti sembra chiaro. Come scopri se lo sai?',
          options: [
            'Lo spiego a libro chiuso',
            'Lo rileggo una quarta volta',
            'Guardo quanto ho sottolineato',
          ],
          why: 'Riconoscere è molto più facile che ricordare.',
        },
      ],
    },
    {
      id: 'mind-interleaving',
      lesson: {
        title: 'Mescolare gli esercizi',
        body: 'Fare venti esercizi dello stesso tipo dà l’impressione di migliorare. Mescolare i tipi è più faticoso e all’inizio si sbaglia di più, ma dopo giorni i risultati sono spesso migliori: alleni anche a capire quale metodo serve.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa allena in più mescolare tipi diversi di esercizi?',
          options: ['Capire quale metodo usare', 'Scrivere più in fretta', 'Imparare le soluzioni a memoria'],
          why: 'Nella vita, e agli esami, nessuno ti dice prima di quale tipo è il problema.',
        },
      ],
    },
    {
      id: 'mind-loss-aversion',
      lesson: {
        title: 'Perdere pesa più che vincere',
        body: 'Lanciamo una moneta: testa vinci 110 euro, croce ne perdi 100. In media conviene, ma molti rifiutano. Per tante persone una perdita pesa più di un guadagno uguale, spesso si stima circa il doppio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Perché molti rifiutano una scommessa alla pari in cui si vincono 110 euro o se ne perdono 100?',
          options: [
            'Temono la perdita più di quanto desiderano la vincita',
            'Il valore medio è negativo',
            'La moneta è truccata',
          ],
          why: 'Il valore medio è +5 euro. Quanto pesi la perdita cambia con la persona e con la cifra.',
        },
      ],
    },
    {
      id: 'mind-framing',
      lesson: {
        title: 'Le stesse cifre, un’altra scelta',
        body: '«Su 100 operati 90 sopravvivono» e «su 100 operati 10 muoiono» dicono la stessa cosa. In uno studio anche i medici sceglievano l’intervento più spesso con la prima frase. Il modo di presentare un dato cambia la decisione.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un medico ti dice «10 pazienti su 100 muoiono». Come ti difendi dall’effetto della frase?',
          options: [
            'La riscrivo al contrario: 90 su 100 sopravvivono',
            'Chiedo di non sapere i numeri',
            'Decido in fretta',
          ],
          why: 'Se la scelta cambia con la frase, stavi reagendo alle parole.',
        },
      ],
    },
    {
      id: 'mind-default',
      lesson: {
        title: 'L’opzione già selezionata vince',
        body: 'Quando le aziende statunitensi iniziarono a iscrivere in automatico i dipendenti al piano pensione, con la libertà di uscire, le adesioni salirono dalla metà circa a quasi il 90% tra i nuovi assunti di un’azienda studiata. Cambiare costa un piccolo sforzo, e lo rimandiamo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Vuoi che più persone aderiscano a un servizio utile, lasciandole libere. Che cosa funziona meglio?',
          options: [
            'Iscriverle in automatico, con la possibilità di uscire',
            'Mandare un opuscolo più lungo',
            'Aggiungere altre opzioni',
          ],
          why: 'Vale anche per te: metti in automatico ciò che vorresti fare, come un risparmio mensile.',
        },
      ],
    },
    {
      id: 'mind-regression-to-mean',
      lesson: {
        title: 'Dopo un giorno pessimo, di solito va meglio',
        body: 'Un risultato estremo dipende in parte dal caso, e il caso di rado si ripete. Così dopo una prestazione pessima ne arriva spesso una più normale, con o senza un rimprovero. Chi rimprovera però si convince che sia servito.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Un atleta va malissimo, lo rimproverano e poi va meglio. Che cosa può spiegarlo senza il rimprovero?',
          options: ['Il ritorno verso la media', 'L’effetto Coriolis', 'Il pregiudizio del sopravvissuto'],
          why: 'Per saperlo servirebbe un gruppo di atleti andati male e non rimproverati.',
        },
      ],
    },
    {
      id: 'mind-planning-fallacy',
      lesson: {
        title: 'Finirò in un mese',
        body: 'In uno studio degli anni Novanta gli studenti prevedevano di finire la tesi in 34 giorni in media. Ce ne misero 56. Immaginiamo il piano, non gli imprevisti. Aiuta chiedersi quanto ci è voluto le altre volte.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Devi stimare quanto durerà un lavoro. Che cosa riduce l’errore?',
          options: [
            'Guardare quanto sono durati lavori simili',
            'Immaginare che tutto vada bene',
            'Dimezzare la prima stima',
          ],
          why: 'Il passato contiene già gli imprevisti che non sai elencare.',
        },
      ],
    },
    {
      id: 'mind-peak-end',
      lesson: {
        title: 'Si ricorda il picco e la fine',
        body: 'Ricordiamo un’esperienza soprattutto dal momento più intenso e da come finisce, molto meno da quanto dura. In uno studio un esame doloroso prolungato di poco, ma con un finale più lieve, lasciava un ricordo migliore.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Vuoi che una vacanza lasci un bel ricordo. Che cosa conta di più?',
          options: ['Un momento forte e un buon finale', 'Un giorno in più', 'Evitare ogni imprevisto'],
          why: 'La durata pesa poco nel ricordo, anche se pesa molto mentre la vivi.',
        },
      ],
    },
    {
      id: 'mind-attention',
      lesson: {
        title: 'Il gorilla che nessuno vede',
        body: 'In un famoso esperimento del 1999 si contavano i passaggi di una palla in un video. A metà passava una persona vestita da gorilla: circa metà degli spettatori non la vide. Guardare non basta, serve l’attenzione.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa mostra l’esperimento del gorilla del 1999?',
          options: [
            'Concentrati su un compito, si perde ciò che è evidente',
            'Le persone hanno paura dei gorilla',
            'Il video era troppo veloce',
          ],
          why: 'Per lo stesso motivo una telefonata distrae alla guida anche con il vivavoce.',
        },
      ],
    },
    {
      id: 'mind-multitasking',
      lesson: {
        title: 'Due cose insieme, nessuna bene',
        body: 'Quando credi di fare due compiti insieme il cervello salta dall’uno all’altro. Ogni salto costa tempo ed errori, perché devi riprendere il filo. Camminare e parlare riesce, perché camminare è automatico.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché rispondere ai messaggi mentre studi rallenta tutto?',
          options: [
            'Ogni cambio di compito costa tempo',
            'La luce dello schermo stanca le mani',
            'I messaggi occupano memoria per sempre',
          ],
          why: 'Raggruppare i messaggi in due momenti riduce il numero di salti.',
        },
      ],
    },
    {
      id: 'mind-false-memory',
      lesson: {
        title: 'I ricordi si riscrivono',
        body: 'Elizabeth Loftus mostrò un incidente in video e chiese a che velocità andassero le auto. Se la domanda diceva «si sono schiantate» invece di «si sono toccate», le stime salivano. Una settimana dopo alcuni ricordavano vetri rotti che non c’erano.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa mostrò Elizabeth Loftus sui ricordi dei testimoni?',
          options: [
            'Il modo di fare la domanda può cambiarli',
            'Sono precisi come un video',
            'Migliorano con il tempo',
          ],
          why: 'Un ricordo si ricostruisce ogni volta, e può inglobare ciò che si è sentito dopo.',
        },
      ],
    },
    {
      id: 'mind-conjunction',
      lesson: {
        title: 'Linda è una cassiera?',
        body: 'Linda è impegnata nel sociale. È più probabile che sia una cassiera, o una cassiera femminista? Molti scelgono la seconda, ma non può essere: tutte le cassiere femministe sono anche cassiere. Un dettaglio rende la storia più credibile e meno probabile.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa è più probabile?',
          options: [
            'Che domani piova',
            'Che domani piova e tiri vento',
            'Che domani piova, tiri vento e faccia freddo',
          ],
          why: 'Ogni condizione in più può solo ridurre la probabilità.',
        },
      ],
    },
    {
      id: 'mind-monty-hall',
      lesson: {
        title: 'Conviene cambiare porta',
        body: 'Tre porte, un premio. Ne scegli una, e il conduttore, che sa dov’è il premio, ne apre un’altra vuota. Se cambi vinci 2 volte su 3: la tua prima scelta era sbagliata 2 volte su 3, e in quei casi il premio è dietro la porta rimasta.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Nel gioco delle tre porte di Monty Hall, con quale probabilità vinci se cambi porta?',
          options: ['2/3', '1/2', '1/3'],
          why: 'Con 100 porte si vede meglio: il conduttore ne apre 98 e te ne lascia una.',
        },
      ],
    },
    {
      id: 'mind-gamblers-fallacy',
      lesson: {
        title: 'La moneta non ha memoria',
        body: 'È uscito testa cinque volte di fila: croce è «in ritardo»? No, la probabilità è ancora del 50%. A Monte Carlo, nel 1913, il nero uscì 26 volte di fila e molti persero fortune puntando sul rosso.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Una moneta regolare ha dato testa 5 volte di fila. Quanto è probabile testa al prossimo lancio?',
          options: ['50%', 'Meno del 50%', 'Più del 50%'],
          why: 'I lanci sono indipendenti. Sul lungo periodo la media si avvicina al 50% senza bisogno di «recuperare».',
        },
      ],
    },
    {
      id: 'mind-replication',
      lesson: {
        title: 'Non tutti gli studi si ripetono',
        body: 'Nel 2015 un grande gruppo di ricercatori ripeté 100 studi di psicologia già pubblicati. Quasi tutti gli originali avevano trovato un effetto significativo, le repliche solo nel 36% dei casi. Un singolo studio è un indizio, non una prova.',
        source: 'https://osf.io/ezcuj/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Leggi di un singolo studio con un risultato sorprendente. Come conviene prenderlo?',
          options: [
            'Come un indizio, in attesa di conferme',
            'Come una prova definitiva',
            'Come falso per forza',
          ],
          why: 'Contano le repliche, il numero di partecipanti e le analisi dichiarate in anticipo.',
        },
      ],
    },
    {
      id: 'mind-goodhart',
      lesson: {
        title: 'Quando una misura diventa un obiettivo',
        body: '«Quando una misura diventa un obiettivo smette di essere una buona misura»: è la legge di Goodhart. Se premi un call center per le telefonate brevi, gli operatori imparano a chiudere in fretta, non a risolvere i problemi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Una scuola è premiata per i voti medi, e i voti salgono. Che cosa suggerisce la legge di Goodhart?',
          options: [
            'Forse i voti sono più generosi, non gli studenti più bravi',
            'Gli studenti hanno imparato di più, per forza',
            'I voti non si possono misurare',
          ],
          why: 'Aiuta usare più misure insieme, e controllare ogni tanto se dicono ancora la verità.',
        },
      ],
    },
    {
      id: 'mind-if-then',
      lesson: {
        title: 'Se succede X, faccio Y',
        body: '«Farò più sport» è un desiderio. «Se è lunedì e finisco di lavorare, vado in palestra» è un piano. In molti studi legare un’azione a un momento preciso aumenta la probabilità di farla: non devi più decidere.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale proposito ha più probabilità di riuscire?',
          options: [
            '«Dopo il caffè del mattino leggo due pagine»',
            '«Quest’anno leggerò di più»',
            '«Devo proprio leggere»',
          ],
          why: 'Il caffè fa da promemoria: il momento è già deciso.',
        },
      ],
    },
    {
      id: 'mind-curse-of-knowledge',
      lesson: {
        title: 'Chi sa non ricorda com’era non sapere',
        body: 'Nel 1990 a Stanford alcune persone battevano sul tavolo il ritmo di canzoni famose. Pensavano che chi ascoltava avrebbe indovinato una volta su due. Successe nel 2,5% dei casi: nella loro testa la melodia si sentiva, sul tavolo no.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché chi è esperto spesso spiega male?',
          options: [
            'Non si accorge di ciò che gli altri non sanno',
            'Conosce troppo poco l’argomento',
            'Vuole nascondere le informazioni',
          ],
          why: 'Un rimedio semplice: far leggere la spiegazione a chi non sa nulla del tema.',
        },
      ],
    },
    {
      id: 'mind-prisoners-dilemma',
      lesson: {
        title: 'Insieme conviene, da soli no',
        body: 'Due complici interrogati separatamente: se tacciono entrambi prendono poco, se uno parla esce libero e l’altro paga caro. A ciascuno conviene parlare, qualunque cosa faccia l’altro. Così parlano entrambi e stanno peggio che tacendo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa rende più facile cooperare nel dilemma del prigioniero?',
          options: [
            'Sapere che ci si incontrerà ancora',
            'Giocare una volta sola',
            'Non poter vedere i risultati',
          ],
          why: 'Se il gioco si ripete, tradire oggi costa la fiducia di domani.',
        },
      ],
    },
    {
      id: 'mind-premortem',
      lesson: {
        title: 'Immagina che sia già fallito',
        body: 'Prima di partire con un progetto prova così: «È passato un anno ed è stato un disastro. Perché?». Il premortem, proposto dallo psicologo Gary Klein, rende più facile dire i dubbi che di solito si tengono per sé.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quando si fa un premortem?',
          options: [
            'Prima di iniziare un progetto',
            'Dopo che un progetto è fallito',
            'Solo se il progetto va bene',
          ],
          why: 'Dare il fallimento per avvenuto sposta la domanda da «se» a «perché».',
        },
      ],
    },
    {
      id: 'mind-choice-overload',
      lesson: {
        title: 'Troppa scelta blocca? Dipende',
        body: 'In un celebre studio del 2000 un banco con 24 marmellate attirava più curiosi, ma comprava il 3% di chi si fermava, contro il 30% con 6 marmellate. Nel 2010 un’analisi di decine di esperimenti trovò però un effetto medio vicino a zero. Dipende da quanto le opzioni si confrontano bene.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa si sa oggi dell’idea che troppa scelta blocchi chi compra?',
          options: [
            'Succede in alcuni casi, non sempre',
            'È una legge valida per tutti',
            'È impossibile che succeda',
          ],
          why: 'È un buon esempio di studio famoso ridimensionato dalle repliche.',
        },
      ],
    },
    {
      id: 'mind-hedonic-adaptation',
      lesson: {
        title: 'Ci si abitua quasi a tutto',
        body: 'Un aumento, una casa nuova, un telefono: la gioia sale e dopo un po’ torna vicino al livello di prima. Capita anche con molti eventi brutti, ma non con tutti: a disoccupazione o dolore cronico ci si adatta molto meno.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa succede di solito alla felicità qualche mese dopo un acquisto importante?',
          options: [
            'Torna vicino al livello di prima',
            'Continua a salire',
            'Crolla molto sotto il livello di prima',
          ],
          why: 'Le esperienze e il tempo con gli altri tendono a stancare meno degli oggetti.',
        },
      ],
    },
    {
      id: 'mind-fermi',
      lesson: {
        title: 'Stimare senza sapere',
        body: 'Quanti accordatori di pianoforti ci sono a Chicago? Enrico Fermi insegnava a spezzare la domanda: quante famiglie, quante con un pianoforte, quante accordature l’anno. Ogni stima è imprecisa, ma gli errori in parte si compensano.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come si affronta una «stima alla Fermi»?',
          options: [
            'Si spezza in numeri più facili da stimare',
            'Si cerca subito il dato esatto',
            'Si tira a indovinare il totale',
          ],
          why: 'Basta arrivare all’ordine di grandezza: decine, centinaia o migliaia.',
        },
      ],
    },
    {
      id: 'mind-overjustification',
      lesson: {
        title: 'Un premio può togliere la voglia',
        body: 'Nel 1973 alcuni bambini che amavano disegnare ricevettero un premio promesso per farlo. Settimane dopo, senza premio, disegnavano meno degli altri. Un compenso può trasformare un piacere in un lavoro. Un premio a sorpresa non aveva lo stesso effetto.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A un bambino piace leggere. Che cosa rischi promettendo un premio per ogni libro?',
          options: [
            'Che legga meno quando il premio finisce',
            'Che legga troppo in fretta per sempre',
            'Che dimentichi come si legge',
          ],
          why: 'Per le attività noiose un premio può invece aiutare: non c’è un piacere da rovinare.',
        },
      ],
    },
    {
      id: 'mind-working-memory',
      lesson: {
        title: 'Quante cose tieni a mente',
        body: 'Nel 1956 George Miller parlò di 7 elementi, più o meno 2. Studi più recenti dicono circa 4. Raggruppare aiuta: 3491945 è difficile, 349-1945 no. Un gruppo che conosci già occupa un solo posto.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come fai a ricordare più facilmente un numero lungo?',
          options: [
            'Lo divido in gruppi che hanno un senso',
            'Lo leggo più in fretta',
            'Lo imparo una cifra alla volta, a caso',
          ],
          why: 'Si chiama «chunking»: lo fanno anche gli scacchisti con le posizioni.',
        },
      ],
    },
    {
      id: 'mind-bystander',
      lesson: {
        title: 'In tanti si aiuta meno',
        body: 'Se una persona sta male in mezzo alla folla, ognuno pensa che ci penserà un altro. Nelle emergenze poco chiare la presenza di altri rallenta i soccorsi. Quando il pericolo è evidente, invece, qualcuno interviene quasi sempre.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Stai male in mezzo alla folla. Come aumenti la probabilità che qualcuno ti aiuti?',
          options: [
            'Indico una persona precisa e le chiedo aiuto',
            'Chiedo aiuto a tutti in generale',
            'Aspetto che si accorgano',
          ],
          why: '«Lei con la giacca rossa, chiami il 112» toglie ogni dubbio su chi deve agire.',
        },
      ],
    },
  ],
};
