import { buildUnit, choice, gap, lesson, order, reading } from './build';

export const society = buildUnit({
  id: 'pt-society',
  title: 'Paese e ambiente',
  goal: 'Capire una notizia semplice e parlare di attualità',
  lessons: [
    lesson(
      'pt-passive',
      {
        title: 'È stato costruito: «foi construído»',
        body: 'Il passivo usa «ser» più il participio, che concorda: «a ponte foi construída em 1966». Chi compie l’azione è introdotto da «por»: «escrito por Saramago», «pelo governo».',
        say: 'A ponte foi construída em 1966.',
        hint: '«Foi» racconta il fatto, «está» descrive il risultato.',
      },
      [
        gap(
          'La legge è stata approvata ieri',
          'A lei foi ___ ontem',
          ['aprovada', 'aprovado', 'aprovar', 'aprovou'],
          'Il participio concorda con «lei», femminile.',
        ),
        gap(
          'Il libro è stato scritto da Saramago',
          'O livro foi escrito ___ Saramago',
          ['por', 'de', 'para', 'com'],
          'Chi compie l’azione: «por».',
        ),
        order(
          'Il castello è stato costruito dal re',
          'O castelo foi construído pelo rei',
          ['está', 'do'],
          '«Por» più «o» fa «pelo».',
        ),
      ],
    ),
    lesson(
      'pt-if-present',
      {
        title: 'Se piove, resto: ipotesi vere',
        body: 'Per un’abitudine: «se chove, fico em casa». Per il futuro il portoghese usa un tempo speciale, il congiuntivo futuro: «se chover, fico em casa». Nei verbi regolari è uguale all’infinito.',
        say: 'Se chover, fico em casa.',
        hint: 'Dopo «se» che guarda al futuro, spesso basta l’infinito: «se chover».',
      },
      [
        gap(
          'Se domani piove, resto a casa',
          'Se ___ amanhã, fico em casa',
          ['chover', 'chove', 'chovia', 'choveu'],
          'Futuro dopo «se»: «chover».',
        ),
        choice(
          '«Se precisares de ajuda, liga.» Che cosa ti dice?',
          [
            'Se ti serve aiuto, chiama',
            'Se aiuti, chiama',
            'Avevi bisogno di aiuto',
            'Ti chiamo per aiutarti',
          ],
          '«Precisares» è «tu» più l’infinito, con -es.',
          'Se precisares de ajuda, liga.',
        ),
      ],
    ),
    lesson(
      'pt-more-and-more',
      {
        title: 'Sempre di più: «cada vez mais»',
        body: '«Cada vez mais» è sempre più: «cada vez mais caro». «Continuar a» e «deixar de» dicono se una cosa va avanti o si ferma: «continua a chover», «deixou de fumar».',
        say: 'Está cada vez mais caro. Continua a chover.',
        hint: 'Alla lettera «ogni volta di più».',
      },
      [
        gap(
          'Le case sono sempre più care',
          'As casas estão ___ mais caras',
          ['cada vez', 'sempre', 'toda a vez', 'todas'],
          '«Sempre mais» è un calco dall’italiano.',
        ),
        gap(
          'Continua a piovere',
          'Continua ___ chover',
          ['a', 'de', 'para', 'com'],
          '«Continuar a» più infinito.',
        ),
      ],
    ),
    lesson(
      'pt-haver-tenses',
      {
        title: 'C’era, c’è stato, ci sarà',
        body: '«Haver» resta sempre al singolare, in ogni tempo: «há», c’è; «havia», c’era; «houve», c’è stato; «vai haver», ci sarà. «Houve dois acidentes», ci sono stati due incidenti.',
        say: 'Há greve. Havia greve. Houve greve. Vai haver greve.',
        hint: 'Mai al plurale: «houve», anche se le cose sono cento.',
      },
      [
        gap(
          'Ieri ci sono stati due incidenti',
          'Ontem ___ dois acidentes',
          ['houve', 'houveram', 'foram', 'há'],
          'Sempre singolare: «houve».',
        ),
        gap(
          'Domani ci sarà sciopero',
          'Amanhã vai ___ greve',
          ['haver', 'há', 'ser', 'estar'],
          '«Vai» più l’infinito «haver».',
        ),
      ],
    ),
  ],
  words: `
o mundo | il mondo | O [mundo] está a mudar. | Il mondo sta cambiando.
a Europa | l’Europa | Portugal fica na [Europa]. | Il Portogallo è in Europa.
o governo | il governo | O [governo] mudou a lei. | Il governo ha cambiato la legge.
o presidente | il presidente | O [presidente] falou na televisão. | Il presidente ha parlato in televisione.
as eleições | le elezioni | As [eleições] são no domingo. | Le elezioni sono domenica.
o partido político | il partito politico | É um [partido político] novo. | È un nuovo partito politico.
a política | la politica | Não gosto de falar de [política]. | Non mi piace parlare di politica.
a sociedade | la società | A nossa [sociedade] é diferente. | La nostra società è diversa.
a população | la popolazione | A [população] é cada vez mais velha. | La popolazione è sempre più vecchia.
o habitante | l’abitante | Cada [habitante] recebeu uma carta. | Ogni abitante ha ricevuto una lettera.
o imigrante | l’immigrato | O meu vizinho é [imigrante]. | Il mio vicino è un immigrato.
o emigrante | l’emigrante | O meu avô foi [emigrante]. | Mio nonno è stato emigrante.
o trabalhador | il lavoratore | O [trabalhador] tem direito a férias. | Il lavoratore ha diritto alle ferie.
a greve | lo sciopero | Hoje há [greve] de comboios. | Oggi c’è sciopero dei treni.
a crise | la crisi | A [crise] começou em 2008. | La crisi è cominciata nel 2008.
a pobreza | la povertà | Há menos [pobreza] hoje. = Hoje há menos pobreza. | Oggi c’è meno povertà.
a liberdade | la libertà | O 25 de Abril trouxe a [liberdade]. | Il 25 aprile ha portato la libertà.
a segurança | la sicurezza | A [segurança] é importante. | La sicurezza è importante.
o ambiente natural | l’ambiente naturale | Temos de proteger o [ambiente natural]. | Dobbiamo proteggere l’ambiente naturale.
a poluição | l’inquinamento | Há muita [poluição] na cidade. | C’è molto inquinamento in città.
o clima | il clima | O [clima] está a aquecer. | Il clima si sta scaldando.
o incêndio | l’incendio | O [incêndio] durou três dias. | L’incendio è durato tre giorni.
a seca | la siccità | A [seca] é um problema no sul. | La siccità è un problema al sud.
a cheia | l’alluvione | A [cheia] destruiu a ponte. | L’alluvione ha distrutto il ponte.
o terramoto | il terremoto | O [terramoto] foi em 1755. | Il terremoto è stato nel 1755. | Distrusse gran parte di Lisbona.
o plástico | la plastica | Uso menos [plástico]. | Uso meno plastica.
a reciclagem | il riciclo | A [reciclagem] é fácil. | Riciclare è facile.
o ecoponto | i bidoni per il riciclo | O [ecoponto] fica na esquina. | I bidoni del riciclo sono all’angolo.
a energia | l’energia | A [energia] do vento é limpa. | L’energia del vento è pulita.
o petróleo | il petrolio | O preço do [petróleo] subiu. | Il prezzo del petrolio è salito.
o norte | il nord | No [norte] chove mais. | Al nord piove di più.
o sul | il sud | O Algarve fica no [sul]. | L’Algarve è al sud.
a costa | la costa | A [costa] portuguesa é longa. | La costa portoghese è lunga.
a região | la regione | Esta [região] produz vinho. | Questa regione produce vino.
a capital | la capitale | Lisboa é a [capital] de Portugal. | Lisbona è la capitale del Portogallo.
reciclar | riciclare | Devemos [reciclar] o vidro. | Dobbiamo riciclare il vetro.
proteger | proteggere | Queremos [proteger] a floresta. | Vogliamo proteggere il bosco.
poluir | inquinare | É proibido [poluir] o rio. | È vietato inquinare il fiume.
destruir | distruggere | O fogo pode [destruir] tudo. | Il fuoco può distruggere tutto.
votar | votare | Já podes [votar]? | Puoi già votare?
aumentar | aumentare | Os preços vão [aumentar]. | I prezzi aumenteranno.
diminuir | diminuire | A poluição vai [diminuir]. | L’inquinamento diminuirà.
público | pubblico | O transporte [público] é barato. | Il trasporto pubblico è economico.
privado | privato | É um hospital [privado]. | È un ospedale privato.
mundial | mondiale | Foi uma crise [mundial]. | È stata una crisi mondiale.
segundo o jornal | secondo il giornale | [Segundo o jornal], vai haver greve. | Secondo il giornale ci sarà sciopero.
a justiça | la giustizia | A [justiça] é lenta. | La giustizia è lenta.
o soldado | il soldato | O [soldado] voltou para casa. | Il soldato è tornato a casa.
a arma | l’arma | A polícia encontrou a [arma]. | La polizia ha trovato l’arma.
`,
  readings: [
    reading(
      'pt-read-society',
      'Una notizia',
      'Um incêndio destruiu ontem parte da floresta perto de Leiria. Segundo os bombeiros, ninguém ficou ferido, mas vinte pessoas tiveram de sair de casa. O vento forte tornou o trabalho mais difícil. O incêndio foi controlado hoje de manhã. A causa ainda não é conhecida.',
      '«Tornou mais difícil»: ha reso più difficile. «Foi controlado»: è stato domato.',
      [
        {
          prompt: 'Ci sono stati feriti?',
          options: ['No, nessuno', 'Sì, venti', 'Sì, un pompiere', 'Non si sa'],
          why: '«Ninguém ficou ferido.» Venti persone hanno lasciato la casa.',
        },
        {
          prompt: 'Che cosa non si sa ancora?',
          options: ['La causa', 'Il luogo', 'Quando è stato domato', 'Se c’era vento'],
          why: '«A causa ainda não é conhecida.»',
        },
      ],
    ),
  ],
});
