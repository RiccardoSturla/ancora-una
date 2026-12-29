import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const tellingStories = buildUnit({
  id: 'pt-telling-stories',
  title: 'Raccontare cosa è successo',
  goal: 'Mettere in fila i fatti: prima, poi, alla fine',
  lessons: [
    lesson(
      'pt-story-order',
      {
        title: 'Primeiro, depois, por fim',
        body: 'Per ordinare un racconto: «primeiro», prima; «depois» o «a seguir», poi; «entretanto», nel frattempo; «por fim» o «no fim», alla fine. «De repente» introduce la sorpresa.',
        say: 'Primeiro jantámos, depois fomos ao cinema.',
        hint: '«A seguir» viene da «seguir»: ciò che segue.',
      },
      [
        gap(
          'Prima abbiamo cenato, poi siamo usciti',
          'Primeiro jantámos, ___ saímos',
          ['depois', 'antes', 'entretanto', 'ontem'],
          '«Depois» introduce ciò che viene dopo.',
        ),
        choice(
          '«Entretanto, começou a chover.» Quando ha cominciato a piovere?',
          ['Nel frattempo', 'Alla fine', 'Subito prima', 'Il giorno dopo'],
          '«Entretanto» è nel frattempo. Il nostro «intanto».',
          'Entretanto, começou a chover.',
        ),
      ],
    ),
    lesson(
      'pt-connectors',
      {
        title: 'Quindi, però, anche se',
        body: '«Por isso» è quindi, perciò: «chovia, por isso fiquei em casa». «Mas» e «porém» sono ma, però. «Embora» e «apesar de» introducono un contrasto: «apesar da chuva, saímos», nonostante la pioggia siamo usciti.',
        say: 'Chovia, por isso fiquei em casa.',
        hint: '«Por isso»: per questo. «Apesar de»: malgrado.',
      },
      [
        gap(
          'Ero stanco, quindi sono andato a letto',
          'Estava cansado, ___ fui para a cama',
          ['por isso', 'porque', 'mas', 'apesar de'],
          '«Por isso» introduce la conseguenza, «porque» la causa.',
        ),
        gap(
          'Nonostante il freddo siamo usciti',
          '___ do frio, saímos',
          ['Apesar', 'Por causa', 'Depois', 'Em vez'],
          '«Apesar de» è nonostante. «Por causa de» è a causa di.',
        ),
        order(
          'Non sono uscito perché pioveva',
          'Não saí porque estava a chover',
          ['por isso', 'choveu'],
          '«Porque» introduce la causa.',
        ),
      ],
    ),
    lesson(
      'pt-double-negative',
      {
        title: 'Nessuno, niente, mai',
        body: 'Prima del verbo bastano da soli: «ninguém veio», «nunca fumei». Dopo il verbo serve anche «não»: «não veio ninguém», «não vi nada». È come in italiano.',
        say: 'Ninguém veio. Não veio ninguém.',
        hint: 'Copia l’italiano: «non è venuto nessuno», «nessuno è venuto».',
      },
      [
        gap(
          'Non ho visto nessuno',
          'Não vi ___',
          ['ninguém', 'alguém', 'nenhum', 'nada'],
          '«Ninguém» è nessuno, per le persone.',
        ),
        gap(
          'Nessuno ha telefonato',
          '___ telefonou',
          ['Ninguém', 'Não ninguém', 'Alguém', 'Nenhuns'],
          'Prima del verbo non serve «não».',
        ),
      ],
    ),
    verbTable(
      'fazer',
      'fare',
      'passato',
      'fiz fizeste fez fizemos fizeram',
      '«Fiz» per io, «fez» per lui: cambia solo la vocale.',
    ),
    verbTable(
      'poder',
      'potere',
      'passato',
      'pude pudeste pôde pudemos puderam',
      '«Pôde», ha potuto, ha l’accento per distinguersi da «pode», può.',
    ),
    verbTable(
      'sair',
      'uscire',
      'passato',
      'saí saíste saiu saímos saíram',
      'L’accento su «saí» lo distingue da «sai», lui esce.',
    ),
  ],
  words: `
primeiro que tudo | prima di tutto | [Primeiro que tudo], obrigado. | Prima di tutto, grazie.
a seguir | poi, subito dopo | Jantámos e, [a seguir], fomos dançar. | Abbiamo cenato e poi siamo andati a ballare.
entretanto | nel frattempo | [Entretanto], o Rui chegou. | Nel frattempo è arrivato Rui.
por fim | infine | [Por fim], voltámos para casa. | Infine siamo tornati a casa.
finalmente | finalmente | [Finalmente] encontrei as chaves! | Finalmente ho trovato le chiavi!
por isso | quindi, per questo | Estava doente, [por isso] não fui. | Ero malato, quindi non sono andato.
então | allora | [Então], o que aconteceu? | Allora, che cosa è successo?
mas | ma | Liguei, [mas] ninguém atendeu. | Ho chiamato, ma non ha risposto nessuno.
apesar de | nonostante | Saímos [apesar de] estar a chover. | Siamo usciti nonostante piovesse.
por causa de | a causa di | Cheguei tarde [por causa de] ti. | Sono arrivato tardi per colpa tua.
alguém | qualcuno | Está [alguém] à porta. | C’è qualcuno alla porta.
ninguém | nessuno | Não estava [ninguém] em casa. | Non c’era nessuno in casa.
alguma coisa | qualcosa | Aconteceu [alguma coisa]? | È successo qualcosa?
durante | durante, per | Dormi [durante] o filme. | Ho dormito durante il film.
de propósito | apposta | Não fiz isso [de propósito]. | Non l’ho fatto apposta. | Falso amico: a proposito è «a propósito».
sem querer | senza volere | Parti o copo [sem querer]. | Ho rotto il bicchiere senza volere.
o acontecimento | l’avvenimento | Foi um [acontecimento] importante. | È stato un avvenimento importante.
a surpresa | la sorpresa | Que [surpresa] ver-te aqui! | Che sorpresa vederti qui!
a verdade | la verità | Ele não disse a [verdade]. | Lui non ha detto la verità.
a mentira | la bugia | Isso é [mentira]! | È una bugia!
a razão | la ragione | Tens [razão], desculpa. | Hai ragione, scusa.
a culpa | la colpa | A [culpa] não foi minha. | Non è stata colpa mia.
o segredo | il segreto | Vou contar-te um [segredo]. | Ti racconto un segreto.
a sorte | la fortuna | Tivemos muita [sorte]. | Abbiamo avuto molta fortuna.
o azar | la sfortuna | Que [azar], perdi o comboio! | Che sfortuna, ho perso il treno! | Falso amico: non è l’azzardo.
a vez | la volta, il turno | Foi a primeira [vez]. | È stata la prima volta.
o momento | il momento | Foi um [momento] difícil. | È stato un momento difficile.
o fim | la fine | Não vi o [fim] do filme. | Non ho visto la fine del film.
o início | l’inizio | O [início] foi difícil. | L’inizio è stato difficile.
o grito | il grido | De repente ouvi um [grito]. | All’improvviso ho sentito un grido.
partir um copo | rompere un bicchiere | Acabei de [partir um copo]. | Ho appena rotto un bicchiere.
estragar | rovinare, guastare | Vais [estragar] a surpresa! | Rovinerai la sorpresa!
gritar | gridare | O bebé começou a [gritar]. | Il neonato ha cominciato a gridare.
chorar | piangere | Ela está a [chorar]. | Lei sta piangendo.
rir | ridere | Fizeste-me [rir]! | Mi hai fatto ridere!
fugir | scappare | O gato tentou [fugir]. | Il gatto ha provato a scappare.
bater | bussare, picchiare | Ouvi [bater] à porta. | Ho sentito bussare alla porta.
esconder | nascondere | Vou [esconder] o presente. | Nascondo il regalo.
descobrir | scoprire | Quero [descobrir] a verdade. | Voglio scoprire la verità.
tentar | provare a, tentare | Vou [tentar] outra vez. | Provo un’altra volta.
acreditar | credere | Não consigo [acreditar] nisso. | Non riesco a crederci.
reparar | notare, riparare | Fui o único a [reparar]. | Sono stato l’unico a notarlo.
deixar de | smettere di | Quero [deixar de] fumar. | Voglio smettere di fumare.
contar uma anedota | raccontare una barzelletta | Vou [contar uma anedota]. | Racconto una barzelletta. | Falso amico: «anedota» non è un aneddoto.
incrível | incredibile | A história é [incrível]. | La storia è incredibile.
estranhamente | stranamente | [Estranhamente], a porta estava aberta. | Stranamente, la porta era aperta.
felizmente | per fortuna | [Felizmente], ninguém se magoou. | Per fortuna nessuno si è fatto male.
infelizmente | purtroppo | [Infelizmente], não posso ir. | Purtroppo non posso venire.
nem | né, neanche | Não comi [nem] bebi. | Non ho mangiato né bevuto.
portanto | dunque | Não há comboio, [portanto] fico. | Non c’è il treno, dunque resto.
meu Deus | mio Dio | [Meu Deus], que susto! | Mio Dio, che spavento!
lamento | mi dispiace | [Lamento], mas não sei. | Mi dispiace, ma non lo so.
matar | uccidere | O gato quis [matar] o rato. | Il gatto ha voluto uccidere il topo.
`,
  readings: [
    reading(
      'pt-read-telling-stories',
      'Le chiavi',
      'Ontem saí de casa sem as chaves. Primeiro liguei à minha irmã, mas ela não atendeu. Depois fui a casa do vizinho, mas não estava ninguém. Entretanto, começou a chover! Por fim, vi que a janela da cozinha estava aberta e entrei por aí. Que sorte!',
      '«Sem as chaves»: senza le chiavi. «Entrei por aí»: sono entrato da lì.',
      [
        {
          prompt: 'Come è rientrato in casa?',
          options: [
            'Dalla finestra',
            'Con le chiavi della sorella',
            'Lo ha aiutato il vicino',
            'Non è rientrato',
          ],
          why: '«A janela da cozinha estava aberta e entrei por aí.»',
        },
        {
          prompt: 'Perché il vicino non lo ha aiutato?',
          options: ['Non era in casa', 'Non aveva le chiavi', 'Non ha voluto', 'Stava dormendo'],
          why: '«Não estava ninguém»: non c’era nessuno.',
        },
      ],
    ),
  ],
});
