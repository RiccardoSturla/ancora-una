import type { Unit } from '../types';

export const gettingAround: Unit = {
  id: 'pt-getting-around',
  title: 'In giro',
  goal: 'Chiedere la strada e prendere i mezzi giusti',
  concepts: [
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
  ],
};
