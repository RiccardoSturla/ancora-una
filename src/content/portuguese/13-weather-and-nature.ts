import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const weatherAndNature = buildUnit({
  id: 'pt-weather-and-nature',
  title: 'Il tempo e la natura',
  goal: 'Parlare del tempo, degli animali e di cosa preferisci',
  lessons: [
    lesson(
      'pt-weather',
      {
        title: 'Fa caldo: «está calor»',
        body: 'Il tempo di oggi si dice con «estar»: «está calor», «está frio», «está sol», «está a chover». Tu invece «tens calor» o «estás com calor». Le previsioni si leggono con «vai»: «amanhã vai chover».',
        say: 'Está calor. Está a chover. Amanhã vai chover.',
        hint: 'Dove in italiano dici «fa», in portoghese dici «está».',
      },
      [
        gap(
          'Oggi fa freddo',
          'Hoje ___ frio',
          ['está', 'faz', 'é', 'tem'],
          'In Portogallo il tempo «sta»: «está frio». «Faz frio» si capisce, ma si usa meno.',
        ),
        choice(
          'Come dici che hai caldo?',
          ['Tenho calor', 'Sou quente', 'Está calor', 'Faço calor'],
          '«Ter calor» è della persona, «estar calor» è del tempo.',
          'Tenho calor.',
        ),
        order(
          'Domani pioverà tutto il giorno',
          'Amanhã vai chover todo o dia',
          ['tudo', 'chove'],
          '«Todo o dia» è tutto il giorno. «Tudo» da solo vuol dire ogni cosa.',
          ['Amanhã vai chover o dia todo'],
        ),
      ],
    ),
    lesson(
      'pt-todo-tudo',
      {
        title: '«Todo» o «tudo»?',
        body: '«Todo, toda, todos, todas» accompagnano un nome: «toda a família», «todos os dias». «Tudo» sta da solo e non cambia: «sei tudo», so tutto.',
        say: 'Todos os dias. Toda a família. Sei tudo.',
        hint: 'C’è un nome dopo? «Todo». Non c’è? «Tudo».',
      },
      [
        gap(
          'Tutta la famiglia è qui',
          '___ a família está aqui',
          ['Toda', 'Tudo', 'Todas', 'Todo'],
          '«Família» è femminile singolare.',
        ),
        gap('Ho visto tutto', 'Vi ___', ['tudo', 'todo', 'todos', 'toda'], 'Senza nome si usa «tudo».'),
      ],
    ),
    lesson(
      'pt-prefer',
      {
        title: 'Preferisco il mare «à» montagna',
        body: '«Preferir» vuole «a»: «prefiro o verão ao inverno», preferisco l’estate all’inverno. «A» si fonde con l’articolo: «ao», «à». Nel parlato senti anche «prefiro mais», ma è un errore.',
        say: 'Prefiro o verão ao inverno.',
        hint: 'Funziona come in italiano: preferire una cosa a un’altra.',
      },
      [
        gap(
          'Preferisco il mare alla montagna',
          'Prefiro o mar ___ montanha',
          ['à', 'a', 'do que', 'da'],
          '«A» più «a» fa «à».',
        ),
        mistake(
          '«Preferisco il tè al caffè.» Trova l’errore',
          'Prefiro o chá do café',
          'do',
          'ao',
          '«Preferir» vuole «a», quindi «ao café».',
        ),
      ],
    ),
    verbTable('ver', 'vedere', 'presente', 'vejo vês vê vemos veem', '«Veem» ha due e e nessun accento.'),
    verbTable(
      'preferir',
      'preferire',
      'presente',
      'prefiro preferes prefere preferimos preferem',
      'La e diventa i solo con «eu», come in «sentir»: «sinto».',
    ),
  ],
  words: `
o tempo | il tempo | O [tempo] está ótimo. | Il tempo è ottimo.
o calor | il caldo | Não gosto deste [calor]. | Non mi piace questo caldo.
o frio | il freddo | Este [frio] é normal. | Questo freddo è normale.
o vento | il vento | Hoje há muito [vento]. | Oggi c’è molto vento.
a nuvem | la nuvola | Não há uma [nuvem] no céu. | Non c’è una nuvola in cielo. | Plurale: «nuvens».
o céu | il cielo | O [céu] está limpo. | Il cielo è sereno.
a neve | la neve | Há [neve] na serra. | C’è neve in montagna.
o nevoeiro | la nebbia | De manhã havia [nevoeiro]. | Di mattina c’era nebbia.
a trovoada | il temporale | O cão tem medo da [trovoada]. | Il cane ha paura del temporale.
o grau | il grado | Está só um [grau] lá fora. | Fuori c’è solo un grado.
a primavera | la primavera | A [primavera] é a minha estação preferida. | La primavera è la mia stagione preferita.
o verão | l’estate | O [verão] aqui é muito quente. = O verão é muito quente aqui. | L’estate qui è molto calda.
o outono | l’autunno | No [outono] as folhas caem. | In autunno le foglie cadono.
o inverno | l’inverno | O [inverno] em Itália é frio. | L’inverno in Italia è freddo.
chover | piovere | Hoje não vai [chover]. | Oggi non pioverà.
nevar | nevicare | Em Lisboa não costuma [nevar]. | A Lisbona di solito non nevica.
molhado | bagnato | O chão está [molhado]. | Il pavimento è bagnato.
seco | asciutto, secco | O verão foi muito [seco]. | L’estate è stata molto secca.
a natureza | la natura | Gosto de estar na [natureza]. | Mi piace stare nella natura.
o campo | la campagna, il campo | Os meus tios vivem no [campo]. | I miei zii vivono in campagna.
a montanha | la montagna | A [montanha] tem neve. | La montagna ha la neve.
a floresta | la foresta, il bosco | Há lobos nesta [floresta]. | Ci sono lupi in questa foresta.
a árvore | l’albero | Esta [árvore] tem cem anos. | Questo albero ha cento anni. | Femminile, al contrario dell’italiano.
a flor | il fiore | Que [flor] tão bonita! | Che bel fiore! | Femminile.
a erva | l’erba | A [erva] está muito alta. | L’erba è molto alta.
a ilha | l’isola | A Madeira é uma [ilha]. | Madeira è un’isola.
o lago | il lago | O [lago] fica atrás da casa. | Il lago è dietro la casa.
a areia | la sabbia | A [areia] está quente. | La sabbia è calda.
a onda | l’onda | A [onda] era enorme. | L’onda era enorme.
a pedra | la pietra | Sentei-me numa [pedra]. | Mi sono seduto su una pietra.
a terra | la terra | A [terra] está seca. | La terra è secca.
a estrela | la stella | Vi uma [estrela] no céu. | Ho visto una stella in cielo.
o animal | l’animale | Tens algum [animal] em casa? | Hai qualche animale in casa? | Plurale: «animais».
o pássaro | l’uccello | O [pássaro] canta de manhã. | L’uccello canta la mattina.
o cavalo | il cavallo | O [cavalo] corre no campo. | Il cavallo corre nel campo.
a ovelha | la pecora | A [ovelha] come erva. | La pecora mangia l’erba.
a galinha | la gallina | A [galinha] pôs um ovo. | La gallina ha fatto un uovo.
o coelho | il coniglio | O [coelho] é branco. | Il coniglio è bianco.
o rato | il topo | O gato apanhou um [rato]. | Il gatto ha preso un topo.
a mosca | la mosca | Há uma [mosca] na sopa. | C’è una mosca nella zuppa.
a abelha | l’ape | A [abelha] está na flor. | L’ape è sul fiore.
a formiga | la formica | A [formiga] é pequena mas forte. | La formica è piccola ma forte.
selvagem | selvaggio, selvatico | É um animal [selvagem]. | È un animale selvatico.
perigoso | pericoloso | O mar hoje está [perigoso]. = O mar está perigoso hoje. | Il mare oggi è pericoloso.
calmo | calmo, tranquillo | O campo é muito [calmo]. | La campagna è molto tranquilla.
preferido | preferito | Este é o meu lago [preferido]. | Questo è il mio lago preferito.
preferir | preferire | Vais [preferir] a praia. | Preferirai la spiaggia.
`,
  readings: [
    reading(
      'pt-read-weather',
      'Le previsioni',
      'Bom dia! Hoje vai estar sol em todo o país. Em Lisboa, trinta graus. No Porto, há nevoeiro de manhã e muito vento à tarde. Amanhã o tempo vai mudar: vai chover no norte e pode haver trovoada na serra.',
      '«Vai estar» è sarà. «Pode haver» è può esserci.',
      [
        {
          prompt: 'Com’è il tempo a Porto la mattina?',
          options: ['C’è nebbia', 'C’è molto vento', 'Piove', 'Ci sono trenta gradi'],
          why: '«No Porto, há nevoeiro de manhã.» Il vento arriva nel pomeriggio.',
        },
        {
          prompt: 'Dove pioverà domani?',
          options: ['Al nord', 'A Lisbona', 'In tutto il paese', 'Da nessuna parte'],
          why: '«Vai chover no norte.»',
        },
      ],
    ),
  ],
});
