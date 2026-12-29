import type { Unit } from '../types';

export const pastAndTraps: Unit = {
  id: 'pt-past-and-traps',
  title: 'Ieri, e altre trappole',
  goal: 'Raccontare cosa è successo senza cadere nei falsi amici',
  concepts: [
    {
      id: 'pt-past-ar',
      lesson: {
        title: 'Un solo passato per tutto',
        body: '«Falei» vuol dire sia «parlai» sia «ho parlato». Falei, falaste, falou, falámos, falaram. Il passato con «avere» in portoghese c’è, ma indica una cosa che continua a ripetersi.',
        say: 'Ontem falei com a Ana.',
      },
      hint: 'Ei per io, ou per lui: falei, falou.',
      exercises: [
        {
          type: 'gap',
          prompt: 'Ieri ho comprato un libro',
          text: 'Ontem ___ um livro',
          options: ['comprei', 'compro', 'comprou', 'tenho comprado'],
          why: '«Comprou» è lui. «Tenho comprado» vorrebbe dire «ultimamente continuo a comprare».',
          say: 'Ontem comprei um livro.',
        },
        {
          type: 'gap',
          prompt: 'Lui ha lavorato ieri',
          text: 'Ele ___ ontem',
          options: ['trabalhou', 'trabalhei', 'trabalha', 'trabalho'],
          why: 'La terza persona finisce in «ou».',
          say: 'Ele trabalhou ontem.',
        },
        {
          type: 'order',
          prompt: 'Ho parlato con Ana',
          answer: 'Falei com a Ana',
          extra: ['Tenho', 'falado'],
          why: 'Una parola sola basta, e il nome vuole l’articolo.',
          say: 'Falei com a Ana.',
        },
      ],
    },
    {
      id: 'pt-past-er',
      lesson: {
        title: 'Ho mangiato, ho bevuto',
        body: 'I verbi in -er fanno: comi, comeste, comeu, comemos, comeram. Così «bebi» è ho bevuto e «ele bebeu» ha bevuto. Quelli in -ir sono simili: «parti», «ele partiu».',
        say: 'Já comi. Ele já comeu.',
      },
      hint: 'I per io, eu per lui: comi, comeu.',
      exercises: [
        {
          type: 'gap',
          prompt: 'Ho già mangiato, grazie',
          text: 'Já ___, obrigado',
          options: ['comi', 'como', 'comeu', 'comer'],
          why: '«Já» è già. «Comeu» è lui.',
          say: 'Já comi, obrigado.',
        },
        {
          type: 'choice',
          prompt: '«Já bebeste o café?» Cosa ti chiedono?',
          options: [
            'Se hai già bevuto il caffè',
            'Se vuoi un caffè',
            'Se lui ha bevuto il caffè',
            'Se bevi caffè di solito',
          ],
          why: 'Al passato il tu finisce in «ste», come il nostro «bevesti».',
          say: 'Já bebeste o café?',
        },
      ],
    },
    {
      id: 'pt-fui',
      lesson: {
        title: '«Fui»: sono andato o sono stato?',
        body: '«Ser» e «ir» hanno lo stesso passato: fui, foste, foi, fomos, foram. Decide il contesto. «Fui a Lisboa», sono andato a Lisbona. «Foi ótimo», è stato bellissimo.',
        say: 'Fui a Lisboa. Foi ótimo.',
      },
      hint: 'Se dopo c’è un luogo con «a» o «para», è andare.',
      exercises: [
        {
          type: 'choice',
          prompt: '«O jantar foi delicioso.» Che verbo è «foi»?',
          options: ['Essere', 'Andare', 'Fare', 'Finire'],
          why: 'La cena è stata deliziosa: qui è il passato di «ser».',
          say: 'O jantar foi delicioso.',
        },
        {
          type: 'gap',
          prompt: 'Ieri sono andato in spiaggia',
          text: 'Ontem ___ à praia',
          options: ['fui', 'foi', 'vou', 'era'],
          why: '«Fui» è io, «foi» è lui.',
          say: 'Ontem fui à praia.',
        },
        {
          type: 'order',
          prompt: 'Siamo andati a Porto in treno',
          answer: 'Fomos ao Porto de comboio',
          accept: ['Fomos de comboio ao Porto'],
          extra: ['foram', 'em'],
          why: 'Il mezzo di trasporto vuole «de»: de comboio, de carro.',
          say: 'Fomos ao Porto de comboio.',
        },
      ],
    },
    {
      id: 'pt-already-yet',
      lesson: {
        title: 'Già e non ancora',
        body: '«Já» è già, «ainda não» è non ancora. Alla domanda «Já foste a Sintra?» puoi rispondere «Já fui» oppure solo «Ainda não».',
        say: 'Já foste a Sintra? Ainda não.',
      },
      hint: '«Ainda» da solo vuol dire ancora: «Ainda estou aqui».',
      exercises: [
        {
          type: 'choice',
          prompt: '«Já comeste?» «Ainda não.» Cosa succede?',
          options: ['Non ha ancora mangiato', 'Ha già mangiato', 'Non mangia mai', 'Mangia di nuovo'],
          why: '«Ainda não» è «non ancora».',
          say: 'Ainda não.',
        },
        {
          type: 'order',
          prompt: 'Non ho ancora mangiato',
          answer: 'Ainda não comi',
          accept: ['Não comi ainda'],
          extra: ['Já', 'como'],
          why: '«Ainda não» va prima del verbo.',
          say: 'Ainda não comi.',
        },
      ],
    },
    {
      id: 'pt-push-pull',
      lesson: {
        title: 'La porta che ti farà fare brutta figura',
        body: 'Sulle porte leggerai «puxe» e «empurre». «Puxe» sembra «push», ma vuol dire tirare. Spingere è «empurrar».',
        say: 'Puxe. Empurre.',
      },
      hint: 'Puxe si legge «pusce», come push. Ma fai il contrario.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Sulla porta c’è scritto «PUXE». Cosa fai?',
          options: ['Tiri', 'Spingi', 'Bussi', 'Aspetti'],
          why: '«Puxar» è tirare, anche se somiglia a «push».',
          say: 'Puxe.',
        },
        {
          type: 'choice',
          prompt: 'E se c’è scritto «EMPURRE»?',
          options: ['Spingi', 'Tiri', 'Suoni', 'Cambi porta'],
          why: '«Empurrar» è spingere.',
          say: 'Empurre.',
        },
      ],
    },
    {
      id: 'pt-false-friends',
      lesson: {
        title: 'Caldo, salsa e birra',
        body: 'Tre trappole a tavola: «caldo» è il brodo, «salsa» è il prezzemolo e «birra» è un capriccio. Caldo si dice «quente», salsa «molho», birra «cerveja».',
        say: 'Um caldo verde bem quente.',
      },
      hint: 'Il «caldo verde» è una famosa zuppa di cavolo: un brodo verde.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Sul menù c’è «caldo verde». Cosa ordini?',
          options: ['Una zuppa di cavolo', 'Un tè verde', 'Un peperoncino', 'Un’insalata tiepida'],
          why: 'È un brodo con patate e cavolo tagliato sottile.',
          say: 'Caldo verde.',
        },
        {
          type: 'choice',
          prompt: '«O menino está a fazer uma birra.» Cosa fa il bambino?',
          options: ['Fa i capricci', 'Versa una birra', 'Fa merenda', 'Gioca'],
          why: '«Fazer uma birra» è fare i capricci.',
        },
        {
          type: 'gap',
          prompt: 'Il caffè è molto caldo',
          text: 'O café está muito ___',
          options: ['quente', 'caldo', 'calor', 'frio'],
          why: '«Caldo» è brodo, «calor» è il calore.',
          say: 'O café está muito quente.',
        },
      ],
    },
    {
      id: 'pt-more-traps',
      lesson: {
        title: 'Salire non è uscire',
        body: '«Sair» sembra «salire», ma è uscire. Salire si dice «subir», che non è subire. Scendere è «descer». Sull’autobus: «Vai sair?», scende qui?',
        say: 'Vai sair na próxima?',
      },
      hint: '«Saída» sui cartelli è l’uscita: ti ricorda «sair».',
      exercises: [
        {
          type: 'choice',
          prompt: 'In metropolitana leggi «SAÍDA». Dove porta?',
          options: ['All’uscita', 'Alle scale mobili in su', 'Al bagno', 'Alla biglietteria'],
          why: '«Saída» viene da «sair», uscire.',
          say: 'Saída.',
        },
        {
          type: 'gap',
          prompt: 'Saliamo a piedi al castello',
          text: '___ a pé ao castelo',
          options: ['Subimos', 'Saímos', 'Descemos', 'Salimos'],
          why: '«Saímos» è usciamo, «descemos» scendiamo.',
          say: 'Subimos a pé ao castelo.',
        },
      ],
    },
    {
      id: 'pt-saudade',
      lesson: {
        title: 'Saudade si dice al plurale',
        body: 'È la nostalgia di qualcuno o qualcosa che manca. Nella vita di tutti i giorni si usa spesso al plurale: «Tenho saudades tuas», mi manchi. Alla lettera, «ho nostalgie tue».',
        say: 'Tenho saudades tuas.',
      },
      hint: 'Il verbo è «ter»: la saudade si ha, non si prova.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Un’amica portoghese ti scrive «Tenho saudades tuas». Cosa vuole dirti?',
          options: ['Che le manchi', 'Che è arrabbiata', 'Che ti saluta', 'Che sta poco bene'],
          why: '«Ter saudades de» è sentire la mancanza di qualcuno.',
          say: 'Tenho saudades tuas.',
        },
        {
          type: 'order',
          prompt: 'Mi manca Lisbona',
          answer: 'Tenho saudades de Lisboa',
          extra: ['Me', 'falta'],
          why: 'Per i luoghi si usa «de», senza articolo per Lisbona.',
          say: 'Tenho saudades de Lisboa.',
        },
      ],
    },
  ],
};
