import { buildUnit, reading, verbTable } from './build';

export const everydayVerbs = buildUnit({
  id: 'pt-everyday-verbs',
  title: 'I verbi di ogni giorno',
  goal: 'Raccontare cosa fai, cosa ti piace e cosa farai',
  lessons: [
    {
      id: 'pt-ar-verbs',
      lesson: {
        title: 'I verbi in -ar, i più numerosi',
        body: 'Falar, parlare: eu falo, tu falas, ele fala, nós falamos, eles falam. Quasi tutti i verbi in -ar seguono questo schema: morar, trabalhar, gostar, comprar.',
        say: 'Eu falo, tu falas, ele fala, nós falamos, eles falam.',
      },
      hint: 'O, as, a, amos, am. La s è del tu, la m è di loro.',
      exercises: [
        {
          type: 'gap',
          prompt: 'Lavoro a Milano',
          text: '___ em Milão',
          options: ['Trabalho', 'Trabalhas', 'Trabalha', 'Trabalhar'],
          why: 'La prima persona finisce in o.',
          say: 'Trabalho em Milão.',
        },
        {
          type: 'gap',
          prompt: 'Loro parlano inglese',
          text: 'Eles ___ inglês',
          options: ['falam', 'falamos', 'fala', 'falas'],
          why: '«Falamos» è noi, «falam» è loro.',
          say: 'Eles falam inglês.',
        },
        {
          type: 'order',
          prompt: 'Dove abiti, Ana?',
          answer: 'Onde moras Ana',
          accept: ['Ana onde moras'],
          extra: ['mora', 'quem'],
          why: 'Le dai del tu, quindi il verbo finisce in s.',
          say: 'Onde moras, Ana?',
        },
      ],
    },
    {
      id: 'pt-er-ir-verbs',
      lesson: {
        title: 'Mangiare e partire',
        body: 'Comer: como, comes, come, comemos, comem. Partir: parto, partes, parte, partimos, partem. I due schemi sono uguali, tranne che nel «noi».',
        say: 'Eu como, tu comes, nós comemos. Nós partimos.',
      },
      hint: 'Il «noi» conserva la vocale dell’infinito: comer, comemos; partir, partimos.',
      exercises: [
        {
          type: 'gap',
          prompt: 'A che ora parte il treno?',
          text: 'A que horas ___ o comboio?',
          options: ['parte', 'partes', 'partem', 'parto'],
          why: 'Il treno è terza persona singolare.',
          say: 'A que horas parte o comboio?',
        },
        {
          type: 'gap',
          prompt: 'Mangiamo pesce il venerdì',
          text: '___ peixe à sexta',
          options: ['Comemos', 'Comimos', 'Comamos', 'Comem'],
          why: 'Comer è in -er, quindi «comemos».',
          say: 'Comemos peixe à sexta.',
        },
      ],
    },
    {
      id: 'pt-ter',
      lesson: {
        title: '«Ter», avere, per quasi tutto',
        body: 'Tenho, tens, tem, temos, têm. Si usa per il possesso, l’età e gli obblighi: «Tenho de ir», devo andare. Per fame e sete puoi dire «tenho fome» o «estou com fome».',
        say: 'Tenho fome. Tenho de ir.',
      },
      hint: 'Viene da «tenere». «Tem» e «têm» si distinguono dall’accento: lui ha, loro hanno.',
      exercises: [
        {
          type: 'gap',
          prompt: 'Hai tempo adesso?',
          text: '___ tempo agora?',
          options: ['Tens', 'Tenho', 'Temos', 'Tenes'],
          why: '«Tu tens», con la s del tu.',
          say: 'Tens tempo agora?',
        },
        {
          type: 'choice',
          prompt: '«Tenho de trabalhar.» Cosa dice?',
          options: ['Devo lavorare', 'Ho un lavoro', 'Voglio lavorare', 'Ho lavorato'],
          why: '«Ter de» più infinito indica un obbligo.',
          say: 'Tenho de trabalhar.',
        },
        {
          type: 'order',
          prompt: 'Abbiamo fame',
          answer: 'Estamos com fome',
          extra: ['somos', 'de'],
          why: 'Alla lettera «stiamo con fame». Va bene anche «temos fome».',
          say: 'Estamos com fome.',
        },
      ],
    },
    {
      id: 'pt-gostar',
      lesson: {
        title: 'In portoghese il caffè non «ti piace»',
        body: 'Con «gostar» il soggetto sei tu e serve sempre «de»: «Gosto de café», alla lettera «gusto di caffè». Con l’articolo si fonde: «Gosto do Porto», «gosto da praia».',
        say: 'Gosto de café. Gosto da praia.',
      },
      hint: 'Pensa a «io godo di qualcosa»: io, verbo, di.',
      exercises: [
        {
          type: 'gap',
          prompt: 'Mi piace la musica',
          text: 'Gosto ___ música',
          options: ['de', 'a', 'me', 'em'],
          why: '«Gostar» vuole sempre «de».',
          say: 'Gosto de música.',
        },
        {
          type: 'mistake',
          prompt: '«Ti piace Lisbona?» Quale parola è sbagliata?',
          sentence: 'Te gostas de Lisboa',
          wrong: 'Te',
          fix: 'Tu',
          why: 'Il soggetto sei tu: «Tu gostas de Lisboa?», o solo «Gostas de Lisboa?».',
          say: 'Gostas de Lisboa?',
        },
        {
          type: 'order',
          prompt: 'Non mi piace il formaggio',
          answer: 'Não gosto de queijo',
          extra: ['me', 'gosta'],
          why: 'Niente «mi»: «io non gusto di formaggio».',
          say: 'Não gosto de queijo.',
        },
      ],
    },
    {
      id: 'pt-going-to',
      lesson: {
        title: 'Il futuro facile: vado a fare',
        body: 'Per parlare del futuro basta «ir» più infinito, senza preposizione: «Vou comer», mangerò. Vou, vais, vai, vamos, vão. «Vamos» vuol dire anche «andiamo!».',
        say: 'Amanhã vou trabalhar.',
      },
      hint: 'In italiano diresti «vado a mangiare»: togli la «a».',
      exercises: [
        {
          type: 'gap',
          prompt: 'Domani visiterò Sintra',
          text: 'Amanhã ___ visitar Sintra',
          options: ['vou', 'vou a', 'fui', 'estou'],
          why: 'Tra «vou» e l’infinito non c’è nessuna preposizione.',
          say: 'Amanhã vou visitar Sintra.',
        },
        {
          type: 'order',
          prompt: 'Ceneremo a casa',
          answer: 'Vamos jantar em casa',
          extra: ['a', 'vão'],
          why: '«Jantar» è sia la cena sia il verbo cenare.',
          say: 'Vamos jantar em casa.',
        },
      ],
    },
    {
      id: 'pt-right-now',
      lesson: {
        title: 'Sto facendo: «estar a»',
        body: 'Per un’azione in corso, in Portogallo si dice «estar a» più infinito: «Estou a ler», sto leggendo. In Brasile si usa il gerundio come da noi: «Estou lendo».',
        say: 'Estou a aprender português.',
      },
      hint: 'Come il toscano «sono a leggere».',
      exercises: [
        {
          type: 'order',
          prompt: 'Sto imparando il portoghese',
          answer: 'Estou a aprender português',
          extra: ['é', 'sou'],
          why: '«Estar a» più infinito. In Brasile: «Estou aprendendo».',
          say: 'Estou a aprender português.',
        },
        {
          type: 'choice',
          prompt: 'Senti «Estou lendo». Da dove viene probabilmente chi parla?',
          options: ['Dal Brasile', 'Da Lisbona', 'Da Porto', 'Da Coimbra'],
          why: 'A Lisbona direbbero «estou a ler». Il gerundio resiste però nel sud del Portogallo.',
        },
      ],
    },
    {
      id: 'pt-can-want',
      lesson: {
        title: 'Voglio, posso, so',
        body: 'Querer: quero, queres, quer. Poder: posso, podes, pode. Saber: sei, sabes, sabe. Per un’abilità si usa «saber»: «Sei nadar», so nuotare.',
        say: 'Quero ir, mas não posso.',
      },
      hint: '«Sei» non è un numero: è «io so».',
      exercises: [
        {
          type: 'choice',
          prompt: '«Não sei.» Cosa ti ha risposto?',
          options: ['Non lo so', 'Non sei', 'Non sono sei', 'Non posso'],
          why: '«Sei» è la prima persona di «saber». Il numero 6 è «seis».',
          say: 'Não sei.',
        },
        {
          type: 'gap',
          prompt: 'Posso pagare con la carta?',
          text: '___ pagar com cartão?',
          options: ['Posso', 'Pode', 'Podo', 'Sei'],
          why: '«Posso» è uguale all’italiano.',
          say: 'Posso pagar com cartão?',
        },
        {
          type: 'order',
          prompt: 'Voglio andare ma non posso',
          answer: 'Quero ir mas não posso',
          extra: ['mais', 'pode'],
          why: '«Mas» è ma, «mais» è più. A Lisbona suonano quasi uguali.',
          say: 'Quero ir, mas não posso.',
        },
      ],
    },
    verbTable(
      'falar',
      'parlare',
      'presente',
      'falo falas fala falamos falam',
      'Quasi tutti i verbi in -ar fanno così.',
    ),
    verbTable(
      'partir',
      'partire',
      'presente',
      'parto partes parte partimos partem',
      'È come -er, tranne che nel «noi».',
    ),
    verbTable(
      'fazer',
      'fare',
      'presente',
      'faço fazes faz fazemos fazem',
      'Solo «faço» è irregolare: la z diventa ç.',
    ),
    verbTable(
      'poder',
      'potere',
      'presente',
      'posso podes pode podemos podem',
      'Come in italiano, solo «posso» ha la doppia s.',
    ),
    verbTable(
      'saber',
      'sapere',
      'presente',
      'sei sabes sabe sabemos sabem',
      'Vale anche per le abilità: «sei nadar», so nuotare.',
    ),
  ],
  words: `
trabalhar | lavorare | Amanhã não vou [trabalhar]. | Domani non lavoro.
estudar | studiare | Tenho de [estudar] para o exame. | Devo studiare per l’esame.
aprender | imparare | Quero [aprender] a cozinhar. | Voglio imparare a cucinare.
ler | leggere | Gosto de [ler] na cama. | Mi piace leggere a letto.
escrever | scrivere | Vou [escrever] uma mensagem à Rita. | Scrivo un messaggio a Rita.
ouvir | ascoltare, sentire | Gosto de [ouvir] música. | Mi piace ascoltare musica.
ver | vedere | Queres [ver] um filme? | Vuoi vedere un film?
olhar | guardare | Ele está a [olhar] para o mar. | Lui sta guardando il mare. | Si usa con «para»: «olha para mim».
dizer | dire | O que queres [dizer]? | Che cosa vuoi dire?
perguntar | domandare | Posso [perguntar] uma coisa? | Posso domandare una cosa? | «Pedir» è chiedere per avere, «perguntar» per sapere.
responder | rispondere | Tens de [responder] à Ana. | Devi rispondere ad Ana.
fazer | fare | O que vamos [fazer] hoje? | Che cosa facciamo oggi?
dar | dare | Vou [dar] um livro ao Rui. | Do un libro a Rui.
levar | portare via | Vou [levar] o guarda-chuva. | Porto l’ombrello.
trazer | portare qui | Podes [trazer] o vinho? | Puoi portare il vino?
pôr | mettere | Vou [pôr] a mesa. | Apparecchio la tavola.
tirar | togliere | Podes [tirar] os sapatos. | Puoi togliere le scarpe. | «Tirar uma fotografia» è scattare una foto.
abrir | aprire | Posso [abrir] a janela? | Posso aprire la finestra?
fechar | chiudere | Podes [fechar] a porta? | Puoi chiudere la porta?
entrar | entrare | Podemos [entrar]? | Possiamo entrare?
sair | uscire | Hoje não quero [sair]. | Oggi non voglio uscire.
voltar | tornare | Quero [voltar] a Portugal. | Voglio tornare in Portogallo.
ficar | restare, trovarsi | Vou [ficar] em casa. | Resto a casa.
esperar | aspettare, sperare | Pode [esperar] cinco minutos? | Può aspettare cinque minuti?
procurar | cercare | Ando a [procurar] casa. | Sto cercando casa. | Falso amico: procurare si dice «arranjar».
encontrar | trovare, incontrare | Não consigo [encontrar] as chaves. | Non riesco a trovare le chiavi.
comprar | comprare | Preciso de [comprar] leite. | Devo comprare il latte.
vender | vendere | Eles querem [vender] a casa. | Vogliono vendere la casa.
ajudar | aiutare | Pode [ajudar] a minha mãe? | Può aiutare mia madre?
precisar | avere bisogno | Vou [precisar] de ajuda. | Avrò bisogno di aiuto. | Si usa sempre con «de»: «preciso de ti».
gostar | piacere (a qualcuno) | Vais [gostar] deste filme. | Questo film ti piacerà.
querer | volere | Eles vão [querer] um café. | Vorranno un caffè.
poder | potere | Não vou [poder] ir. | Non potrò andare.
conseguir | riuscire | Vais [conseguir] dormir? | Riuscirai a dormire?
saber | sapere | Quero [saber] a verdade. | Voglio sapere la verità.
conhecer | conoscere | Queria [conhecer] o Porto. | Vorrei conoscere Porto.
pensar | pensare | Preciso de [pensar] um pouco. | Ho bisogno di pensare un po’.
lembrar-se | ricordarsi | Ele não vai [lembrar-se] de mim. | Lui non si ricorderà di me.
esquecer-se | dimenticarsi | Não quero [esquecer-me] do teu aniversário. | Non voglio dimenticarmi del tuo compleanno.
começar | cominciare | O filme vai [começar]. | Il film sta per cominciare.
acabar | finire | A aula vai [acabar] às seis. | La lezione finirà alle sei. | «Acabei de comer»: ho appena mangiato.
dormir | dormire | O bebé está a [dormir]. | Il neonato sta dormendo.
viver | vivere | Gostava de [viver] no campo. | Mi piacerebbe vivere in campagna.
usar | usare | Posso [usar] o teu telemóvel? | Posso usare il tuo cellulare?
mostrar | mostrare | Vou [mostrar] as fotografias. | Mostro le fotografie.
`,
  readings: [
    reading(
      'pt-read-everyday-verbs',
      'Il messaggio di Rita',
      'Olá, Luca! Hoje não posso sair porque tenho de estudar para o exame. Mas amanhã quero ir ao cinema. Queres vir comigo? O filme começa às nove. Podemos jantar antes. Beijinhos, Rita',
      '«Não posso», non posso. «Tenho de», devo. «Comigo» è «con me».',
      [
        {
          prompt: 'Perché oggi Rita non esce?',
          options: ['Deve studiare', 'È malata', 'Deve lavorare', 'Va al cinema'],
          why: '«Tenho de estudar para o exame.»',
        },
        {
          prompt: 'Che cosa propone di fare prima del film?',
          options: ['Cenare', 'Studiare', 'Fare la spesa', 'Bere un caffè'],
          why: '«Podemos jantar antes»: possiamo cenare prima.',
        },
      ],
    ),
  ],
});
