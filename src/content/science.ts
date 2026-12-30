import type { MixTopic } from './types';

export const science: MixTopic = {
  id: 'science',
  name: 'Scienza',
  color: '#7ddbe8',
  ink: '#04242b',
  art: 'waves',
  mode: 'mix',
  concepts: [
    {
      id: 'sci-sunlight-delay',
      lesson: {
        title: 'Il Sole che vedi è di otto minuti fa',
        body: 'La luce percorre circa 300.000 km al secondo e il Sole è a 150 milioni di km. Quindi ci mette poco più di 8 minuti. La luce della stella più vicina dopo il Sole viaggia invece da oltre 4 anni.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto tempo impiega la luce del Sole ad arrivare sulla Terra?',
          options: ['Circa 8 minuti', 'Circa 1 secondo', 'Circa un giorno'],
          why: '150 milioni diviso 300.000 fa 500 secondi.',
        },
      ],
    },
    {
      id: 'sci-seasons',
      lesson: {
        title: 'D’inverno siamo più vicini al Sole',
        body: 'La Terra è più vicina al Sole all’inizio di gennaio. Le stagioni dipendono dall’inclinazione dell’asse, circa 23 gradi: d’estate il tuo emisfero è rivolto verso il Sole, i raggi arrivano più dritti e le giornate sono più lunghe.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa causa le stagioni?',
          options: ['L’inclinazione dell’asse terrestre', 'La distanza dal Sole', 'La velocità di rotazione'],
          why: 'Se fosse la distanza, avremmo l’estate nello stesso mese in tutto il mondo.',
        },
      ],
    },
    {
      id: 'sci-blue-sky',
      lesson: {
        title: 'Perché il cielo è blu',
        body: 'Le molecole dell’aria deviano la luce blu molto più di quella rossa, e la spargono in ogni direzione. Al tramonto la luce attraversa più aria: il blu si è già disperso per strada e arrivano arancione e rosso.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché al tramonto il cielo diventa rosso?',
          options: [
            'La luce attraversa più aria e perde il blu',
            'Il Sole si raffredda',
            'L’aria riflette il colore della terra',
          ],
          why: 'Lo stesso fenomeno, la diffusione di Rayleigh, spiega il blu di giorno e il rosso di sera.',
        },
      ],
    },
    {
      id: 'sci-ice-floats',
      lesson: {
        title: 'Il ghiaccio è strano',
        body: 'Quasi tutte le sostanze sono più dense da solide che da liquide. L’acqua no: gelando si espande di circa il 9% e galleggia. Per questo i laghi gelano dall’alto, e sotto il ghiaccio i pesci sopravvivono.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché un lago gela a partire dalla superficie?',
          options: [
            'Il ghiaccio è meno denso dell’acqua',
            'L’aria spinge il ghiaccio verso l’alto',
            'Il fondo è scaldato dai pesci',
          ],
          why: 'L’acqua più densa, a circa 4 °C, resta sul fondo.',
        },
      ],
    },
    {
      id: 'sci-venus-day',
      lesson: {
        title: 'Un giorno più lungo di un anno',
        body: 'Venere impiega 243 giorni terrestri a ruotare su sé stesso e 225 a girare intorno al Sole. Ruota anche al contrario rispetto alla Terra: lì il Sole sorge a ovest.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa ha di strano Venere?',
          options: [
            'Ruota su sé stesso più lentamente di quanto orbita',
            'Non ha un’atmosfera',
            'È più freddo della Terra',
          ],
          why: 'Ha un’atmosfera densissima, che lo rende il pianeta più caldo: circa 465 °C.',
        },
      ],
    },
    {
      id: 'sci-moon-leaving',
      lesson: {
        title: 'La Luna si allontana',
        body: 'Ogni anno la Luna si allontana di circa 3,8 centimetri. Lo sappiamo con precisione perché gli astronauti dell’Apollo hanno lasciato degli specchi, e dalla Terra si misura il tempo di ritorno di un laser.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come si misura che la Luna si allontana?',
          options: [
            'Con un laser riflesso da specchi sulla Luna',
            'Pesando le maree',
            'Con un filo lasciato dall’Apollo 11',
          ],
          why: 'In cambio la Terra rallenta: tra milioni di anni i giorni saranno più lunghi.',
        },
      ],
    },
    {
      id: 'sci-tides',
      lesson: {
        title: 'Perché le maree sono due al giorno',
        body: 'La Luna attira di più l’acqua dal lato vicino e meno quella dal lato opposto. Il mare si allunga in entrambe le direzioni. Mentre la Terra gira, ogni costa attraversa di solito due rigonfiamenti al giorno.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché in molti luoghi ci sono due alte maree al giorno?',
          options: [
            'L’acqua si gonfia sul lato verso la Luna e su quello opposto',
            'La Luna gira due volte al giorno',
            'Il vento cambia due volte',
          ],
          why: 'Il Sole contribuisce per poco meno della metà della Luna.',
        },
      ],
    },
    {
      id: 'sci-gps-relativity',
      lesson: {
        title: 'Senza Einstein il GPS sbaglierebbe',
        body: 'Gli orologi sui satelliti GPS avanzano di circa 38 microsecondi al giorno rispetto ai nostri: corrono, e lì la gravità è più debole. Senza la correzione della relatività, la posizione sbaglierebbe di chilometri in un solo giorno.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché gli orologi dei satelliti GPS vanno corretti?',
          options: [
            'Il tempo scorre diversamente in orbita',
            'Le batterie si scaricano',
            'Il freddo li rallenta',
          ],
          why: 'La velocità li rallenta di 7 microsecondi, la gravità più debole li accelera di 45.',
        },
      ],
    },
    {
      id: 'sci-trees-from-air',
      lesson: {
        title: 'Di che cosa è fatto un albero',
        body: 'La massa di un albero non viene dal terreno ma dall’aria. Con la fotosintesi la pianta prende anidride carbonica e, con acqua e luce, costruisce zuccheri e legno. Dal suolo arrivano acqua e pochi minerali.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Da dove viene la maggior parte del carbonio nel legno di un albero?',
          options: ['Dall’anidride carbonica dell’aria', 'Dal terreno', 'Dall’acqua piovana'],
          why: 'Quando il legno brucia, il carbonio torna nell’aria come anidride carbonica.',
        },
      ],
    },
    {
      id: 'sci-stegosaurus',
      lesson: {
        title: 'Il T. rex è più vicino a noi',
        body: 'Lo stegosauro visse circa 150 milioni di anni fa, il tirannosauro circa 67. Tra loro passarono più di 80 milioni di anni. Tra il T. rex e noi, 66. I dinosauri dominarono talmente a lungo che alcuni erano già fossili per altri.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Chi è più vicino nel tempo al T. rex?',
          options: ['Noi', 'Lo stegosauro', 'Sono alla stessa distanza'],
          why: '66 milioni di anni contro più di 80.',
        },
      ],
    },
    {
      id: 'sci-birds-dinosaurs',
      lesson: {
        title: 'Hai già visto un dinosauro',
        body: 'Gli uccelli discendono da piccoli dinosauri carnivori, parenti lontani del velociraptor. Per i biologi sono dinosauri a tutti gli effetti: l’asteroide di 66 milioni di anni fa fece sparire gli altri.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale animale vivente è il parente più stretto del T. rex?',
          options: ['Una gallina', 'Un coccodrillo', 'Una lucertola'],
          why: 'I coccodrilli vengono subito dopo: hanno con i dinosauri un antenato comune più antico.',
        },
      ],
    },
    {
      id: 'sci-lightning-heat',
      lesson: {
        title: 'Più caldo della superficie del Sole',
        body: 'Un fulmine scalda l’aria fino a circa 30.000 °C, cinque volte la superficie del Sole. L’aria si espande di colpo e fa il tuono. Conta i secondi tra lampo e tuono e dividi per 3: sono i chilometri di distanza.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Senti il tuono 6 secondi dopo il lampo. Quanto è lontano il fulmine?',
          options: ['Circa 2 km', 'Circa 6 km', 'Circa 20 km'],
          why: 'Il suono fa circa un chilometro ogni 3 secondi.',
        },
      ],
    },
    {
      id: 'sci-everest-boiling',
      lesson: {
        title: 'Un tè tiepido sull’Everest',
        body: 'L’acqua bolle quando riesce a vincere la pressione dell’aria. In cima all’Everest la pressione è un terzo di quella al mare e l’acqua bolle a circa 70 °C. La pentola a pressione fa il contrario: arriva a circa 120 °C.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché in alta montagna la pasta cuoce più lentamente?',
          options: [
            'L’acqua bolle a una temperatura più bassa',
            'L’acqua non bolle mai',
            'L’aria fredda entra nella pentola',
          ],
          why: 'Alzare la fiamma non serve: l’acqua che bolle non diventa più calda.',
        },
      ],
    },
    {
      id: 'sci-octopus',
      lesson: {
        title: 'Tre cuori e sangue blu',
        body: 'Un polpo ha tre cuori: due spingono il sangue nelle branchie, uno nel resto del corpo. Il sangue è blu perché trasporta l’ossigeno con il rame invece che con il ferro. La maggior parte dei suoi neuroni sta nelle braccia.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché il sangue del polpo è blu?',
          options: [
            'Trasporta l’ossigeno con il rame',
            'Riflette il colore del mare',
            'Non contiene ossigeno',
          ],
          why: 'La proteina si chiama emocianina. La nostra emoglobina usa il ferro ed è rossa.',
        },
      ],
    },
    {
      id: 'sci-carbon-dating',
      lesson: {
        title: 'L’orologio dentro le ossa',
        body: 'Finché è vivo, un organismo assorbe carbonio-14. Poi smette, e la quantità si dimezza ogni 5.730 anni circa. Misurando quanto ne resta si trova l’età. Funziona fino a circa 50.000 anni: per i dinosauri servono altri metodi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In un osso resta un quarto del carbonio-14 iniziale. Quanti anni ha, circa?',
          options: ['11.500 anni', '5.700 anni', '23.000 anni'],
          why: 'Un quarto vuol dire due dimezzamenti.',
        },
      ],
    },
    {
      id: 'sci-crispr',
      lesson: {
        title: 'Forbici per il DNA, inventate dai batteri',
        body: 'CRISPR è una difesa dei batteri: conservano pezzi di DNA dei virus per riconoscerli e tagliarli. Emmanuelle Charpentier e Jennifer Doudna ne hanno fatto uno strumento per modificare un gene preciso, e nel 2020 hanno vinto il Nobel.',
        source: 'https://www.nobelprize.org/prizes/chemistry/2020/press-release/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A che cosa serve CRISPR ai batteri, in natura?',
          options: [
            'A riconoscere e tagliare il DNA dei virus',
            'A scambiarsi il cibo',
            'A muoversi più in fretta',
          ],
          why: 'Il primo farmaco basato su CRISPR, contro l’anemia falciforme, è stato approvato a fine 2023.',
        },
      ],
    },
    {
      id: 'sci-gravitational-waves',
      lesson: {
        title: 'Lo spazio che trema',
        body: 'Nel 2015 due strumenti negli Stati Uniti sentirono per la prima volta un’onda gravitazionale, prodotta da due buchi neri che si erano fusi oltre un miliardo di anni prima. Aveva cambiato la lunghezza di 4 km di molto meno di un protone.',
        source: 'https://www.ligo.caltech.edu/page/press-release-gw150914',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa produsse la prima onda gravitazionale osservata, nel 2015?',
          options: ['La fusione di due buchi neri', 'L’esplosione del Sole', 'Un terremoto'],
          why: 'Einstein le aveva previste nel 1916, e dubitava che si potessero misurare.',
        },
      ],
    },
    {
      id: 'sci-greenhouse',
      lesson: {
        title: 'Senza effetto serra saremmo a −18',
        body: 'L’atmosfera lascia passare la luce del Sole e trattiene parte del calore che la Terra rimanda. Senza gas serra la temperatura media sarebbe circa −18 °C invece di 15. Il problema non è l’effetto serra, è che lo stiamo rinforzando.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come sarebbe la Terra senza alcun effetto serra?',
          options: ['Molto più fredda, circa −18 °C di media', 'Uguale a oggi', 'Molto più calda'],
          why: 'Vapore acqueo e anidride carbonica ne fanno la parte più grande.',
        },
      ],
    },
    {
      id: 'sci-bee-dance',
      lesson: {
        title: 'Le api danno indicazioni ballando',
        body: 'Un’ape che ha trovato fiori torna all’alveare e balla. L’angolo della danza indica la direzione rispetto al Sole, la durata la distanza. Lo decifrò Karl von Frisch, premio Nobel nel 1973.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa comunica la danza di un’ape?',
          options: [
            'Direzione e distanza del cibo',
            'Il pericolo di un predatore',
            'Che è pronta a riprodursi',
          ],
          why: 'Le compagne la seguono al buio, dentro l’alveare, e poi volano dritte ai fiori.',
        },
      ],
    },
    {
      id: 'sci-tardigrades',
      lesson: {
        title: 'L’animale che sopravvive allo spazio',
        body: 'I tardigradi sono lunghi meno di un millimetro e vivono anche nel muschio. Se l’acqua manca si seccano e quasi si spengono. Nel 2007 alcuni sono rimasti esposti allo spazio per dieci giorni, e una parte si è ripresa.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come fanno i tardigradi a resistere a condizioni estreme?',
          options: [
            'Si seccano e quasi fermano il metabolismo',
            'Hanno un guscio di metallo',
            'Producono calore',
          ],
          why: 'Protetti dalle radiazioni ultraviolette, molti si sono ripresi e hanno anche deposto uova.',
        },
      ],
    },
    {
      id: 'sci-fungi',
      lesson: {
        title: 'Un fungo è più parente tuo che dell’insalata',
        body: 'Funghi e animali si sono separati dopo che il loro antenato comune si era già diviso dalle piante, più di un miliardo di anni fa. Come noi, i funghi non fanno fotosintesi e si nutrono di materia prodotta da altri.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A chi sono più imparentati i funghi?',
          options: ['Agli animali', 'Alle piante', 'Ai batteri'],
          why: 'La loro parete contiene chitina, la stessa sostanza della corazza degli insetti.',
        },
      ],
    },
    {
      id: 'sci-fresh-water',
      lesson: {
        title: 'Quasi tutta l’acqua è salata',
        body: 'Solo il 2,5% circa dell’acqua del pianeta è dolce, e più di due terzi di questa sono ghiaccio. Fiumi e laghi, da cui prendiamo gran parte di ciò che usiamo, sono molto meno dell’1% del totale.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Dove si trova la maggior parte dell’acqua dolce della Terra?',
          options: ['Nei ghiacci', 'Nei fiumi', 'Nei laghi'],
          why: 'Subito dopo viene l’acqua sotterranea.',
        },
      ],
    },
    {
      id: 'sci-continents-drift',
      lesson: {
        title: 'I continenti si muovono come le unghie',
        body: 'Le placche della crosta terrestre si spostano di pochi centimetri all’anno, più o meno quanto crescono le unghie. Europa e Nord America si allontanano di circa 2 cm l’anno. In 100 milioni di anni sono 2.000 km.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto si spostano i continenti in un anno?',
          options: ['Pochi centimetri', 'Alcuni chilometri', 'Un millesimo di millimetro'],
          why: 'Alfred Wegener lo propose nel 1912, ma fu accettato solo negli anni Sessanta.',
        },
      ],
    },
    {
      id: 'sci-microwave',
      lesson: {
        title: 'Come scalda un microonde',
        body: 'Le microonde fanno ruotare avanti e indietro le molecole d’acqua miliardi di volte al secondo, e il movimento diventa calore. Penetrano solo pochi centimetri: il centro si scalda per contatto. Per questo conviene mescolare e aspettare un minuto.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché un piatto asciutto si scalda poco nel microonde?',
          options: ['Contiene poca acqua', 'Riflette tutta la luce', 'È troppo pesante'],
          why: 'Non rendono il cibo radioattivo: sono onde come quelle della radio, solo più corte.',
        },
      ],
    },
    {
      id: 'sci-exoplanets',
      lesson: {
        title: 'Pianeti intorno ad altri soli',
        body: 'Nel 1995 Michel Mayor e Didier Queloz trovarono il primo pianeta intorno a una stella simile al Sole, osservando la stella oscillare. Oggi se ne conoscono migliaia. Molti si scoprono perché, passando davanti alla stella, ne abbassano un po’ la luce.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Come si scopre la maggior parte dei pianeti di altre stelle?',
          options: [
            'Dal calo di luce quando passano davanti alla stella',
            'Fotografandoli da vicino',
            'Dai segnali radio che emettono',
          ],
          why: 'È il metodo dei transiti, usato dai telescopi Kepler e TESS.',
        },
      ],
    },
    {
      id: 'sci-voyager',
      lesson: {
        title: 'Il messaggio in bottiglia più lontano',
        body: 'Voyager 1 è partita nel 1977 e nel 2012 è uscita dalla bolla di particelle del Sole. È l’oggetto umano più lontano: un suo segnale impiega circa un giorno ad arrivare. A bordo c’è un disco d’oro con suoni e musica della Terra.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa ha fatto Voyager 1 nel 2012?',
          options: [
            'È entrata nello spazio interstellare',
            'È atterrata su Plutone',
            'È tornata verso la Terra',
          ],
          why: 'Per arrivare vicino a un’altra stella le serviranno circa 40.000 anni.',
        },
      ],
    },
    {
      id: 'sci-leap-years',
      lesson: {
        title: 'Perché il 2100 non sarà bisestile',
        body: 'La Terra gira intorno al Sole in 365,2422 giorni, non 365,25. Un giorno in più ogni 4 anni è un po’ troppo. Così gli anni che finiscono per 00 sono bisestili solo se si dividono per 400: il 2000 sì, il 2100 no.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale anno non è bisestile?',
          options: ['2100', '2000', '2028', '2400'],
          why: '2100 si divide per 100 ma non per 400.',
        },
      ],
    },
    {
      id: 'sci-kilogram',
      lesson: {
        title: 'Il chilo non è più un oggetto',
        body: 'Fino al 2019 il chilogrammo era un cilindro di platino e iridio custodito vicino a Parigi. Le sue copie, però, non pesavano più esattamente uguale. Ora è definito fissando il valore di una costante della natura, quella di Planck.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Da quando è cambiata la definizione, nel 2019, su che cosa si basa il chilogrammo?',
          options: ['Una costante della fisica', 'Un cilindro di metallo', 'Un litro d’acqua'],
          why: 'Così chiunque può ricavarlo in laboratorio, senza confrontarsi con Parigi.',
        },
      ],
    },
    {
      id: 'sci-sink-myth',
      lesson: {
        title: 'L’acqua del lavandino non sa dove si trova',
        body: 'Si dice che nei due emisferi l’acqua giri in versi opposti nello scarico. La rotazione della Terra decide il verso degli uragani, ma su un lavandino è troppo debole: contano la forma e come si muoveva l’acqua.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa decide il verso in cui gira l’acqua di un lavandino?',
          options: [
            'La forma e il movimento iniziale dell’acqua',
            'L’emisfero in cui ti trovi',
            'La fase della Luna',
          ],
          why: 'L’effetto Coriolis si vede solo su distanze di centinaia di chilometri.',
        },
      ],
    },
    {
      id: 'sci-neurons',
      lesson: {
        title: 'Il cervello usa molta energia',
        body: 'Un cervello umano ha circa 86 miliardi di neuroni. Pesa il 2% del corpo e consuma circa il 20% dell’energia a riposo, più o meno 20 watt. Non è vero che ne usiamo solo il 10%: nell’arco di una giornata lavorano tutte le parti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanta energia a riposo consuma il cervello, che pesa il 2% del corpo?',
          options: ['Circa il 20%', 'Circa il 2%', 'Circa il 60%'],
          why: 'Gran parte serve a tenere pronti i neuroni, anche quando non fai nulla.',
        },
      ],
    },
    {
      id: 'sci-fusion',
      lesson: {
        title: 'Unire o spezzare gli atomi',
        body: 'Le centrali nucleari spezzano atomi pesanti: è la fissione. Il Sole unisce atomi leggeri: è la fusione. Per farla sulla Terra servono oltre 100 milioni di gradi. Nel 2022 un esperimento ha ottenuto più energia di quella dei laser sul bersaglio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa succede nel Sole?',
          options: [
            'Atomi di idrogeno si uniscono in elio',
            'Atomi di uranio si spezzano',
            'L’idrogeno brucia con l’ossigeno',
          ],
          why: 'Contando tutta l’energia usata dai laser, l’esperimento del 2022 era ancora molto in perdita.',
        },
      ],
    },
    {
      id: 'sci-universe-expansion',
      lesson: {
        title: 'Non c’è un centro',
        body: 'Le galassie lontane si allontanano da noi, e quelle più distanti vanno più veloci. Non vuol dire che siamo al centro: è lo spazio che si allarga ovunque, come l’uvetta in un impasto che lievita. Ogni chicco vede allontanarsi gli altri.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Perché vediamo quasi tutte le galassie lontane allontanarsi da noi?',
          options: [
            'Lo spazio si espande ovunque',
            'Siamo al centro dell’universo',
            'La Via Lattea le respinge',
          ],
          why: 'Dal ritmo dell’espansione si ricava l’età dell’universo: circa 13,8 miliardi di anni.',
        },
      ],
    },
    {
      id: 'sci-antibiotic-discovery',
      lesson: {
        title: 'Una muffa sul piattino sbagliato',
        body: 'Nel 1928 Alexander Fleming tornò dalle vacanze e trovò una muffa in una coltura di batteri: intorno a essa i batteri erano morti. Era un Penicillium. Farne un medicinale richiese altri dieci anni e il lavoro di Florey e Chain.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Che cosa notò Alexander Fleming nel 1928?',
          options: [
            'Una muffa che uccideva i batteri vicini',
            'Un batterio che uccideva i virus',
            'Una muffa che curava la febbre',
          ],
          why: 'I tre divisero il Nobel nel 1945. Fleming avvertì subito del rischio di resistenza.',
        },
      ],
    },
    {
      id: 'sci-dna-length',
      lesson: {
        title: 'Due metri di DNA in ogni cellula',
        body: 'Se stendi il DNA di una sola cellula misura circa 2 metri, e sta in un nucleo di pochi millesimi di millimetro. Solo l’1-2% contiene istruzioni per costruire proteine. Una parte del resto regola quando usarle.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanta parte del DNA umano contiene istruzioni per le proteine?',
          options: ['Circa l’1-2%', 'Circa metà', 'Quasi tutto'],
          why: 'Quanto del resto sia davvero utile è ancora discusso.',
        },
      ],
    },
    {
      id: 'sci-tongue-map',
      lesson: {
        title: 'La mappa della lingua è sbagliata',
        body: 'Molti libri mostrano il dolce sulla punta e l’amaro in fondo. In realtà ogni zona con papille sente tutti i gusti, con piccole differenze. L’errore nasce da una lettura sbagliata di uno studio tedesco del 1901.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In quale zona della lingua si sente il dolce?',
          options: ['In tutte quelle con papille gustative', 'Solo sulla punta', 'Solo in fondo'],
          why: 'I gusti riconosciuti sono cinque: dolce, salato, acido, amaro e umami.',
        },
      ],
    },
    {
      id: 'sci-deep-sea-light',
      lesson: {
        title: 'Quasi tutti brillano, in fondo al mare',
        body: 'Sotto i 200 metri la luce del Sole quasi non arriva. In una ricerca in California circa tre quarti degli animali osservati in mare aperto producevano luce, per attirare prede, confondere i predatori o nascondere la propria ombra.',
        source: 'https://www.nature.com/articles/srep45750',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A che cosa serve la luce prodotta dagli animali marini profondi?',
          options: ['A cacciare, difendersi e nascondersi', 'A scaldare l’acqua', 'A far crescere le alghe'],
          why: 'Illuminare la pancia cancella l’ombra, per chi guarda dal basso.',
        },
      ],
    },
  ],
};
