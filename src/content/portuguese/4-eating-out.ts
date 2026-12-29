import type { Unit } from '../types';

export const eatingOut: Unit = {
  id: 'pt-eating-out',
  title: 'Al bar e al ristorante',
  goal: 'Ordinare, chiedere il conto e non farti portare un asino',
  concepts: [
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
  ],
};
