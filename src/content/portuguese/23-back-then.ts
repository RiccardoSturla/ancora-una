import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const backThen = buildUnit({
  id: 'pt-back-then',
  title: 'Com’era una volta',
  goal: 'Descrivere il passato: l’infanzia, le abitudini, le situazioni',
  lessons: [
    lesson(
      'pt-imperfect',
      {
        title: 'L’imperfetto è facile',
        body: 'I verbi in -ar fanno -ava, «falava», parlavo. Quelli in -er e -ir fanno -ia, «comia», «partia». Le forme di io e lui sono uguali. Solo quattro verbi sono irregolari: ser, ter, vir e pôr.',
        say: 'Eu falava. Eu comia. Eu era.',
        hint: 'Parlava, «falava». Mangiava, «comia»: la v resta solo in -ar.',
      },
      [
        gap(
          'Da piccolo abitavo a Roma',
          'Em pequeno ___ em Roma',
          ['morava', 'morei', 'moro', 'moria'],
          'Situazione che durava: imperfetto in -ava.',
        ),
        gap(
          'Mangiavamo sempre insieme',
          '___ sempre juntos',
          ['Comíamos', 'Comemos', 'Comávamos', 'Comiam'],
          '«Comer» è in -er: «comíamos», con l’accento.',
        ),
      ],
    ),
    lesson(
      'pt-imperfect-or-past',
      {
        title: '«Era» o «foi»?',
        body: 'L’imperfetto dipinge lo sfondo, il passato fa succedere le cose: «dormia quando telefonaste», dormivo quando hai telefonato. Se l’azione è chiusa o contata, usa il passato: «morei lá dois anos».',
        say: 'Dormia quando telefonaste.',
        hint: 'Sfondo e abitudini: imperfetto. Fatti e durate chiuse: passato.',
      },
      [
        gap(
          'Leggevo quando sei arrivato',
          '___ quando chegaste',
          ['Lia', 'Li', 'Leio', 'Leu'],
          'Lo sfondo è all’imperfetto: «lia».',
        ),
        gap(
          'Ho abitato lì due anni',
          '___ lá dois anos',
          ['Morei', 'Morava', 'Moro', 'Morar'],
          'Durata chiusa: passato.',
        ),
        order(
          'Quando ero piccolo avevo un cane',
          'Quando era pequeno tinha um cão',
          ['fui', 'tive'],
          'Due situazioni che duravano: due imperfetti.',
          ['Tinha um cão quando era pequeno'],
        ),
      ],
    ),
    lesson(
      'pt-polite-imperfect',
      {
        title: 'L’imperfetto gentile',
        body: 'L’imperfetto sostituisce il condizionale nel parlato: «gostava de ir», mi piacerebbe andare; «podia ajudar-me?», potrebbe aiutarmi?; «eu ia, mas não posso», ci andrei, ma non posso.',
        say: 'Gostava de ir. Podia ajudar-me?',
        hint: 'È lo stesso trucco di «queria».',
      },
      [
        gap(
          'Mi piacerebbe vivere a Lisbona',
          '___ de viver em Lisboa',
          ['Gostava', 'Gostei', 'Gosto', 'Gostar'],
          'Un desiderio: imperfetto al posto del condizionale.',
        ),
        choice(
          '«Podia fechar a janela?» Che cos’è?',
          ['Una richiesta gentile', 'Un ricordo', 'Un ordine brusco', 'Una promessa'],
          '«Podia» qui vale «potrebbe».',
          'Podia fechar a janela?',
        ),
        mistake(
          '«Domani mi piacerebbe andare in spiaggia.» Trova l’errore',
          'Gosto de ir à praia amanhã',
          'Gosto',
          'Gostava',
          'Per un desiderio serve «gostava». «Gosto» è un gusto generale.',
        ),
      ],
    ),
    verbTable('ser', 'essere', 'imperfetto', 'era eras era éramos eram', 'Quasi come in italiano.'),
    verbTable(
      'ter',
      'avere',
      'imperfetto',
      'tinha tinhas tinha tínhamos tinham',
      'Così anche «vir»: «vinha», venivo.',
    ),
    verbTable(
      'falar',
      'parlare',
      'imperfetto',
      'falava falavas falava falávamos falavam',
      'Tutti i verbi in -ar fanno così, anche «estar»: «estava».',
    ),
    verbTable(
      'fazer',
      'fare',
      'imperfetto',
      'fazia fazias fazia fazíamos faziam',
      'Regolare: come tutti i verbi in -er e -ir.',
    ),
  ],
  words: `
a infância | l’infanzia | Tive uma [infância] feliz. | Ho avuto un’infanzia felice.
a memória | il ricordo, la memoria | É a minha primeira [memória]. | È il mio primo ricordo.
o passado | il passato | Não penso no [passado]. | Non penso al passato.
a aldeia | il villaggio, il paesino | A minha avó nasceu numa [aldeia]. | Mia nonna è nata in un paesino.
a vila | la cittadina | A [vila] tinha uma escola. | La cittadina aveva una scuola. | Falso amico: una villa è «moradia».
o brinquedo | il giocattolo | Este era o meu [brinquedo] preferido. | Questo era il mio giocattolo preferito.
a boneca | la bambola | A [boneca] era da minha mãe. | La bambola era di mia madre.
o menino | il bambino, il ragazzino | O [menino] corria na rua. | Il bambino correva per strada.
os miúdos | i bambini, i ragazzini | Os [miúdos] brincavam na praça. | I bambini giocavano in piazza.
o adulto | l’adulto | Um [adulto] paga dez euros. | Un adulto paga dieci euro.
o velhote | il vecchietto | O [velhote] contava histórias. | Il vecchietto raccontava storie.
a guerra | la guerra | O meu avô falava da [guerra]. | Mio nonno parlava della guerra.
a paz | la pace | Naquele tempo havia [paz]. | A quel tempo c’era pace.
a revolução | la rivoluzione | A [revolução] foi em 1974. | La rivoluzione è stata nel 1974.
o rei | il re | O [rei] vivia neste castelo. | Il re viveva in questo castello.
a rainha | la regina | A [rainha] gostava de flores. | Alla regina piacevano i fiori.
o século | il secolo | A igreja é do [século] doze. | La chiesa è del dodicesimo secolo.
a época | l’epoca, il periodo | Nessa [época] não havia telemóveis. | In quel periodo non c’erano i cellulari.
o costume | l’usanza | É um [costume] antigo. | È un’usanza antica.
a tradição | la tradizione | Esta [tradição] vem do norte. | Questa tradizione viene dal nord.
a fábrica | la fabbrica | O meu pai trabalhava na [fábrica]. | Mio padre lavorava in fabbrica.
a quinta | la fattoria | Passava o verão numa [quinta]. | Passavo l’estate in una fattoria. | È anche il giovedì, «quinta-feira».
o carteiro | il postino | O [carteiro] vinha de bicicleta. | Il postino veniva in bicicletta.
o conto | il racconto, la fiaba | A avó lia-me um [conto]. | La nonna mi leggeva una fiaba. | Falso amico: il conto è «a conta».
o cheiro | l’odore, il profumo | Lembro-me do [cheiro] do pão. | Ricordo il profumo del pane.
o sabor | il sapore | O [sabor] era diferente. | Il sapore era diverso.
feliz | felice | Eu era muito [feliz]. | Ero molto felice.
pobre | povero | A família dele era [pobre]. | La sua famiglia era povera.
rico | ricco | O homem mais [rico] vivia aqui. | L’uomo più ricco viveva qui.
antigo | antico, di una volta | O meu carro [antigo] era azul. | La mia vecchia macchina era blu.
moderno | moderno | O prédio é muito [moderno]. | Il palazzo è molto moderno.
comum | comune | Era um nome [comum]. | Era un nome comune.
crescer | crescere | As crianças vão [crescer] depressa. | I bambini cresceranno in fretta.
morrer | morire | A planta vai [morrer] sem água. | La pianta morirà senz’acqua.
casar-se | sposarsi | Eles vão [casar-se] em maio. | Si sposeranno a maggio.
existir | esistere | Este café já não vai [existir]. | Questo bar non esisterà più.
desaparecer | sparire | As lojas antigas estão a [desaparecer]. | I vecchi negozi stanno sparendo.
mudar-se | trasferirsi | Vamos [mudar-nos] para o Porto. | Ci trasferiamo a Porto.
costumar | avere l’abitudine di | Eu não [costumava] ler. | Di solito non leggevo.
naquele tempo | a quel tempo | [Naquele tempo] não havia luz. | A quel tempo non c’era la luce.
antigamente | un tempo, una volta | [Antigamente] a vida era simples. | Un tempo la vita era semplice.
hoje em dia | al giorno d’oggi | [Hoje em dia] tudo é rápido. | Al giorno d’oggi tutto è veloce.
já não | non più | Ele [já não] vive aqui. | Lui non vive più qui.
em pequeno | da piccolo | [Em pequeno], tinha medo de cães. | Da piccolo avevo paura dei cani.
cada vez | ogni volta | [Cada vez] que chovia, ficávamos em casa. | Ogni volta che pioveva restavamo a casa.
lá | là, laggiù | Vivemos [lá] dez anos. | Abbiamo vissuto là dieci anni.
morto | morto | O rei já estava [morto]. | Il re era già morto.
`,
  readings: [
    reading(
      'pt-read-back-then',
      'L’estate dalla nonna',
      'Quando era pequena, passava o verão na aldeia da minha avó. Não havia televisão, mas nunca nos aborrecíamos. De manhã íamos ao rio e à tarde ajudávamos na quinta. À noite, a avó contava histórias. Um dia, um burro entrou na cozinha e comeu o pão todo!',
      'Abitudini all’imperfetto, «passava», «íamos». Il fatto unico al passato: «entrou», «comeu».',
      [
        {
          prompt: 'Che cosa facevano la mattina?',
          options: ['Andavano al fiume', 'Lavoravano in fattoria', 'Guardavano la TV', 'Ascoltavano storie'],
          why: '«De manhã íamos ao rio.» In fattoria aiutavano il pomeriggio.',
        },
        {
          prompt: 'Che cosa è successo un giorno?',
          options: [
            'Un asino ha mangiato il pane',
            'È arrivata la televisione',
            'La nonna si è persa',
            'Il burro è finito',
          ],
          why: '«Um burro entrou na cozinha»: «burro» è l’asino.',
        },
      ],
    ),
  ],
});
