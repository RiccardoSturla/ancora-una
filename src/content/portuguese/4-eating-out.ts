import { buildUnit, reading, verbTable } from './build';

export const eatingOut = buildUnit({
  id: 'pt-eating-out',
  title: 'Al bar e al ristorante',
  goal: 'Ordinare, chiedere il conto e non farti portare un asino',
  lessons: [
    {
      id: 'pt-coffee',
      lesson: {
        title: 'Un caffè, tanti nomi',
        body: 'L’espresso è «um café», a Lisbona anche «uma bica» e a Porto «um cimbalino». Con un po’ di latte è «um pingado» o «um garoto». Il «galão» è un caffellatte grande nel bicchiere.',
        say: 'Queria uma bica.',
      },
      hint: 'La «bica» è il beccuccio da cui esce il caffè.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Al bar chiedi «um galão». Cosa arriva?',
          options: ['Un caffellatte grande', 'Un litro d’acqua', 'Una birra media', 'Un espresso doppio'],
          why: 'È caffè con molto latte, servito in un bicchiere alto.',
          say: 'Um galão, por favor.',
        },
        {
          type: 'choice',
          prompt: 'In quale città «uma bica» è un espresso?',
          options: ['Lisbona', 'Porto', 'Rio de Janeiro', 'Madrid'],
          why: 'A Porto il nome tradizionale è «cimbalino», dalla macchina La Cimbali.',
        },
      ],
    },
    {
      id: 'pt-queria',
      lesson: {
        title: 'Per essere gentile, torna al passato',
        body: '«Quero» è «voglio». Per ordinare si dice «queria», che è un imperfetto: proprio come il nostro «volevo un caffè». «Queria uma mesa para dois», vorrei un tavolo per due.',
        say: 'Queria uma mesa para dois.',
      },
      hint: 'Pensa a «volevo»: stesso tempo, stessa gentilezza.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Qual è il modo più gentile per ordinare una zuppa?',
          options: ['Queria uma sopa', 'Quero uma sopa', 'Dá sopa', 'Uma sopa já'],
          why: '«Queria» ammorbidisce la richiesta.',
          say: 'Queria uma sopa.',
        },
        {
          type: 'order',
          prompt: 'Vorrei un tavolo per due',
          answer: 'Queria uma mesa para dois',
          extra: ['mesas', 'por'],
          why: '«Para» indica il destinatario o lo scopo, «por» il motivo o il mezzo.',
          say: 'Queria uma mesa para dois.',
        },
      ],
    },
    {
      id: 'pt-butter',
      lesson: {
        title: 'Attento a chiedere «burro»',
        body: 'In portoghese «burro» è l’asino, e anche un insulto per chi non è sveglio. Quello da spalmare sul pane si chiama «manteiga».',
        say: 'Pão com manteiga, por favor.',
      },
      hint: 'Come lo spagnolo «mantequilla»: la radice è la stessa.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Come chiedi del burro al bar?',
          options: ['Manteiga', 'Burro', 'Azeite', 'Queijo'],
          why: '«Azeite» è l’olio d’oliva, «queijo» il formaggio.',
          say: 'Manteiga.',
        },
        {
          type: 'mistake',
          prompt: '«Vorrei pane e burro.» Quale parola tradisce l’italiano?',
          sentence: 'Queria pão com burro',
          wrong: 'burro',
          fix: 'manteiga',
          why: 'Così hai chiesto pane e asino.',
          say: 'Queria pão com manteiga.',
        },
      ],
    },
    {
      id: 'pt-meals',
      lesson: {
        title: 'La colazione è un «piccolo pranzo»',
        body: 'In Portogallo la colazione è «o pequeno-almoço», il pranzo «o almoço» e la cena «o jantar». In Brasile la colazione è «o café da manhã».',
        say: 'O pequeno-almoço está incluído?',
      },
      hint: 'È la stessa idea del francese «petit déjeuner».',
      exercises: [
        {
          type: 'choice',
          prompt: 'In un hotel di Porto leggi «pequeno-almoço incluído». Cosa è compreso?',
          options: ['La colazione', 'Uno spuntino', 'Un pranzo leggero', 'La merenda'],
          why: 'Alla lettera è il «piccolo pranzo».',
          say: 'Pequeno-almoço incluído.',
        },
        {
          type: 'gap',
          prompt: 'A che ora è la cena?',
          text: 'A que horas é o ___?',
          options: ['jantar', 'almoço', 'cena', 'pequeno-almoço'],
          why: '«Cena» in portoghese è una scena, di un film o di teatro.',
          say: 'A que horas é o jantar?',
        },
      ],
    },
    {
      id: 'pt-odd-food',
      lesson: {
        title: '«Esquisito» non è un complimento',
        body: 'Sembra «squisito», ma in portoghese vuol dire strano. Per lodare un piatto si dice «delicioso» oppure «está ótimo».',
        say: 'O jantar está delicioso.',
      },
      hint: 'Se il cuoco sente «esquisito», penserà che qualcosa non va.',
      exercises: [
        {
          type: 'choice',
          prompt: '«Que cheiro esquisito!» vuol dire…',
          options: ['Che odore strano!', 'Che profumo squisito!', 'Che cibo raffinato!', 'Che fame!'],
          why: '«Cheiro» è l’odore, «esquisito» è strano.',
        },
        {
          type: 'gap',
          prompt: 'La zuppa è ottima!',
          text: 'A sopa está ___!',
          options: ['ótima', 'esquisita', 'ótimo', 'burra'],
          why: '«Sopa» è femminile, quindi «ótima».',
          say: 'A sopa está ótima!',
        },
      ],
    },
    {
      id: 'pt-glass',
      lesson: {
        title: 'Il «copo» non è una coppa',
        body: '«Copo» è un bicchiere qualsiasi, anche di carta. La tazza è «chávena», in Brasile «xícara». «Um copo de vinho» è un bicchiere di vino.',
        say: 'Um copo de vinho tinto.',
      },
      hint: 'Il vino rosso è «tinto», cioè tinto, colorato. Il bianco è «branco».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Ti portano «um copo de água». Cosa ricevi?',
          options: [
            'Un bicchiere d’acqua',
            'Una coppa di gelato',
            'Una tazza di tè',
            'Una bottiglia d’acqua',
          ],
          why: 'La bottiglia è «garrafa».',
          say: 'Um copo de água.',
        },
        {
          type: 'order',
          prompt: 'Un bicchiere di vino rosso, per favore',
          answer: 'Um copo de vinho tinto por favor',
          accept: ['Por favor um copo de vinho tinto'],
          extra: ['vermelho', 'uma'],
          why: '«Vermelho» è il colore rosso, ma il vino rosso è sempre «tinto».',
          say: 'Um copo de vinho tinto, por favor.',
        },
      ],
    },
    {
      id: 'pt-bill',
      lesson: {
        title: 'Il pane sul tavolo si paga',
        body: 'Pane, olive e formaggio che arrivano prima di ordinare si chiamano «couvert» e si pagano se li mangi. Se non li vuoi, dillo e li portano via. Alla fine chiedi «A conta, por favor».',
        say: 'A conta, por favor.',
      },
      hint: 'Per rifiutare basta «Não queremos, obrigado».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Ti portano olive che non hai chiesto. Cosa succede se le mangi?',
          options: ['Le trovi nel conto', 'Sono offerte', 'Sostituiscono l’antipasto', 'Devi ordinare altro'],
          why: 'È il «couvert»: lo paghi solo se lo tocchi.',
        },
        {
          type: 'order',
          prompt: 'Ci porta il conto?',
          answer: 'Pode trazer a conta',
          extra: ['o', 'conto'],
          why: '«Trazer» è portare verso chi parla. «Conta» è femminile.',
          say: 'Pode trazer a conta?',
        },
      ],
    },
    verbTable(
      'querer',
      'volere',
      'presente',
      'quero queres quer queremos querem',
      'Per ordinare è più gentile «queria».',
    ),
    verbTable(
      'beber',
      'bere',
      'presente',
      'bebo bebes bebe bebemos bebem',
      'Come tutti i verbi regolari in -er.',
    ),
  ],
  words: `
o restaurante | il ristorante | O [restaurante] fecha à segunda. | Il ristorante chiude il lunedì.
o café | il caffè, il bar | Vamos ao [café] da esquina? | Andiamo al bar all’angolo?
a ementa | il menù | Pode trazer a [ementa]? | Può portare il menù?
o prato | il piatto | Qual é o [prato] do dia? | Qual è il piatto del giorno?
a sopa | la zuppa | A [sopa] de legumes é boa. | La zuppa di verdure è buona.
a carne | la carne | Eu não como [carne]. | Io non mangio carne.
o frango | il pollo | Queria [frango] assado, por favor. | Vorrei del pollo arrosto, per favore.
o porco | il maiale | A carne de [porco] está boa. | La carne di maiale è buona.
o bacalhau | il baccalà | O [bacalhau] é um prato português. | Il baccalà è un piatto portoghese.
o arroz | il riso | O peixe vem com [arroz]. | Il pesce viene servito con riso.
a batata | la patata | Queria uma [batata] assada. | Vorrei una patata al forno.
as batatas fritas | le patatine fritte | Queria mais [batatas fritas]. | Vorrei altre patatine fritte.
a salada | l’insalata | A [salada] tem tomate? | L’insalata ha il pomodoro?
o ovo | l’uovo | Queria um [ovo] cozido. | Vorrei un uovo sodo.
o sal | il sale | Pode passar o [sal]? | Può passare il sale?
a pimenta | il pepe | O bife tem muita [pimenta]. | La bistecca ha molto pepe.
o azeite | l’olio d’oliva | O [azeite] português é ótimo. | L’olio d’oliva portoghese è ottimo. | «Óleo» è l’olio di semi, o quello del motore.
a sobremesa | il dolce, il dessert | O que há de [sobremesa]? | Che cosa c’è come dolce?
o bolo | la torta | O [bolo] de chocolate é bom. | La torta al cioccolato è buona.
o gelado | il gelato | As crianças querem um [gelado]. | I bambini vogliono un gelato.
o pastel de nata | il pasticcino alla crema | Queria um [pastel de nata]. | Vorrei un pasticcino alla crema.
a cerveja | la birra | A [cerveja] está bem fria. | La birra è bella fredda.
o sumo | il succo | Queria um [sumo] de laranja. | Vorrei un succo d’arancia. | In Brasile è «suco».
a bebida | la bevanda | A [bebida] está incluída? | La bevanda è inclusa?
a garrafa | la bottiglia | Uma [garrafa] de vinho branco. | Una bottiglia di vino bianco.
a chávena | la tazza | Queria uma [chávena] de chá. | Vorrei una tazza di tè.
a faca | il coltello | Falta uma [faca] na mesa. | Manca un coltello sul tavolo.
o garfo | la forchetta | Este [garfo] está sujo. | Questa forchetta è sporca.
a colher | il cucchiaio | Preciso de uma [colher]. | Mi serve un cucchiaio.
o guardanapo | il tovagliolo | Pode trazer um [guardanapo]? | Può portare un tovagliolo?
o empregado | il cameriere | O [empregado] é muito simpático. | Il cameriere è molto simpatico.
a gorjeta | la mancia | Deixamos uma [gorjeta]? | Lasciamo una mancia?
pagar | pagare | Quero [pagar] a conta. | Voglio pagare il conto.
pedir | chiedere, ordinare | Já podemos [pedir]? | Possiamo già ordinare?
comer | mangiare | O que vais [comer]? | Che cosa mangi?
beber | bere | O que querem [beber]? | Che cosa volete bere?
provar | assaggiare | Tens de [provar] este queijo. | Devi assaggiare questo formaggio.
quente | caldo | O chá está muito [quente]. | Il tè è molto caldo.
frio | freddo | O café já está [frio]. = O café está já frio. | Il caffè è già freddo.
doce | dolce | Este vinho é muito [doce]. | Questo vino è molto dolce.
salgado | salato | O peixe está um pouco [salgado]. | Il pesce è un po’ salato.
picante | piccante | Este molho é [picante]? | Questa salsa è piccante?
vegetariano | vegetariano | Há um prato [vegetariano]? | C’è un piatto vegetariano?
mais | più, altro | Queria [mais] pão, por favor. | Vorrei altro pane, per favore.
menos | meno | Queria [menos] sal. | Vorrei meno sale.
bom apetite | buon appetito | A sopa está pronta, [bom apetite]! | La zuppa è pronta, buon appetito!
só | solo, soltanto | [Só] quero um café. | Voglio solo un caffè.
`,
  readings: [
    reading(
      'pt-read-eating-out',
      'Al tavolo',
      '— Boa noite, já querem pedir?\n— Sim. Queria bacalhau com batatas, por favor.\n— E para beber?\n— Um copo de vinho branco e uma garrafa de água.\n— Querem sobremesa?\n— Não, só dois cafés e a conta.',
      'Segui l’ordine della cena: piatto, bevande, dolce, conto.',
      [
        {
          prompt: 'Che cosa mangia il cliente?',
          options: ['Baccalà con patate', 'Pollo con riso', 'Zuppa e insalata', 'Bistecca con patatine'],
          why: '«Queria bacalhau com batatas.»',
        },
        {
          prompt: 'Prende il dolce?',
          options: ['No, solo due caffè', 'Sì, una torta', 'Sì, un gelato', 'Non glielo chiedono'],
          why: '«Querem sobremesa?» «Não, só dois cafés e a conta.»',
        },
      ],
    ),
  ],
});
