import type { MixTopic } from './types';

export const health: MixTopic = {
  id: 'health',
  name: 'Salute e dati',
  color: '#a5e08a',
  ink: '#0d2208',
  art: 'pulse',
  mode: 'mix',
  concepts: [
    {
      id: 'health-base-rate',
      lesson: {
        title: 'Test accurato al 99%, positivo al 9%',
        body: 'Una malattia colpisce 1 persona su 1.000. Il test ha sensibilità e specificità del 99%. Se risulti positivo, la probabilità di essere malato è solo del 9% circa: i falsi positivi tra i tanti sani superano di molto i veri malati.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Sei positivo a un test. A parità di test, cosa rende più probabile che tu sia davvero malato?',
          options: [
            'Una malattia più diffusa tra i testati',
            'Un campione più grande',
            'Testare solo persone sane',
            'Un p-value più basso',
          ],
          why: 'Il valore predittivo positivo dipende dalla prevalenza. Per questo si testa chi ha già sintomi o fattori di rischio.',
        },
      ],
    },
    {
      id: 'health-number-needed-to-treat',
      lesson: {
        title: '«Riduce il rischio del 25%»: di quanto davvero?',
        body: 'Se il rischio passa dal 4% al 3%, la riduzione relativa è del 25%, quella assoluta di 1 punto. Bisogna quindi trattare 100 persone per evitare un caso. Quel numero si chiama NNT.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Una cura porta il rischio dal 10% all’8%. Quante persone tratti per evitare un caso (NNT)?',
          options: ['50', '20', '5', '80'],
          why: '1 / 0,02 = 50.',
        },
      ],
    },
    {
      id: 'health-censoring',
      lesson: {
        title: 'Anche chi sparisce dallo studio conta',
        body: 'In un’analisi di sopravvivenza alcuni pazienti escono prima dell’evento. Sono «censurati»: sappiamo che fino a quel giorno stavano bene. Kaplan-Meier usa questa informazione invece di buttarla.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Analisi di sopravvivenza: cosa succede se elimini i pazienti usciti prima dell’evento (censurati)?',
          options: [
            'La sopravvivenza risulta sottostimata',
            'Non cambia nulla',
            'La sopravvivenza risulta sovrastimata',
            'Aumenta la potenza statistica',
          ],
          why: 'Togli proprio persone rimaste a lungo senza eventi.',
        },
      ],
    },
    {
      id: 'health-omop',
      lesson: {
        title: 'OMOP: una lingua comune per gli ospedali',
        body: 'Ogni ospedale salva i dati a modo suo. OMOP definisce tabelle e codici comuni, così la stessa analisi può girare su database diversi senza spostare i dati dei pazienti.',
        source: 'https://www.ohdsi.org/data-standardization/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Il vantaggio principale di OMOP è…',
          options: [
            'riusare la stessa analisi su più database',
            'scambiare messaggi in tempo reale',
            'cifrare le cartelle cliniche',
            'archiviare immagini',
          ],
          why: 'Per lo scambio di dati tra sistemi si usa soprattutto FHIR.',
        },
      ],
    },
    {
      id: 'health-fhir',
      lesson: {
        title: 'FHIR: la cartella clinica come API',
        body: 'FHIR divide i dati sanitari in «risorse» leggibili via web: Patient per il paziente, Observation per misure e risultati di laboratorio, Condition per le diagnosi.',
        source: 'https://hl7.org/fhir/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In FHIR, in quale risorsa metti una misura di pressione?',
          options: ['Observation', 'Condition', 'Patient', 'Encounter'],
          why: 'Observation raccoglie le misure. Encounter è la visita o il ricovero.',
        },
      ],
    },
    {
      id: 'health-healthspan',
      lesson: {
        title: 'Vivere a lungo o stare bene a lungo',
        body: 'Il lifespan è quanto vivi. L’healthspan è quanto vivi in buona salute. Una terapia può allungare il primo senza toccare il secondo, e la ricerca sulla longevity punta a ridurre la distanza.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Una terapia aggiunge 2 anni di vita, tutti in cattiva salute. L’healthspan…',
          options: ['non cambia', 'sale di 2 anni', 'scende di 2 anni', 'raddoppia'],
          why: 'Conta solo gli anni in buona salute.',
        },
      ],
    },
    {
      id: 'health-fitness-confounding',
      lesson: {
        title: 'Più in forma, meno mortalità. Ma perché?',
        body: 'In uno studio su oltre 122.000 pazienti sottoposti a test da sforzo, chi aveva una capacità cardiorespiratoria più alta moriva meno. È uno studio osservazionale: chi è già malato spesso si allena meno, e questo confonde il legame.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Uno studio osservazionale: chi è più in forma muore meno. Quale problema impedisce di dire che è la causa?',
          options: [
            'Il confondimento',
            'Il campione troppo piccolo',
            'L’assenza di un esito',
            'L’uso di un placebo',
          ],
          why: 'Senza randomizzazione non puoi escludere che salute e allenamento abbiano una causa comune.',
        },
      ],
    },
    {
      id: 'health-simpsons-paradox',
      lesson: {
        title: 'La cura migliore che sembra la peggiore',
        body: 'In uno studio sui calcoli renali la terapia A vinceva sui calcoli piccoli (93% contro 87%) e su quelli grandi (73% contro 69%). Sommando tutto, vinceva la B: 83% contro 78%. A veniva usata più spesso nei casi difficili. È il paradosso di Simpson.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Una cura vince sia nei casi lievi sia nei gravi, ma perde nel totale. Come eviti la conclusione sbagliata?',
          options: [
            'Confrontando a parità di gravità',
            'Aumentando il campione',
            'Guardando solo il totale',
            'Eliminando i casi gravi',
          ],
          why: 'La gravità influenza sia la scelta della cura sia l’esito, quindi va tenuta fissa.',
        },
      ],
    },
    {
      id: 'health-immortal-time-bias',
      lesson: {
        title: 'Un vantaggio che arriva dal calendario',
        body: 'In alcuni studi si confronta chi ha ricevuto una cura con chi non l’ha ricevuta. Ma per riceverla bisognava essere ancora vivi quel giorno. Il tempo prima della cura è «immortale»: per costruzione, nel gruppo curato nessuno può morirci.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            '«Chi ha ricevuto il farmaco vive di più», ma per riceverlo doveva sopravvivere sei mesi. Che errore è?',
          options: ['Immortal time bias', 'Recall bias', 'Paradosso di Simpson', 'Overfitting'],
          why: 'Quei sei mesi garantiti vengono contati a favore del farmaco.',
        },
      ],
    },
    {
      id: 'health-hazard-ratio',
      lesson: {
        title: 'Il rischio, momento per momento',
        body: 'L’hazard ratio confronta la velocità con cui accadono gli eventi in due gruppi, tra chi in quel momento non li ha ancora avuti. 1 vuol dire nessuna differenza, meno di 1 vuol dire eventi più lenti con la cura.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un hazard ratio di 0,7 vuol dire che…',
          options: [
            'in ogni momento il tasso di eventi è il 30% più basso',
            'si vive il 30% in più',
            'il 70% guarisce',
            '30 pazienti su 100 sono salvati',
          ],
          why: 'È un rapporto tra tassi istantanei. Non si traduce direttamente in anni guadagnati.',
        },
      ],
    },
    {
      id: 'health-p-value',
      lesson: {
        title: 'Che cosa dice davvero un p-value',
        body: 'Il p-value risponde a una domanda strana: se la cura non facesse nulla, quanto spesso vedrei una differenza grande almeno come questa? Se è raro, dubito che la cura non faccia nulla. Non dice quanto è probabile che funzioni, né quanto.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'p = 0,03 significa…',
          options: [
            'dati così estremi sono rari se non c’è alcun effetto',
            'l’effetto ha il 97% di probabilità di essere vero',
            'l’effetto è grande',
            'il 3% dei pazienti risponde',
          ],
          why: 'Il p-value parla dei dati sotto l’ipotesi nulla, non della probabilità dell’ipotesi.',
        },
      ],
    },
    {
      id: 'health-heartbeats',
      lesson: {
        title: 'Un muscolo che non si ferma mai',
        body: 'A riposo il cuore batte tra 60 e 100 volte al minuto, e chi è molto allenato può stare sotto i 60. Un cuore allenato spinge più sangue a ogni battito, quindi gliene servono meno.',
      },
      exercises: [
        {
          type: 'estimate',
          prompt: 'A 70 battiti al minuto, quante volte batte il cuore in un giorno?',
          answer: 100800,
          min: 10000,
          max: 300000,
          step: 1000,
          unit: 'battiti',
          why: '70 × 60 × 24 = 100.800.',
        },
      ],
    },
    {
      id: 'health-randomization',
      lesson: {
        title: 'Perché si tira a sorte',
        body: 'In uno studio randomizzato è il caso a decidere chi riceve la cura. Così i due gruppi si somigliano in tutto, anche in ciò che nessuno ha misurato. Se alla fine stanno diversamente, la spiegazione più probabile è la cura.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A che cosa serve assegnare a sorte la cura in uno studio?',
          options: [
            'A rendere simili i gruppi, anche in ciò che non si misura',
            'A curare prima i pazienti più gravi',
            'A finire lo studio più in fretta',
          ],
          why: 'Correggere i dati dopo funziona solo per i fattori che conosci e hai misurato.',
        },
      ],
    },
    {
      id: 'health-double-blind',
      lesson: {
        title: 'Nessuno sa chi prende che cosa',
        body: 'In uno studio in doppio cieco né i pazienti né chi li valuta sanno chi riceve il farmaco. Se il medico lo sapesse potrebbe giudicare meglio chi è curato, anche senza volerlo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Chi non sa quale cura è stata data, in uno studio in doppio cieco?',
          options: ['I pazienti e chi li valuta', 'Solo i pazienti', 'Solo i medici'],
          why: 'Il codice si apre alla fine, quando i dati sono già raccolti.',
        },
      ],
    },
    {
      id: 'health-placebo',
      lesson: {
        title: 'L’effetto placebo ha dei limiti',
        body: 'Un placebo può alleviare sintomi che si percepiscono, come dolore o nausea. Non riduce un tumore. Parte del miglioramento, poi, ci sarebbe stata comunque: molti disturbi passano da soli, e si va dal medico quando si sta peggio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Su quali disturbi un placebo può avere più effetto?',
          options: ['Dolore e nausea', 'Tumori', 'Fratture'],
          why: 'Agisce su come il cervello elabora i sintomi, non sulla malattia che li causa.',
        },
      ],
    },
    {
      id: 'health-nocebo',
      lesson: {
        title: 'Leggere il foglietto può far male',
        body: 'Il nocebo è il contrario del placebo: chi si aspetta un effetto negativo lo sente più spesso. Negli studi in cieco sulle statine molti dolori muscolari comparivano quasi con la stessa frequenza anche in chi prendeva il placebo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'In uno studio in cieco chi prende il placebo ha dolori quasi come chi prende il farmaco. Che cosa indica?',
          options: [
            'Molti dolori non dipendono dal farmaco',
            'Il placebo conteneva il farmaco',
            'Il farmaco cura i dolori',
          ],
          why: 'La differenza tra i due gruppi è la parte dovuta davvero al farmaco.',
        },
      ],
    },
    {
      id: 'health-multiple-testing',
      lesson: {
        title: 'Venti prove, una scoperta finta',
        body: 'Con la soglia p < 0,05, un test su qualcosa che non esiste dà un falso allarme 1 volta su 20. Se fai 20 test indipendenti la probabilità di trovarne almeno uno è circa del 64%. Per questo si dichiara prima che cosa si cercherà.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Fai 20 test su effetti che non esistono, con soglia 0,05. Quanto è probabile almeno un risultato «significativo»?',
          options: ['Circa 64%', '5%', '20%', '100%'],
          why: '1 − 0,95²⁰ fa circa 0,64.',
        },
      ],
    },
    {
      id: 'health-confidence-interval',
      lesson: {
        title: 'Guarda l’intervallo, non solo il numero',
        body: '«La cura riduce il rischio del 20%, intervallo di confidenza al 95% da −45% a +10%» non è una buona notizia: i dati sono compatibili anche con un danno. Un intervallo largo di solito vuol dire pochi eventi osservati.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Un effetto è stimato a −20%, con intervallo di confidenza da −45% a +10%. Che cosa concludi?',
          options: [
            'I dati non escludono un effetto nullo',
            'La cura funziona di sicuro',
            'La cura è dannosa',
          ],
          why: 'L’intervallo comprende lo zero.',
        },
      ],
    },
    {
      id: 'health-surrogate-endpoint',
      lesson: {
        title: 'L’esame migliora, il paziente no',
        body: 'Negli anni Ottanta si davano farmaci che eliminavano le aritmie dopo un infarto, e l’elettrocardiogramma migliorava. Poi lo studio CAST li confrontò con un placebo: chi li prendeva moriva di più. Migliorare un esame non basta.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Negli anni Ottanta alcuni farmaci toglievano le aritmie, ma chi li prendeva moriva di più. Che cosa insegna?',
          options: [
            'Un esame migliore non garantisce una vita più lunga',
            'Le aritmie non esistono',
            'Un placebo cura l’infarto',
          ],
          why: 'Un «endpoint surrogato» è utile solo se è legato davvero a ciò che conta per il paziente.',
        },
      ],
    },
    {
      id: 'health-lead-time-bias',
      lesson: {
        title: 'Scoprirlo prima non è vivere di più',
        body: 'Una malattia uccide a 70 anni. Scoperta a 67 dai sintomi, la sopravvivenza è di 3 anni. Scoperta a 60 con uno screening, è di 10. La persona però muore alla stessa età. Per valutare uno screening si guarda la mortalità.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Uno screening fa salire la sopravvivenza dalla diagnosi, ma non cambia la mortalità. Che cosa succede?',
          options: ['Ha solo anticipato la diagnosi', 'Ha allungato la vita', 'Ha peggiorato le cure'],
          why: 'Si chiama «lead time bias»: il cronometro parte prima, ma il traguardo non si sposta.',
        },
      ],
    },
    {
      id: 'health-publication-bias',
      lesson: {
        title: 'Gli studi che non leggi',
        body: 'Uno studio con un risultato positivo viene pubblicato più facilmente di uno che non trova nulla. Se leggi solo quelli pubblicati, un farmaco sembra migliore di quanto sia. Registrare gli studi prima di farli serve a scoprire quelli spariti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché registrare uno studio clinico prima di cominciarlo?',
          options: [
            'Per accorgersi se i risultati non vengono pubblicati',
            'Per avere più pazienti',
            'Per saltare il controllo etico',
          ],
          why: 'Senza un registro nessuno saprebbe degli studi finiti in un cassetto.',
        },
      ],
    },
    {
      id: 'health-herd-immunity',
      lesson: {
        title: 'Quanti vaccinati servono',
        body: 'Se un malato contagia in media 4 persone, bisogna che almeno 3 su 4 siano immuni perché l’epidemia si spenga. La soglia è 1 − 1/R₀. Il morbillo contagia 12-18 persone, quindi serve circa il 95%.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Una malattia ha R₀ uguale a 5. Quale quota di immuni ferma la diffusione?',
          options: ['80%', '20%', '50%', '95%'],
          why: '1 − 1/5 = 0,8.',
        },
      ],
    },
    {
      id: 'health-mrna',
      lesson: {
        title: 'L’mRNA non tocca il DNA',
        body: 'Un vaccino a mRNA porta alle cellule le istruzioni per costruire un pezzo del virus. Le cellule lo leggono nel citoplasma, fuori dal nucleo dove sta il DNA, e poi lo demoliscono in poco tempo. Resta la memoria del sistema immunitario.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Dove viene letto l’mRNA di un vaccino?',
          options: [
            'Nel citoplasma, fuori dal nucleo',
            'Nel nucleo, insieme al DNA',
            'Nel sangue, fuori dalle cellule',
          ],
          why: 'Anche le tue cellule producono continuamente mRNA e lo smontano dopo l’uso.',
        },
      ],
    },
    {
      id: 'health-antibiotics',
      lesson: {
        title: 'Gli antibiotici non toccano i virus',
        body: 'Un antibiotico colpisce parti che solo i batteri hanno, come la loro parete. I virus non ne hanno: contro raffreddore e influenza è inutile. Usarlo quando non serve favorisce i batteri resistenti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché un antibiotico non cura l’influenza?',
          options: [
            'Colpisce strutture dei batteri che i virus non hanno',
            'Agisce solo dopo due settimane',
            'Funziona solo sui bambini',
          ],
          why: 'A volte lo si prescrive durante un’influenza per una complicazione batterica, non per il virus.',
        },
      ],
    },
    {
      id: 'health-hba1c',
      lesson: {
        title: 'L’esame che ricorda tre mesi',
        body: 'Il glucosio nel sangue si attacca all’emoglobina dei globuli rossi, che vivono circa 120 giorni. L’emoglobina glicata racconta quindi la glicemia media degli ultimi 2-3 mesi, non quella di stamattina.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa dice l’emoglobina glicata?',
          options: [
            'La glicemia media degli ultimi 2-3 mesi',
            'La glicemia di un momento preciso',
            'Quanto ferro c’è nel sangue',
          ],
          why: 'Per questo un giorno di dieta prima dell’esame non la cambia.',
        },
      ],
    },
    {
      id: 'health-blood-pressure',
      lesson: {
        title: 'Che cosa sono i due numeri',
        body: '«120 su 80» sono due pressioni: la massima quando il cuore si contrae, la minima quando si rilassa. Una sola misura dice poco, perché sale anche per l’ansia dello studio medico. Contano le misure ripetute.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Nella pressione «120 su 80», che cosa indica 80?',
          options: [
            'La pressione quando il cuore si rilassa',
            'I battiti al minuto',
            'La pressione quando il cuore si contrae',
          ],
          why: 'È la diastolica. Quella alta è la sistolica.',
        },
      ],
    },
    {
      id: 'health-hallmarks-of-aging',
      lesson: {
        title: 'Dodici segni dell’invecchiamento',
        body: 'Nel 2013 un gruppo di ricercatori riassunse l’invecchiamento in nove processi, dai danni al DNA all’accorciarsi dei telomeri. Nel 2023 sono diventati dodici, con infiammazione cronica, squilibri del microbiota e autofagia inceppata.',
        source: 'https://pubmed.ncbi.nlm.nih.gov/36599349/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa elencano gli «hallmarks of aging»?',
          options: [
            'I processi biologici legati all’invecchiamento',
            'Gli esami da fare dopo i 60 anni',
            'Le abitudini dei centenari',
          ],
          why: 'Serve ai ricercatori come mappa: sono i punti su cui si prova a intervenire.',
        },
      ],
    },
    {
      id: 'health-rapamycin-mice',
      lesson: {
        title: 'Il farmaco che allunga la vita ai topi',
        body: 'Nel 2009 un programma statunitense diede rapamicina a topi già anziani, di circa 600 giorni: vissero in media più a lungo, maschi e femmine. Nelle persone non è dimostrato, e il farmaco riduce le difese immunitarie.',
        source: 'https://pubmed.ncbi.nlm.nih.gov/19587680/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa si sa della rapamicina e della longevità?',
          options: [
            'Allunga la vita dei topi, nelle persone non è provato',
            'Allunga la vita delle persone di dieci anni',
            'Non ha effetti su nessun animale',
          ],
          why: 'Tra topi e persone ci sono molti passaggi, e gran parte dei risultati si perde per strada.',
        },
      ],
    },
    {
      id: 'health-telomeres',
      lesson: {
        title: 'I cappucci dei cromosomi',
        body: 'I telomeri proteggono le estremità dei cromosomi e si accorciano a ogni divisione della cellula. Quando sono troppo corti la cellula smette di dividersi. Allungarli non è per forza un bene: molti tumori riattivano proprio la telomerasi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché allungare i telomeri potrebbe essere rischioso?',
          options: [
            'Anche i tumori li mantengono per dividersi senza fine',
            'Le cellule diventerebbero troppo piccole',
            'Il DNA cambierebbe lettere',
          ],
          why: 'Il limite alle divisioni è anche una difesa contro il cancro.',
        },
      ],
    },
    {
      id: 'health-muscle-loss',
      lesson: {
        title: 'Il muscolo si perde piano, ma si allena sempre',
        body: 'Dopo i 30-40 anni la massa muscolare cala lentamente, e più in fretta dopo i 60. Perderne troppa aumenta cadute e fragilità. L’allenamento di forza però funziona a ogni età: già nel 1990 uno studio lo mostrò in persone di circa 90 anni.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A 85 anni ha ancora senso l’allenamento di forza?',
          options: [
            'Sì, i muscoli rispondono anche in età molto avanzata',
            'No, dopo i 60 anni non serve più',
            'Solo per chi lo faceva da giovane',
          ],
          why: 'Il programma va adattato alla persona, ma la capacità di guadagnare forza resta.',
        },
      ],
    },
    {
      id: 'health-glp1',
      lesson: {
        title: 'I farmaci che fanno passare la fame',
        body: 'Semaglutide imita il GLP-1, un ormone che l’intestino rilascia dopo i pasti e che dà sazietà. In uno studio su circa 2.000 adulti con obesità o sovrappeso, dopo 68 settimane il peso era calato in media del 15%, contro il 2% con il placebo.',
        source: 'https://pubmed.ncbi.nlm.nih.gov/33567185/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come fa semaglutide a ridurre il peso?',
          options: [
            'Imita un ormone che dà sazietà',
            'Impedisce di assorbire i grassi',
            'Aumenta la massa muscolare',
          ],
          why: 'Smettendo il farmaco, gran parte del peso di solito ritorna.',
        },
      ],
    },
    {
      id: 'health-life-expectancy',
      lesson: {
        title: 'Nel passato non si moriva tutti a 35 anni',
        body: 'Una speranza di vita di 35 anni non vuol dire che a 40 si era vecchi. La media era abbassata dai moltissimi bambini che morivano nei primi anni. Chi arrivava a 20 anni ne viveva spesso altri 35 o 40.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché la speranza di vita alla nascita era così bassa nei secoli passati?',
          options: [
            'Morivano moltissimi bambini',
            'Quasi nessuno superava i 40 anni',
            'Si contavano gli anni in modo diverso',
          ],
          why: 'Una media nasconde la forma dei dati: qui c’erano due gruppi molto diversi.',
        },
      ],
    },
    {
      id: 'health-snow-cholera',
      lesson: {
        title: 'La mappa che trovò il colera',
        body: 'Nel 1854 a Londra il medico John Snow segnò su una mappa i morti di colera di Soho: si concentravano intorno a una pompa dell’acqua. Fece togliere la maniglia. Allora quasi tutti pensavano che la malattia viaggiasse con l’aria cattiva.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come capì John Snow, nel 1854, che il colera veniva dall’acqua?',
          options: ['Segnò i morti su una mappa', 'Vide il batterio al microscopio', 'Provò un vaccino'],
          why: 'Il batterio fu accettato come causa solo decenni dopo: i dati erano arrivati prima.',
        },
      ],
    },
    {
      id: 'health-semmelweis',
      lesson: {
        title: 'Lavarsi le mani sembrava un’offesa',
        body: 'A Vienna, nel 1847, Ignaz Semmelweis notò che morivano più madri nel reparto dei medici, che venivano dalle autopsie, che in quello delle ostetriche. Impose di lavarsi le mani con cloruro di calce e i morti crollarono. Molti colleghi non gli credettero.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa fece crollare le morti nel reparto di Ignaz Semmelweis, nel 1847?',
          options: [
            'Lavarsi le mani prima delle visite',
            'Dare antibiotici alle madri',
            'Aprire le finestre',
          ],
          why: 'Non sapeva spiegare il perché: la teoria dei germi arrivò dopo, e anche per questo fu respinto.',
        },
      ],
    },
    {
      id: 'health-microbiome',
      lesson: {
        title: 'Tanti batteri quante cellule',
        body: 'Si diceva che nel corpo ci fossero dieci batteri per ogni cellula umana. Un calcolo del 2016 ha corretto il numero: circa 38.000 miliardi di batteri contro 30.000 miliardi di cellule. Quasi alla pari, e in tutto pesano circa 200 grammi.',
        source: 'https://pubmed.ncbi.nlm.nih.gov/27541692/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanti batteri ci sono nel corpo, rispetto alle cellule umane?',
          options: ['Più o meno altrettanti', 'Dieci volte di più', 'Cento volte di meno'],
          why: 'La maggior parte delle nostre cellule sono globuli rossi, e la maggior parte dei batteri sta nel colon.',
        },
      ],
    },
    {
      id: 'health-pseudonymized-data',
      lesson: {
        title: 'Togliere il nome non basta',
        body: 'Se sostituisci i nomi con dei codici i dati sono pseudonimizzati, non anonimi: data di nascita, sesso e codice postale insieme possono bastare a riconoscere una persona. Per il GDPR restano dati personali.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In una tabella di pazienti sostituisci i nomi con dei codici. Per il GDPR che dati sono?',
          options: ['Ancora dati personali', 'Dati anonimi', 'Dati pubblici'],
          why: 'Diventano anonimi solo se nessuno può più risalire alla persona con mezzi ragionevoli.',
        },
      ],
    },
    {
      id: 'health-side-effects-scale',
      lesson: {
        title: '«Raddoppia il rischio»: di quanto?',
        body: 'Se un rischio passa da 1 a 2 persone su 100.000 è raddoppiato, e un titolo può dirlo senza mentire. In numeri assoluti è un caso in più ogni 100.000. La domanda utile è sempre: raddoppia partendo da quanto?',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un titolo dice «il farmaco raddoppia il rischio». Quale informazione ti serve per prima?',
          options: ['Il rischio di partenza', 'Il prezzo del farmaco', 'Il nome della rivista'],
          why: 'Il doppio di un rischio minuscolo è ancora minuscolo.',
        },
      ],
    },
  ],
};
