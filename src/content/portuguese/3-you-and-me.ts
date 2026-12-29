import type { Unit } from '../types';

export const youAndMe: Unit = {
  id: 'pt-you-and-me',
  title: 'Io e te',
  goal: 'Dire chi sei, come stai e fare domande',
  concepts: [
    {
      id: 'pt-ser',
      lesson: {
        title: '«Ser» è quello che sei',
        body: 'Per identità, origine e professione si usa «ser»: eu sou, tu és, ele é, nós somos, eles são. «Sou de Milão», sono di Milano. «Sou médico», sono medico.',
        say: 'Eu sou de Milão.',
      },
      hint: 'Se la risposta non cambia da qui a domani, di solito è «ser».',
      exercises: [
        {
          type: 'gap',
          prompt: 'Sono di Milano',
          text: 'Eu ___ de Milão',
          options: ['sou', 'estou', 'tenho', 'fico'],
          why: 'L’origine ti definisce, quindi «ser»: eu sou.',
          say: 'Eu sou de Milão.',
        },
        {
          type: 'gap',
          prompt: 'Noi siamo italiani',
          text: 'Nós ___ italianos',
          options: ['somos', 'são', 'estamos', 'sou'],
          why: '«Nós somos», «eles são».',
          say: 'Nós somos italianos.',
        },
        {
          type: 'order',
          prompt: 'Loro sono di Porto',
          answer: 'Eles são do Porto',
          extra: ['estão', 'de'],
          why: 'Porto vuole l’articolo: «o Porto», quindi «do Porto». Lisbona invece no: «de Lisboa».',
          say: 'Eles são do Porto.',
        },
      ],
    },
    {
      id: 'pt-estar',
      lesson: {
        title: '«Estar» è come stai adesso',
        body: 'Per stati passeggeri si usa «estar»: eu estou, tu estás, ele está, nós estamos, eles estão. «Estou cansado», sono stanco. L’italiano usa «essere» in entrambi i casi, il portoghese no.',
        say: 'Estou cansado.',
      },
      hint: 'Se puoi aggiungere «in questo momento», è «estar».',
      exercises: [
        {
          type: 'gap',
          prompt: 'Sono stanco',
          text: 'Eu ___ cansado',
          options: ['estou', 'sou', 'tenho', 'é'],
          why: 'La stanchezza passa: «estar».',
          say: 'Estou cansado.',
        },
        {
          type: 'choice',
          prompt: 'Che differenza c’è tra «é bonita» e «está bonita»?',
          options: [
            'La prima è sempre bella, la seconda lo è oggi',
            'Nessuna',
            'La seconda è più formale',
            'La prima è una domanda',
          ],
          why: '«Ser» descrive, «estar» fotografa il momento.',
        },
        {
          type: 'mistake',
          prompt: '«La zuppa è fredda.» Quale parola è sbagliata?',
          sentence: 'A sopa é fria',
          wrong: 'é',
          fix: 'está',
          why: 'La zuppa è fredda adesso, quindi «está fria». Un gazpacho invece «é frio», perché è un piatto freddo.',
          say: 'A sopa está fria.',
        },
      ],
    },
    {
      id: 'pt-negation',
      lesson: {
        title: 'Per negare basta un «não»',
        body: '«Não» vuol dire sia «no» sia «non», e va subito prima del verbo. Per questo spesso lo senti due volte: «Não, não sou português».',
        say: 'Não, não sou português.',
      },
      hint: 'Il primo «não» risponde, il secondo nega il verbo.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Come dici «No, non sono stanco»?',
          options: [
            'Não, não estou cansado',
            'Não, estou não cansado',
            'Non, não sou cansado',
            'Não, no estou cansado',
          ],
          why: 'Un «não» per rispondere e uno davanti al verbo.',
          say: 'Não, não estou cansado.',
        },
        {
          type: 'order',
          prompt: 'Non parlo portoghese',
          answer: 'Não falo português',
          extra: ['fala', 'sou'],
          why: '«Falo» è «io parlo». Il soggetto «eu» si può lasciare fuori.',
          say: 'Não falo português.',
        },
      ],
    },
    {
      id: 'pt-tu-voce',
      lesson: {
        title: 'In Portogallo «você» può suonare brusco',
        body: 'Con amici e coetanei si usa «tu». Con gli altri spesso si evita «você», che può sembrare freddo, e si usa il nome o il titolo con la terza persona: «A senhora quer um café?». In Brasile «você» è normalissimo.',
        say: 'A senhora quer um café?',
      },
      hint: 'È come parlare a qualcuno in terza persona: «La signora vuole un caffè?».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Vuoi offrire un caffè a una signora anziana a Lisbona. Come lo chiedi?',
          options: [
            'A senhora quer um café?',
            'Tu queres um café?',
            'Você, um café?',
            'Queres café, senhora?',
          ],
          why: 'Titolo e terza persona: è la forma più gentile.',
          say: 'A senhora quer um café?',
        },
        {
          type: 'gap',
          prompt: 'Rui, tu sei di qui?',
          text: 'Rui, tu ___ de cá?',
          options: ['és', 'é', 'está', 'são'],
          why: 'Con «tu» il verbo finisce quasi sempre in s: és, estás, falas.',
          say: 'Rui, tu és de cá?',
        },
      ],
    },
    {
      id: 'pt-questions',
      lesson: {
        title: 'Le parole per fare domande',
        body: 'Quem è chi, o que è cosa, onde è dove, quando è quando, porquê è perché. Per una domanda da sì o no basta alzare la voce, come in italiano: «Falas inglês?».',
        say: 'Quem é? Onde é? Quando é?',
      },
      hint: 'Onde assomiglia a «donde», quem a «chi» detto alla latina.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Ti chiedono «Onde moras?». Cosa vogliono sapere?',
          options: ['Dove abiti', 'Quando parti', 'Chi sei', 'Perché sei qui'],
          why: '«Morar» è abitare, come «dimorare».',
          say: 'Onde moras?',
        },
        {
          type: 'gap',
          prompt: 'Chi è lui?',
          text: '___ é ele?',
          options: ['Quem', 'Onde', 'Quando', 'O que'],
          why: '«Quem» si usa solo per le persone.',
          say: 'Quem é ele?',
        },
        {
          type: 'order',
          prompt: 'Cosa vuoi mangiare?',
          answer: 'O que queres comer',
          extra: ['Quem', 'comes'],
          why: '«O que» è «che cosa». Dopo «queres» il verbo resta all’infinito.',
          say: 'O que queres comer?',
        },
      ],
    },
    {
      id: 'pt-name-article',
      lesson: {
        title: 'Il Pedro e la Ana',
        body: 'In Portogallo davanti ai nomi di persona si mette quasi sempre l’articolo: «o Pedro», «a Ana». Non è dialetto, è la norma nel parlato. Gli articoli sono «o» e «a», al plurale «os» e «as».',
        say: 'O Pedro é meu amigo.',
      },
      hint: 'Sono «lo» e «la» che hanno perso la l.',
      exercises: [
        {
          type: 'gap',
          prompt: 'Ana è mia amica',
          text: '___ Ana é minha amiga',
          options: ['A', 'O', 'As', 'Um'],
          why: 'Ana è femminile: «a Ana».',
          say: 'A Ana é minha amiga.',
        },
        {
          type: 'gap',
          prompt: 'Gli amici di Rui',
          text: '___ amigos do Rui',
          options: ['Os', 'As', 'O', 'I'],
          why: 'Maschile plurale: «os». E «do Rui» è «de» più «o».',
          say: 'Os amigos do Rui.',
        },
      ],
    },
  ],
};
