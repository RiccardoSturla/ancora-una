import { buildUnit, reading } from './build';

export const sounds = buildUnit({
  id: 'pt-sounds',
  title: 'Come si legge',
  goal: 'Leggere ad alta voce una parola mai vista',
  lessons: [
    {
      id: 'pt-nasal-ao',
      lesson: {
        title: 'Una vocale nasale cambia tutto',
        body: '«Pão» è il pane, e si pronuncia mandando l’aria anche nel naso. Senza la tilde, «pau» è un bastone. La ~ sopra la vocale segna proprio quel suono.',
        say: 'Pão. Não. Estação.',
      },
      hint: 'Prova a dire «pau» tappandoti il naso: il suono di «pão» è quello che vibra lì.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Cosa indica la ~ in «pão»?',
          options: ['Un suono nasale', 'L’accento', 'Una vocale lunga', 'Una lettera muta'],
          why: 'La tilde manda la vocale nel naso, come in «não» e «mãe».',
          say: 'Pão.',
        },
        {
          type: 'gap',
          prompt: 'Vorrei del pane',
          text: 'Queria ___',
          options: ['pão', 'pau', 'pai', 'pé'],
          why: '«Pau» è un bastone, «pai» è papà, «pé» è il piede.',
          say: 'Queria pão.',
        },
      ],
    },
    {
      id: 'pt-nh-lh',
      lesson: {
        title: 'Sai già dire «vinho» e «filho»',
        body: '«Nh» è il nostro gn, «lh» il nostro gl. Così «vinho» si legge «vignu» e «filho» si legge «figliu». Cambia solo il modo di scriverli.',
        say: 'Vinho. Filho. Senhora.',
      },
      hint: 'La h ammorbidisce la lettera prima: n diventa gn, l diventa gl.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Come si legge «banho» (bagno)?',
          options: ['bagnu', 'banu', 'banco', 'bagliu'],
          why: '«Nh» suona come il gn di «bagno».',
          say: 'Banho.',
        },
        {
          type: 'choice',
          prompt: 'Quale parola contiene il suono «gl» di «figlio»?',
          options: ['trabalho', 'senhor', 'chave', 'gelo'],
          why: '«Trabalho», lavoro, ha «lh». «Senhor» ha «nh», cioè gn.',
          say: 'Trabalho.',
        },
      ],
    },
    {
      id: 'pt-final-s',
      lesson: {
        title: 'La s finale fa «sc»',
        body: 'In Portogallo la s in fondo alla parola suona come sc di «scena»: «dois» diventa «doisc». Succede anche prima di c, p e t: «está» si legge «sctà». A Rio de Janeiro si sente lo stesso, a San Paolo no.',
        say: 'Dois. Três. Boas festas.',
      },
      hint: 'È il suono che fa pensare a una lingua slava, quando la senti da lontano.',
      exercises: [
        {
          type: 'choice',
          prompt: 'A Lisbona «três» (tre) si legge più o meno…',
          options: ['tresc', 'tres', 'trez', 'tre'],
          why: 'La s finale suona come sc di «scena».',
          say: 'Três.',
        },
        {
          type: 'choice',
          prompt: 'In quale parola la s suona come in italiano?',
          options: ['sopa', 'dois', 'está', 'mais'],
          why: 'A inizio parola la s è normale. In «está» viene prima di consonante, quindi fa «sc».',
          say: 'Sopa.',
        },
      ],
    },
    {
      id: 'pt-ch-x',
      lesson: {
        title: '«Ch» non è mai una c dura',
        body: '«Chave», chiave, si legge «sciave». «Ch» suona sempre sc. Anche la x spesso fa lo stesso suono: «caixa», cassa, è «caiscia».',
        say: 'Chave. Caixa. Peixe.',
      },
      hint: 'Tante parole italiane con «chi» in portoghese hanno «ch»: chiave e chave, chiamare e chamar.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Come si legge «chuva» (pioggia)?',
          options: ['sciuva', 'ciuva', 'kuva', 'giuva'],
          why: '«Ch» è sempre sc di «scena».',
          say: 'Chuva.',
        },
        {
          type: 'choice',
          prompt: 'Al mercato leggi «peixe fresco». Come lo pronunci?',
          options: ['peisce frescu', 'pecse fresco', 'peize fresco', 'peche fresco'],
          why: 'In «peixe», pesce, la x suona sc. La o finale suona u.',
          say: 'Peixe fresco.',
        },
      ],
    },
    {
      id: 'pt-j-g',
      lesson: {
        title: 'La j di «hoje» è francese',
        body: 'La j, e la g davanti a e o i, suonano come la j di «bonjour». «Hoje», oggi, è «oje», con la h muta. Il suono della nostra g di «gelato» in portoghese europeo non c’è.',
        say: 'Hoje. Janela. Gente.',
      },
      hint: 'Prendi il suono sc e fai vibrare la gola: ottieni la j.',
      exercises: [
        {
          type: 'choice',
          prompt: 'La g di «gente» suona come…',
          options: ['la j di «bonjour»', 'la g di «gelato»', 'la g di «gatto»', 'la h inglese'],
          why: 'Davanti a e o i la g fa lo stesso suono della j.',
          say: 'Gente.',
        },
        {
          type: 'choice',
          prompt: 'Quale lettera non si pronuncia in «hoje»?',
          options: ['La h', 'La j', 'La o', 'Nessuna, si leggono tutte'],
          why: 'A inizio parola la h è sempre muta, come in «hotel».',
          say: 'Hoje.',
        },
      ],
    },
    {
      id: 'pt-strong-r',
      lesson: {
        title: 'Due r molto diverse',
        body: 'Tra due vocali la r singola è come la nostra: «caro», caro. A inizio parola, o doppia, di solito si fa in gola: «rua», strada, e «carro», automobile. Alcune zone usano una r vibrante lunga.',
        say: 'Caro. Carro. Rua.',
      },
      hint: 'R doppia o iniziale: gola. R singola tra vocali: lingua.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale parola ha la r leggera, come in italiano?',
          options: ['caro', 'carro', 'rua', 'Rossio'],
          why: 'Una sola r tra due vocali. Rossio è la piazza di Lisbona, con r iniziale forte.',
          say: 'Caro.',
        },
        {
          type: 'gap',
          prompt: 'Quest’automobile è costosa',
          text: 'Este ___ é caro',
          options: ['carro', 'caro', 'cara', 'corro'],
          why: '«Carro» è l’automobile, «caro» vuol dire costoso. Li distingue solo la r.',
          say: 'Este carro é caro.',
        },
      ],
    },
    {
      id: 'pt-quiet-vowels',
      lesson: {
        title: 'Le vocali che i portoghesi mangiano',
        body: 'In Portogallo le vocali senza accento si accorciano molto e la e quasi sparisce: «telefone» suona «tlfon». La o senza accento diventa u: «obrigado» è «ubrigadu». In Brasile le vocali restano più aperte.',
        say: 'Telefone. Obrigado.',
      },
      hint: 'Per questo il portoghese scritto si capisce molto prima di quello parlato.',
      exercises: [
        {
          type: 'choice',
          prompt: 'In Portogallo, come suona la o finale di «gato»?',
          options: ['Come una u', 'Come una o aperta', 'Come una a', 'Con il naso'],
          why: 'La o senza accento diventa u: «gatu».',
          say: 'Gato.',
        },
        {
          type: 'choice',
          prompt: 'Perché il portoghese europeo sembra così veloce?',
          options: [
            'Riduce le vocali senza accento',
            'Ha parole più corte',
            'Non ha le doppie',
            'Salta gli articoli',
          ],
          why: 'Le consonanti si avvicinano perché le vocali in mezzo quasi scompaiono.',
        },
      ],
    },
  ],
  words: `
a mãe | la madre, la mamma | A minha [mãe] chama-se Rosa. | Mia madre si chiama Rosa.
o pão | il pane | O [pão] está na mesa. | Il pane è sulla tavola.
a mão | la mano | Dá-me a [mão]. | Dammi la mano.
o cão | il cane | O [cão] está a dormir. | Il cane sta dormendo.
o gato | il gatto | O [gato] bebe leite. | Il gatto beve latte.
o filho | il figlio | O meu [filho] tem dez anos. | Mio figlio ha dieci anni.
a filha | la figlia | A [filha] da Ana é médica. | La figlia di Ana è medico.
o vinho | il vino | Este [vinho] é muito bom. | Questo vino è molto buono.
o olho | l’occhio | Tenho uma coisa no [olho]. | Ho qualcosa nell’occhio.
a folha | la foglia, il foglio | Preciso de uma [folha] branca. | Mi serve un foglio bianco.
o leite | il latte | O [leite] está frio. | Il latte è freddo.
o queijo | il formaggio | Gosto muito de [queijo]. | Mi piace molto il formaggio. | «Que» e «qui» si leggono «che» e «chi».
a chave | la chiave | Onde está a [chave]? | Dov’è la chiave?
a chuva | la pioggia | Não gosto da [chuva]. | Non mi piace la pioggia.
o chá | il tè | Queria um [chá] quente. | Vorrei un tè caldo.
o peixe | il pesce | O [peixe] é muito fresco. | Il pesce è molto fresco.
a caixa | la scatola, la cassa | A [caixa] está vazia. | La scatola è vuota.
o rio | il fiume | O [rio] passa pela cidade. | Il fiume passa per la città.
a rua | la via, la strada | Moro nesta [rua]. | Abito in questa via.
o carro | l’automobile | O [carro] é do meu pai. | L’automobile è di mio padre.
a hora | l’ora | Só tenho uma [hora]. | Ho solo un’ora.
a janela | la finestra | Abre a [janela], por favor. | Apri la finestra, per favore.
a porta | la porta | A [porta] está aberta. | La porta è aperta.
a casa | la casa | A minha [casa] é pequena. | La mia casa è piccola.
a mesa | il tavolo | O livro está na [mesa]. | Il libro è sul tavolo.
a cadeira | la sedia | Esta [cadeira] está livre? | Questa sedia è libera?
a cama | il letto | A [cama] é muito confortável. | Il letto è molto comodo. | «Letto» del verbo leggere è «lido».
o livro | il libro | Este [livro] é da Marta. | Questo libro è di Marta.
o jornal | il giornale | O meu pai lê o [jornal]. | Mio padre legge il giornale.
o coração | il cuore | Tens um bom [coração]. | Hai un buon cuore.
a maçã | la mela | Esta [maçã] é doce. | Questa mela è dolce.
o sol | il sole | Hoje há [sol]. | Oggi c’è il sole.
a lua | la luna | A [lua] está muito bonita. | La luna è molto bella.
o mar | il mare | O [mar] está calmo. | Il mare è calmo.
a praia | la spiaggia | A [praia] fica perto. | La spiaggia è vicina.
a água | l’acqua | Queria uma garrafa de [água]. | Vorrei una bottiglia d’acqua.
o açúcar | lo zucchero | Bebo café sem [açúcar]. | Bevo il caffè senza zucchero.
grande | grande | O quarto é muito [grande]. | La camera è molto grande.
pequeno | piccolo | O carro é [pequeno]. | L’automobile è piccola.
bonito | bello | Que jardim [bonito]! | Che bel giardino!
feio | brutto | O hotel é um pouco [feio]. | L’hotel è un po’ brutto.
novo | nuovo, giovane | Tenho um telemóvel [novo]. | Ho un cellulare nuovo.
velho | vecchio | O meu carro é muito [velho]. | La mia automobile è molto vecchia.
bom | buono | Este queijo é muito [bom]. | Questo formaggio è molto buono. | Al femminile è «boa».
mau | cattivo | Hoje está [mau] tempo. | Oggi c’è brutto tempo. | Al femminile è «má».
`,
  readings: [
    reading(
      'pt-read-sounds',
      'La casa di Ana',
      'A casa da Ana é pequena, mas muito bonita. Tem uma janela grande para o rio. A Ana tem um cão velho e um gato pequeno. O cão chama-se Pão!',
      'Cerca «janela», finestra, e il nome del cane.',
      [
        {
          prompt: 'Che cosa si vede dalla finestra?',
          options: ['Il fiume', 'Il mare', 'La strada', 'La spiaggia'],
          why: '«Uma janela grande para o rio»: una grande finestra sul fiume.',
        },
        {
          prompt: 'Com’è il cane di Ana?',
          options: ['Vecchio', 'Piccolo', 'Brutto', 'Giovane'],
          why: '«Um cão velho.» A essere piccoli sono la casa e il gatto.',
        },
      ],
    ),
  ],
});
