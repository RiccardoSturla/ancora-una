import { buildUnit, reading, verbTable } from './build';

export const gettingAround = buildUnit({
  id: 'pt-getting-around',
  title: 'In giro',
  goal: 'Chiedere la strada e prendere i mezzi giusti',
  lessons: [
    {
      id: 'pt-where-is',
      lesson: {
        title: 'Per i luoghi si usa «ficar»',
        body: '«Onde fica a estação?» è «dove si trova la stazione?». «Ficar» vuol dire anche restare: «Fico em casa», resto a casa. Per una cosa o una persona che si sposta usi «estar»: «Onde está o Rui?».',
        say: 'Onde fica a estação?',
      },
      hint: 'I palazzi non si muovono: «restano» lì, quindi «ficar».',
      exercises: [
        {
          type: 'order',
          prompt: 'Dove si trova la stazione?',
          answer: 'Onde fica a estação',
          extra: ['o', 'quando'],
          why: '«Estação» è femminile, e vuol dire anche stagione.',
          say: 'Onde fica a estação?',
        },
        {
          type: 'choice',
          prompt: '«Hoje fico em casa.» Cosa fa?',
          options: ['Resta a casa', 'Cerca casa', 'Esce di casa', 'Compra casa'],
          why: '«Ficar» con una persona vuol dire restare.',
          say: 'Hoje fico em casa.',
        },
      ],
    },
    {
      id: 'pt-transport',
      lesson: {
        title: 'Autobus, treno e tram',
        body: 'L’autobus è «o autocarro», il treno «o comboio», il tram «o elétrico». In Brasile cambia tutto: «ônibus», «trem» e «bonde». La fermata è «paragem».',
        say: 'O autocarro. O comboio. O elétrico.',
      },
      hint: '«Comboio» è come «convoglio»: una fila di vagoni.',
      exercises: [
        {
          type: 'choice',
          prompt: 'A Lisbona, «o autocarro» è…',
          options: ['l’autobus', 'l’automobile', 'il tram', 'il camion'],
          why: 'L’automobile è «carro», il camion «camião».',
          say: 'O autocarro.',
        },
        {
          type: 'choice',
          prompt: 'Vuoi andare da Lisbona a Porto in treno. Cosa cerchi?',
          options: ['O comboio', 'O elétrico', 'O trem', 'O autocarro'],
          why: '«Trem» è brasiliano. In Portogallo il treno è «comboio».',
          say: 'O comboio para o Porto.',
        },
        {
          type: 'gap',
          prompt: 'Il 28 è un tram famoso',
          text: 'O 28 é um ___ famoso',
          options: ['elétrico', 'comboio', 'avião', 'barco'],
          why: 'Si chiama così perché sostituì i tram a cavalli.',
          say: 'O vinte e oito é um elétrico famoso.',
        },
      ],
    },
    {
      id: 'pt-directions',
      lesson: {
        title: 'Destra, sinistra, sempre dritto',
        body: '«À direita» è a destra, «à esquerda» a sinistra, «em frente» dritto. «Vire à direita», giri a destra. «Siga em frente», vada dritto.',
        say: 'Siga em frente e vire à esquerda.',
      },
      hint: '«Esquerda» è come lo spagnolo «izquierda»: probabilmente di origine basca.',
      exercises: [
        {
          type: 'choice',
          prompt: '«Vire à esquerda.» Da che parte vai?',
          options: ['A sinistra', 'A destra', 'Dritto', 'Indietro'],
          why: '«Virar» è girare, «esquerda» sinistra.',
          say: 'Vire à esquerda.',
        },
        {
          type: 'order',
          prompt: 'Vada dritto e giri a destra',
          answer: 'Siga em frente e vire à direita',
          extra: ['esquerda', 'para'],
          why: '«Siga» viene da «seguir», seguire.',
          say: 'Siga em frente e vire à direita.',
        },
      ],
    },
    {
      id: 'pt-contractions',
      lesson: {
        title: 'Nel e del: no, na, do, da',
        body: 'Anche il portoghese fonde preposizione e articolo. Em più o fa «no», em più a fa «na». De più o fa «do», de più a fa «da». «No museu», nel museo. «Na rua», per strada.',
        say: 'No museu. Na rua. Do museu. Da rua.',
      },
      hint: '«No» non è mai un rifiuto: quello è «não».',
      exercises: [
        {
          type: 'choice',
          prompt: '«Estou no hotel» vuol dire…',
          options: ['Sono in hotel', 'Non sono in hotel', 'Niente hotel', 'Esco dall’hotel'],
          why: '«No» è «em» più «o», cioè «nel».',
          say: 'Estou no hotel.',
        },
        {
          type: 'gap',
          prompt: 'Siamo in spiaggia',
          text: 'Estamos ___ praia',
          options: ['na', 'no', 'da', 'em'],
          why: '«Praia» è femminile: em più a.',
          say: 'Estamos na praia.',
        },
        {
          type: 'mistake',
          prompt: '«La casa della signora Ana.» Trova l’errore',
          sentence: 'A casa do dona Ana',
          wrong: 'do',
          fix: 'da',
          why: '«Dona» è femminile: de più a fa «da».',
          say: 'A casa da dona Ana.',
        },
      ],
    },
    {
      id: 'pt-ir-a-para',
      lesson: {
        title: 'Vai e torni, o vai e resti?',
        body: 'In Portogallo «ir a» è un viaggio breve, «ir para» uno in cui ti fermi. «Vou a Lisboa» suggerisce che torni presto, «vou para Lisboa» che ci resti o ci abiti.',
        say: 'Vou a Lisboa. Vou para casa.',
      },
      hint: 'A casa di solito ci resti, quindi «vou para casa».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Un amico dice «Vou para o Brasil». Cosa ti fa capire?',
          options: ['Che ci resterà a lungo', 'Che torna domani', 'Che non vuole andarci', 'Che è già lì'],
          why: '«Para» indica una destinazione in cui ti fermi.',
          say: 'Vou para o Brasil.',
        },
        {
          type: 'order',
          prompt: 'Vado a casa',
          answer: 'Vou para casa',
          extra: ['a', 'vai'],
          why: 'Per tornare a casa si usa «para», senza articolo.',
          say: 'Vou para casa.',
        },
      ],
    },
    {
      id: 'pt-ticket',
      lesson: {
        title: 'Un biglietto, andata e ritorno',
        body: 'Il biglietto dei mezzi è «bilhete». «Ida» è l’andata, «ida e volta» andata e ritorno. «Um bilhete para Sintra, ida e volta, por favor.»',
        say: 'Um bilhete para Sintra, ida e volta, por favor.',
      },
      hint: '«Volta» è il ritorno, come «voltarsi indietro».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Ti chiedono «Só ida?». Cosa vogliono sapere?',
          options: ['Se vuoi solo l’andata', 'Se sei da solo', 'Se parti adesso', 'Se hai già il biglietto'],
          why: '«Só» è solo, «ida» è l’andata.',
          say: 'Só ida?',
        },
        {
          type: 'order',
          prompt: 'Un biglietto per Sintra, andata e ritorno',
          answer: 'Um bilhete para Sintra ida e volta',
          accept: ['Um bilhete ida e volta para Sintra'],
          extra: ['por', 'uma'],
          why: 'La destinazione vuole «para».',
          say: 'Um bilhete para Sintra, ida e volta.',
        },
      ],
    },
    {
      id: 'pt-near-far',
      lesson: {
        title: 'Vicino, lontano, e il bagno',
        body: '«Perto» è vicino, «longe» lontano. «É longe a pé?» è «è lontano a piedi?». Il bagno pubblico in Portogallo è «casa de banho», in Brasile «banheiro», che in Portogallo invece è il bagnino.',
        say: 'Onde é a casa de banho?',
      },
      hint: '«Longe» è come «lungi». «Banho» si legge «bagnu».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Chiedi del «banheiro» su una spiaggia portoghese. Chi ti indicano?',
          options: ['Il bagnino', 'Il bagno', 'Il barista', 'Il bagnato'],
          why: 'Per il bagno devi chiedere «a casa de banho».',
          say: 'Onde é a casa de banho?',
        },
        {
          type: 'gap',
          prompt: 'È vicino, cinque minuti a piedi',
          text: 'É ___, cinco minutos a pé',
          options: ['perto', 'longe', 'direita', 'porta'],
          why: '«Longe» è il contrario: lontano.',
          say: 'É perto, cinco minutos a pé.',
        },
      ],
    },
    verbTable(
      'ir',
      'andare',
      'presente',
      'vou vais vai vamos vão',
      'Con un infinito forma il futuro: «vou comer», mangerò.',
    ),
  ],
  words: `
a estação | la stazione | A [estação] fica no centro. | La stazione è in centro.
o comboio | il treno | O [comboio] parte às nove. | Il treno parte alle nove.
o autocarro | l’autobus | O [autocarro] está atrasado. | L’autobus è in ritardo.
o metro | la metropolitana | Vou de [metro] para o trabalho. | Vado al lavoro in metropolitana. | Anche il metro da misurare è «metro».
o elétrico | il tram | O [elétrico] está cheio de turistas. | Il tram è pieno di turisti.
o avião | l’aereo | O [avião] chega às dez. | L’aereo arriva alle dieci. | Plurale: «aviões».
o barco | la barca, il traghetto | O [barco] para Cacilhas é barato. | Il traghetto per Cacilhas costa poco.
a bicicleta | la bicicletta | Tenho uma [bicicleta] azul. | Ho una bicicletta blu.
o táxi | il taxi | Vamos chamar um [táxi]? | Chiamiamo un taxi?
o aeroporto | l’aeroporto | O [aeroporto] é perto da cidade. | L’aeroporto è vicino alla città.
a paragem | la fermata | Onde é a [paragem] do autocarro? | Dov’è la fermata dell’autobus?
o bilhete | il biglietto | Já compraste o [bilhete]? | Hai già comprato il biglietto?
a linha | la linea, il binario | O comboio sai da [linha] três. | Il treno parte dal binario tre.
a entrada | l’ingresso | A [entrada] do museu é grátis. | L’ingresso del museo è gratis.
a saída | l’uscita | A [saída] é à esquerda. | L’uscita è a sinistra.
a praça | la piazza | A feira é na [praça]. | Il mercatino è in piazza.
a avenida | il viale | A loja fica nesta [avenida]. | Il negozio è in questo viale.
a ponte | il ponte | A [ponte] é muito alta. | Il ponte è molto alto. | Femminile, al contrario dell’italiano.
a esquina | l’angolo della strada | A farmácia é na [esquina]. | La farmacia è all’angolo.
o centro | il centro | O hotel fica no [centro]. | L’hotel è in centro.
o bairro | il quartiere | Alfama é um [bairro] antigo. | Alfama è un quartiere antico.
o mapa | la mappa | Tem um [mapa] da cidade? | Ha una mappa della città? | Maschile, anche se finisce in a.
o museu | il museo | O [museu] abre às dez. | Il museo apre alle dieci.
a igreja | la chiesa | Esta [igreja] é muito antiga. | Questa chiesa è molto antica.
o castelo | il castello | O [castelo] tem uma vista bonita. | Il castello ha una bella vista.
o mercado | il mercato | O [mercado] fecha à uma. | Il mercato chiude all’una.
o jardim | il giardino | As crianças brincam no [jardim]. | I bambini giocano in giardino. | Plurale: «jardins».
perto | vicino | A praia é [perto] do hotel. | La spiaggia è vicina all’hotel.
longe | lontano | A escola é [longe] de casa. | La scuola è lontana da casa.
à direita | a destra | O banco fica [à direita]. | La banca è a destra.
à esquerda | a sinistra | Depois vire [à esquerda]. | Poi giri a sinistra.
em frente | dritto, di fronte | Vá sempre [em frente]. | Vada sempre dritto.
ao lado | accanto | Há um café mesmo [ao lado]. | C’è un bar proprio accanto.
atrás | dietro | O jardim fica [atrás] da igreja. | Il giardino è dietro la chiesa.
entre | tra | A loja é [entre] o banco e o café. | Il negozio è tra la banca e il bar.
até | fino a | Este autocarro vai [até] à praia. | Questo autobus va fino alla spiaggia.
chegar | arrivare | O comboio vai [chegar] tarde. | Il treno arriverà tardi.
partir | partire | O avião vai [partir] agora. = O avião vai agora partir. | L’aereo sta per partire.
apanhar | prendere (un mezzo) | Vou [apanhar] o autocarro. | Vado a prendere l’autobus.
virar | girare, svoltare | Tem de [virar] na próxima rua. | Deve girare alla prossima via.
seguir | proseguire, seguire | Pode [seguir] por esta rua. | Può proseguire per questa via.
parar | fermarsi | O autocarro vai [parar] aqui. | L’autobus si fermerà qui.
atravessar | attraversare | Temos de [atravessar] a ponte. | Dobbiamo attraversare il ponte.
andar | camminare | Gosto de [andar] a pé. | Mi piace camminare. | Con un mezzo: «andar de bicicleta», andare in bici.
próximo | prossimo | Desço na [próxima] paragem. | Scendo alla prossima fermata.
cheio | pieno | O metro está [cheio]. | La metropolitana è piena.
perdido | perso | Desculpe, estou [perdido]. | Scusi, mi sono perso.
a estrada | la strada (fuori città) | A [estrada] para Sintra é bonita. | La strada per Sintra è bella.
a direção | la direzione | Esta é a [direção] certa? | È questa la direzione giusta?
cá | qui da noi | Estou [cá] desde maio. | Sono qui da maggio.
`,
  readings: [
    reading(
      'pt-read-getting-around',
      'Chiedere la strada',
      '— Desculpe, onde fica o museu?\n— Siga em frente até à praça. Depois vire à esquerda. O museu é ao lado da igreja.\n— É longe?\n— Não, são dez minutos a pé. Mas também pode apanhar o elétrico.',
      'Dritto fino alla piazza, poi una svolta. Cerca «esquerda» o «direita».',
      [
        {
          prompt: 'Arrivato in piazza, da che parte giri?',
          options: ['A sinistra', 'A destra', 'Vai dritto', 'Torni indietro'],
          why: '«Depois vire à esquerda.»',
        },
        {
          prompt: 'Che alternativa c’è all’andare a piedi?',
          options: ['Il tram', 'L’autobus', 'Il taxi', 'La metropolitana'],
          why: '«Também pode apanhar o elétrico»: può anche prendere il tram.',
        },
      ],
    ),
  ],
});
