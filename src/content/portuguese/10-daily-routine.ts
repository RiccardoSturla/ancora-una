import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const dailyRoutine = buildUnit({
  id: 'pt-daily-routine',
  title: 'La giornata',
  goal: 'Raccontare la tua giornata, dalla sveglia alla sera',
  lessons: [
    verbTable(
      'levantar-se',
      'alzarsi',
      'presente',
      'levanto-me levantas-te levanta-se levantamo-nos levantam-se',
      'Il pronome va dopo, con il trattino. Nel «noi» cade la s: «levantamo-nos».',
    ),
    lesson(
      'pt-reflexive-position',
      {
        title: '«Non» attira il pronome',
        body: '«Levanto-me cedo», mi alzo presto. Ma con «não», «nunca», «também», «já» e le parole interrogative il pronome torna davanti: «não me levanto cedo», «a que horas te levantas?».',
        say: 'Levanto-me cedo. Não me levanto cedo.',
        hint: 'Frase positiva: pronome dopo. Con «não» o una domanda: pronome prima.',
      },
      [
        gap(
          'Non mi alzo presto',
          'Não ___ cedo',
          ['me levanto', 'levanto-me', 'levanto', 'me levantar'],
          'Dopo «não» il pronome va prima del verbo.',
        ),
        order(
          'A che ora ti alzi?',
          'A que horas te levantas',
          ['levantas-te', 'tu'],
          'La domanda «a que horas» attira il pronome.',
        ),
        gap(
          'La domenica mi alzo tardi',
          'Ao domingo ___ tarde',
          ['levanto-me', 'me levanto', 'levanto', 'levantar-me'],
          'Frase positiva senza parole che attirano il pronome: va dopo il verbo.',
        ),
      ],
    ),
    lesson(
      'pt-from-to',
      {
        title: 'Dalle nove alle cinque',
        body: 'Per gli orari si usa «das… às…»: «trabalho das nove às cinco». Per i giorni «de… a…»: «de segunda a sexta». «Por volta das oito» è verso le otto.',
        say: 'Trabalho das nove às cinco, de segunda a sexta.',
        hint: 'Ore con l’articolo: «das», «às». Giorni senza: «de», «a».',
      },
      [
        gap(
          'Lavoro dalle nove alle cinque',
          'Trabalho das nove ___ cinco',
          ['às', 'as', 'até', 'das'],
          'A più «as» fa «às», con l’accento grave.',
        ),
        gap(
          'Dal lunedì al venerdì',
          '___ segunda a sexta',
          ['De', 'Da', 'Das', 'Em'],
          'Con i giorni non serve l’articolo.',
        ),
      ],
    ),
    lesson(
      'pt-costumar',
      {
        title: 'Di solito: «costumar»',
        body: 'Per un’abitudine c’è un verbo apposta: «costumo almoçar em casa», di solito pranzo a casa. Dopo viene l’infinito, senza preposizione. Oppure dici «normalmente».',
        say: 'Costumo almoçar em casa.',
        hint: 'Ha la stessa radice di «costume», nel senso di abitudine.',
      },
      [
        choice(
          '«Costumo sair às oito.» Che cosa dice?',
          [
            'Di solito esco alle otto',
            'Devo uscire alle otto',
            'Ieri sono uscito alle otto',
            'Vorrei uscire alle otto',
          ],
          '«Costumar» indica un’abitudine.',
          'Costumo sair às oito.',
        ),
        order(
          'Di solito vado a letto tardi',
          'Costumo ir para a cama tarde',
          ['de', 'vou'],
          '«Costumar» più infinito, senza «de».',
          ['Costumo ir tarde para a cama'],
        ),
      ],
    ),
    verbTable(
      'sair',
      'uscire',
      'presente',
      'saio sais sai saímos saem',
      'Attento a «saímos»: l’accento separa la a dalla i.',
    ),
    verbTable('dormir', 'dormire', 'presente', 'durmo dormes dorme dormimos dormem', 'Solo «durmo» ha la u.'),
  ],
  words: `
acordar | svegliarsi | Costumo [acordar] às sete. | Di solito mi sveglio alle sette. | Senza pronome: «acordo», mi sveglio.
levantar-se | alzarsi | Ele não quer [levantar-se]. | Lui non vuole alzarsi.
vestir-se | vestirsi | Ela está a [vestir-se]. | Lei si sta vestendo.
deitar-se | andare a letto | Eles costumam [deitar-se] cedo. | Di solito vanno a letto presto.
sentar-se | sedersi | Ele vai [sentar-se] ao teu lado. | Lui si siederà accanto a te.
pentear-se | pettinarsi | A Ana está a [pentear-se]. | Ana si sta pettinando.
tomar | prendere, consumare | Vou [tomar] o pequeno-almoço. | Vado a fare colazione.
almoçar | pranzare | Queres [almoçar] comigo? | Vuoi pranzare con me?
jantar | cenare | Hoje vamos [jantar] fora. | Stasera ceniamo fuori.
cozinhar | cucinare | O meu irmão não sabe [cozinhar]. | Mio fratello non sa cucinare.
descansar | riposare | Ao domingo quero [descansar]. | La domenica voglio riposare.
preparar | preparare | Tenho de [preparar] o almoço. | Devo preparare il pranzo.
passear | passeggiare | Vamos [passear] junto ao rio. | Andiamo a passeggiare lungo il fiume.
correr | correre | Gosto de [correr] de manhã. | Mi piace correre la mattina.
ir às compras | fare la spesa | Tenho de [ir às compras]. | Devo fare la spesa.
levar as crianças | portare i bambini | Vou [levar as crianças] à escola. | Porto i bambini a scuola.
o pequeno-almoço | la colazione | O [pequeno-almoço] é às oito. | La colazione è alle otto.
o almoço | il pranzo | O [almoço] está quase pronto. | Il pranzo è quasi pronto.
o jantar | la cena | O [jantar] é às nove. | La cena è alle nove.
o lanche | la merenda | As crianças comem o [lanche]. | I bambini mangiano la merenda.
o despertador | la sveglia | O [despertador] toca às seis. | La sveglia suona alle sei.
os dentes | i denti | Vou lavar os [dentes]. | Vado a lavarmi i denti.
a cara | la faccia | Lava a [cara] com água fria. | Lavati la faccia con acqua fredda.
o cabelo | i capelli | Tenho o [cabelo] molhado. | Ho i capelli bagnati. | In portoghese è singolare.
a escova | la spazzola | Onde está a minha [escova]? | Dov’è la mia spazzola?
a roupa | i vestiti | A [roupa] está lavada. | I vestiti sono lavati. | Singolare in portoghese. Falso amico: la roba è «as coisas».
o trabalho | il lavoro | O meu [trabalho] é interessante. | Il mio lavoro è interessante.
a televisão | la televisione | Eles veem [televisão] à noite. | Loro guardano la televisione la sera.
a rotina | la routine | A minha [rotina] é simples. | La mia routine è semplice.
a pressa | la fretta | Desculpa, estou com [pressa]. | Scusa, ho fretta.
o sono | il sonno | Tenho muito [sono]. | Ho molto sonno. | «Sono» in italiano è «sou» o «estou».
normalmente | normalmente | [Normalmente] vou a pé. | Normalmente vado a piedi.
geralmente | in genere | [Geralmente] jantamos às oito. | In genere ceniamo alle otto.
raramente | raramente | [Raramente] vejo televisão. | Guardo raramente la televisione.
quase | quasi | São [quase] dez horas. | Sono quasi le dieci.
logo | subito, più tardi | Falamos [logo] à noite. | Ci sentiamo più tardi, stasera.
todos os dias | tutti i giorni | [Todos os dias] bebo dois cafés. | Tutti i giorni bevo due caffè.
de manhã | di mattina | [De manhã] há muito trânsito. | Di mattina c’è molto traffico.
à noite | di sera | [À noite] leio um pouco. | Di sera leggo un po’.
ao meio-dia | a mezzogiorno | A loja fecha [ao meio-dia]. | Il negozio chiude a mezzogiorno.
à meia-noite | a mezzanotte | O metro fecha [à meia-noite]. | La metropolitana chiude a mezzanotte.
atrasado | in ritardo | O comboio está [atrasado]. | Il treno è in ritardo.
sozinho | da solo | O meu avô vive [sozinho]. | Mio nonno vive da solo.
juntos | insieme | Jantamos sempre [juntos]. | Ceniamo sempre insieme.
enquanto | mentre | Ouço música [enquanto] cozinho. | Ascolto musica mentre cucino.
`,
  readings: [
    reading(
      'pt-read-daily-routine',
      'La giornata di João',
      'O João acorda às sete, mas só se levanta às sete e meia. Toma um duche e bebe um café. Trabalha das nove às seis e almoça com os colegas. À noite costuma correr junto ao rio. Deita-se por volta da meia-noite.',
      'Segui le ore: «às sete», «das nove às seis», «meia-noite».',
      [
        {
          prompt: 'A che ora si alza João?',
          options: ['Alle sette e mezza', 'Alle sette', 'Alle sei', 'Alle nove'],
          why: 'Si sveglia, «acorda», alle sette, ma «só se levanta às sete e meia».',
        },
        {
          prompt: 'Che cosa fa di solito la sera?',
          options: ['Corre lungo il fiume', 'Guarda la TV', 'Cena con i colleghi', 'Va a letto alle nove'],
          why: '«À noite costuma correr junto ao rio.»',
        },
      ],
    ),
  ],
});
