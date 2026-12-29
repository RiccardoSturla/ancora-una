import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const plans = buildUnit({
  id: 'pt-plans',
  title: 'Progetti e futuro',
  goal: 'Parlare di piani, speranze e promesse',
  lessons: [
    lesson(
      'pt-when-future',
      {
        title: 'Quando arrivo: «quando chegar»',
        body: 'Dopo «quando», «se», «assim que», «enquanto» riferiti al futuro serve il congiuntivo futuro: «quando chegar, ligo-te», quando arrivo ti chiamo. Irregolari: «for», «tiver», «puder», «quiser», «fizer», «vier».',
        say: 'Quando chegar, ligo-te. Se puder, vou.',
        hint: 'I regolari sono uguali all’infinito. Gli irregolari vengono dal passato: «tiveram», «tiver».',
      },
      [
        gap(
          'Quando arrivo ti chiamo',
          'Quando ___, ligo-te',
          ['chegar', 'chego', 'cheguei', 'chegava'],
          'È futuro: «chegar».',
        ),
        gap(
          'Se posso, vengo',
          'Se ___, vou',
          ['puder', 'posso', 'pude', 'poder'],
          '«Poder» è irregolare: «puder».',
        ),
        choice(
          '«Quando quiseres.» Che cosa ti dice?',
          ['Quando vuoi', 'Quando volevi', 'Se vuole', 'Quanto vuoi'],
          '«Quiseres» è il congiuntivo futuro di «querer» con «tu».',
          'Quando quiseres.',
        ),
      ],
    ),
    lesson(
      'pt-simple-future',
      {
        title: 'Il futuro dei giornali: «será»',
        body: 'Esiste anche un futuro in una parola: «falarei, falarás, falará, falaremos, falarão». Si usa nello scritto. Nel parlato serve per i dubbi: «será que chove?», chissà se piove. Per i piani usa «vou».',
        say: 'Será que chove amanhã?',
        hint: '«Será que…?» è il nostro «chissà se…?».',
      },
      [
        choice(
          '«Será que ele vem?» Che cosa esprime?',
          ['Un dubbio', 'Una certezza', 'Un ordine', 'Un ricordo'],
          '«Será que» introduce un dubbio: chissà se viene.',
          'Será que ele vem?',
        ),
        gap(
          'Il presidente parlerà alle otto',
          'O presidente ___ às oito',
          ['falará', 'falava', 'falou', 'falar'],
          'Futuro semplice, tipico delle notizie.',
        ),
      ],
    ),
    lesson(
      'pt-hope-that',
      {
        title: 'Spero che vada bene',
        body: 'Dopo «espero que», «quero que», «talvez», «oxalá» si usa il congiuntivo, con la vocale scambiata: «espero que gostes», spero che ti piaccia. Se il soggetto è lo stesso basta l’infinito: «espero ir».',
        say: 'Espero que gostes! Talvez chova.',
        hint: 'È la stessa forma dell’imperativo formale: «fale», «coma», «seja», «vá».',
      },
      [
        gap(
          'Spero che ti piaccia',
          'Espero que ___',
          ['gostes', 'gostas', 'gostar', 'gostaste'],
          '«Gostar» è in -ar: congiuntivo con la e.',
        ),
        gap(
          'Forse piove',
          'Talvez ___',
          ['chova', 'chove', 'choveu', 'chover'],
          '«Chover» è in -er: congiuntivo con la a.',
        ),
        order(
          'Spero di tornare presto',
          'Espero voltar em breve',
          ['que', 'volte'],
          'Stesso soggetto: basta l’infinito.',
          ['Espero em breve voltar'],
        ),
      ],
    ),
    lesson(
      'pt-personal-infinitive',
      {
        title: 'Un infinito con la persona',
        body: 'Il portoghese può coniugare l’infinito: «é melhor irmos», è meglio che andiamo; «para saberes», perché tu sappia. Aggiunge -es per tu, -mos per noi, -em per loro. Evita molti congiuntivi.',
        say: 'É melhor irmos embora.',
        hint: 'È una rarità tra le lingue: l’italiano non ce l’ha.',
      },
      [
        choice(
          '«É melhor irmos embora.» Chi deve andare via?',
          ['Noi', 'Io', 'Loro', 'Tu'],
          'La finale -mos è di «nós».',
          'É melhor irmos embora.',
        ),
        gap(
          'Ti chiamo per farti sapere',
          'Ligo para tu ___',
          ['saberes', 'saber', 'sabes', 'saibas'],
          'Infinito più -es per «tu».',
        ),
        mistake(
          '«È meglio che aspettiamo.» Trova l’errore',
          'É melhor nós esperar',
          'esperar',
          'esperarmos',
          'Con «nós» l’infinito personale prende -mos.',
        ),
      ],
    ),
    verbTable(
      'querer',
      'volere',
      'imperfetto',
      'queria querias queria queríamos queriam',
      'Lo usi dal primo giorno per ordinare. Ora sai che tempo è.',
    ),
  ],
  words: `
o futuro | il futuro | Penso muito no [futuro]. | Penso molto al futuro.
o plano | il piano, il progetto | O [plano] é sair às seis. | Il piano è uscire alle sei.
o objetivo | l’obiettivo | O meu [objetivo] é falar bem. | Il mio obiettivo è parlare bene.
a oportunidade | l’opportunità | É uma boa [oportunidade]. | È una buona opportunità.
a decisão | la decisione | Foi uma [decisão] difícil. | È stata una decisione difficile.
a promessa | la promessa | Uma [promessa] é uma promessa. | Una promessa è una promessa.
o sucesso | il successo | O curso foi um [sucesso]. | Il corso è stato un successo.
o esforço | lo sforzo | Valeu a pena o [esforço]. | È valsa la pena dello sforzo.
o risco | il rischio | O [risco] é pequeno. | Il rischio è piccolo.
o desafio | la sfida | Gosto de um bom [desafio]. | Mi piace una bella sfida.
o caminho | il cammino, la strada | Este é o [caminho] certo. | Questa è la strada giusta.
a vida | la vita | A [vida] é bela. | La vita è bella.
o passo | il passo | O primeiro [passo] é o mais difícil. | Il primo passo è il più difficile.
o resultado | il risultato | O [resultado] sai amanhã. | Il risultato esce domani.
a mudança de vida | il cambiamento di vita | Preciso de uma [mudança de vida]. | Ho bisogno di un cambiamento di vita.
o estágio | il tirocinio | O [estágio] dura seis meses. | Il tirocinio dura sei mesi. | Falso amico: lo stadio è «estádio».
a bolsa de estudo | la borsa di studio | Ganhei uma [bolsa de estudo]. | Ho vinto una borsa di studio.
o estrangeiro | l’estero, lo straniero | Quero viver no [estrangeiro]. | Voglio vivere all’estero.
esperar que sim | sperare di sì | É bom [esperar que sim]. | È bello sperare di sì.
prometer | promettere | Tens de [prometer]! | Devi prometterlo!
planear | pianificare | Vamos [planear] a viagem. | Pianifichiamo il viaggio.
tencionar | avere intenzione di | Parece [tencionar] ficar cá. | Sembra avere intenzione di restare qui.
realizar | realizzare | Quero [realizar] o meu sonho. | Voglio realizzare il mio sogno.
alcançar | raggiungere | Vais [alcançar] o teu objetivo. | Raggiungerai il tuo obiettivo.
continuar | continuare | Vou [continuar] a estudar. | Continuerò a studiare.
desistir | rinunciare, mollare | Não vou [desistir] agora. | Non mollo adesso.
arriscar | rischiare | Às vezes é preciso [arriscar]. | A volte bisogna rischiare.
tornar-se | diventare | Ele quer [tornar-se] médico. | Lui vuole diventare medico.
preparar-se | prepararsi | Ela está a [preparar-se] para o exame. | Lei si sta preparando per l’esame.
candidatar-se | candidarsi | Ele vai [candidatar-se] ao emprego. | Lui si candiderà per il lavoro.
acabar o curso | laurearsi | Vou [acabar o curso] em julho. | Mi laureo a luglio.
abrir um negócio | aprire un’attività | Queremos [abrir um negócio]. | Vogliamo aprire un’attività.
imaginar | immaginare | Consegues [imaginar] a vida sem música? | Riesci a immaginare la vita senza musica?
em breve | presto, fra poco | Vemo-nos [em breve]. | Ci vediamo presto.
amanhã | domani | [Amanhã] começo o curso. | Domani comincio il corso.
depois de amanhã | dopodomani | [Depois de amanhã] é feriado. | Dopodomani è festa.
daqui a | fra (tempo) | O curso começa [daqui a] um mês. | Il corso comincia fra un mese. | «Fra due anni» è «daqui a dois anos».
para o ano | l’anno prossimo | [Para o ano] vou ao Brasil. | L’anno prossimo vado in Brasile.
um dia | un giorno, prima o poi | [Um dia] vou viver aqui. | Un giorno vivrò qui.
assim que | appena, non appena | Ligo [assim que] chegar. | Chiamo appena arrivo.
se | se | Vou à praia [se] não chover. | Vado in spiaggia se non piove.
oxalá | magari, speriamo che | [Oxalá] faça sol! | Speriamo che ci sia il sole! | Viene dall’arabo, come tante parole che iniziano in al-.
provável | probabile | É [provável] que ele venha. | È probabile che lui venga.
capaz | capace | És [capaz] de tudo. | Sei capace di tutto.
pronto para | pronto per | Estou [pronto para] começar. | Sono pronto per cominciare.
embora | via (andare via) | Vamos [embora]! | Andiamo via!
até ao fim | fino alla fine | Fica [até ao fim]. | Resta fino alla fine.
terminar | terminare | Vou [terminar] o projeto. | Termino il progetto.
`,
  readings: [
    reading(
      'pt-read-plans',
      'Una lettera a sé stessi',
      'Daqui a um ano, quero falar português sem medo. Se conseguir, vou passar um mês no Porto. Vou alugar um quarto, conhecer pessoas novas e ler um romance até ao fim. Talvez não seja fácil, mas não vou desistir. Quando abrires esta carta, lembra-te: valeu a pena!',
      '«Se conseguir»: se ci riesco. «Quando abrires»: quando aprirai.',
      [
        {
          prompt: 'Che cosa farà se riesce nel suo obiettivo?',
          options: ['Passerà un mese a Porto', 'Comprerà una casa', 'Scriverà un romanzo', 'Cambierà lavoro'],
          why: '«Se conseguir, vou passar um mês no Porto.»',
        },
        {
          prompt: 'A chi è rivolta la frase finale?',
          options: ['A sé stesso, tra un anno', 'A un amico di Porto', 'Al professore', 'Al padrone di casa'],
          why: '«Quando abrires esta carta»: quando la aprirai, cioè fra un anno.',
        },
      ],
    ),
  ],
});
