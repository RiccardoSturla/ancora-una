import type { Unit } from '../types';

export const numbersAndTime: Unit = {
  id: 'pt-numbers-and-time',
  title: 'Numeri, giorni e ore',
  goal: 'Capire prezzi, orari e appuntamenti',
  concepts: [
    {
      id: 'pt-one-to-ten',
      lesson: {
        title: 'Da uno a dieci',
        body: 'Um, dois, três, quatro, cinco, seis, sete, oito, nove, dez. Attento al 6 e al 7: «seis» e «sete» si somigliano. Al telefono, soprattutto in Brasile, il 6 può diventare «meia», cioè mezza dozzina.',
        say: 'Um, dois, três, quatro, cinco, seis, sete, oito, nove, dez.',
      },
      hint: '«Seis» ha la i di «sei», «sete» la t di «sette».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Il binario è il «sete». Dove vai?',
          options: ['Al 7', 'Al 6', 'Al 17', 'Al 16'],
          why: '«Sete» è sette, «seis» è sei.',
          say: 'Sete.',
        },
        {
          type: 'gap',
          prompt: 'Quattro, cinque, sei, sette',
          text: 'Quatro, cinco, ___, sete',
          options: ['seis', 'sês', 'dez', 'sexta'],
          why: '«Sexta» invece è il venerdì.',
          say: 'Quatro, cinco, seis, sete.',
        },
      ],
    },
    {
      id: 'pt-two-genders',
      lesson: {
        title: 'Anche il due ha un genere',
        body: 'Uno e due cambiano con il nome: «um café», «uma água», ma anche «dois cafés» e «duas águas». Dal tre in poi non cambia più nulla fino alle centinaia.',
        say: 'Dois cafés e duas águas.',
      },
      hint: 'Guarda il nome: se è femminile, serve «duas».',
      exercises: [
        {
          type: 'gap',
          prompt: 'Due birre, per favore',
          text: '___ cervejas, por favor',
          options: ['Duas', 'Dois', 'Dos', 'Due'],
          why: '«Cerveja» è femminile. «Birra» invece in portoghese è un capriccio.',
          say: 'Duas cervejas, por favor.',
        },
        {
          type: 'order',
          prompt: 'Due caffè e due acque',
          answer: 'Dois cafés e duas águas',
          accept: ['Duas águas e dois cafés'],
          extra: ['dos', 'água'],
          why: '«Café» è maschile, «água» è femminile.',
          say: 'Dois cafés e duas águas.',
        },
      ],
    },
    {
      id: 'pt-teens',
      lesson: {
        title: 'Dal sedici si ricomincia a sommare',
        body: 'Onze, doze, treze, catorze, quinze. Poi diventa «dieci e sei»: dezasseis, dezassete, dezoito, dezanove. Venti è «vinte», ventuno «vinte e um». In Brasile si scrive «dezesseis», con la e.',
        say: 'Dezasseis, dezassete, dezoito, dezanove, vinte.',
      },
      hint: 'Dentro «dezasseis» c’è proprio dez, a, seis.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Ti dicono «quinze euros». Quanto paghi?',
          options: ['15 euro', '5 euro', '50 euro', '14 euro'],
          why: '14 è «catorze», 50 è «cinquenta».',
          say: 'Quinze euros.',
        },
        {
          type: 'choice',
          prompt: 'Come si dice 17 in Portogallo?',
          options: ['dezassete', 'setenta', 'dezasseis', 'sete e dez'],
          why: '«Setenta» è 70.',
          say: 'Dezassete.',
        },
        {
          type: 'gap',
          prompt: 'Ho ventidue anni',
          text: 'Tenho vinte ___ dois anos',
          options: ['e', 'a', 'de', 'com'],
          why: 'Tra decine e unità ci vuole sempre «e». Gli anni si «hanno», come in italiano.',
          say: 'Tenho vinte e dois anos.',
        },
      ],
    },
    {
      id: 'pt-weekdays',
      lesson: {
        title: 'Il lunedì è la «seconda fiera»',
        body: 'I giorni feriali sono numerati: segunda-feira è lunedì, poi terça, quarta, quinta e sexta-feira. Il conto parte dalla domenica, «domingo», che è il primo giorno. Il sabato è «sábado».',
        say: 'Segunda-feira, terça-feira, quarta-feira.',
      },
      hint: 'Togli uno: «quinta» è il quarto giorno lavorativo, giovedì.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Che giorno è «quinta-feira»?',
          options: ['Giovedì', 'Venerdì', 'Mercoledì', 'Martedì'],
          why: 'Domenica è il primo, quindi il quinto è giovedì.',
          say: 'Quinta-feira.',
        },
        {
          type: 'choice',
          prompt: 'Il museo è chiuso il lunedì. Cosa c’è scritto?',
          options: [
            'Fechado à segunda-feira',
            'Fechado à terça-feira',
            'Fechado ao domingo',
            'Aberto à segunda-feira',
          ],
          why: '«Fechado» è chiuso, «aberto» è aperto.',
        },
        {
          type: 'gap',
          prompt: 'A venerdì!',
          text: 'Até ___!',
          options: ['sexta', 'quinta', 'seis', 'sábado'],
          why: 'Nel parlato «feira» spesso cade: «até sexta».',
          say: 'Até sexta!',
        },
      ],
    },
    {
      id: 'pt-yesterday-today',
      lesson: {
        title: 'Ieri, oggi, domani',
        body: 'Ontem è ieri, hoje è oggi, amanhã è domani. «Amanhã» contiene «manhã», mattina, come il nostro «domattina». «Ontem à noite» è ieri sera.',
        say: 'Ontem, hoje, amanhã.',
      },
      hint: 'In «amanhã» trovi «manhã»: domani è la prossima mattina.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Il negoziante dice «Só amanhã». Cosa fai?',
          options: ['Torni domani', 'Torni stasera', 'Aspetti un’ora', 'Paghi subito'],
          why: '«Só» è «solo», «amanhã» è domani.',
          say: 'Só amanhã.',
        },
        {
          type: 'gap',
          prompt: 'Oggi è martedì',
          text: '___ é terça-feira',
          options: ['Hoje', 'Ontem', 'Amanhã', 'Agora'],
          why: '«Agora» è adesso.',
          say: 'Hoje é terça-feira.',
        },
      ],
    },
    {
      id: 'pt-clock',
      lesson: {
        title: 'Che ore sono?',
        body: '«Que horas são?» Si risponde «são três e meia», sono le tre e mezza, senza articolo. Per l’una e per mezzogiorno il verbo è al singolare: «é uma hora», «é meio-dia».',
        say: 'Que horas são? São três e meia.',
      },
      hint: 'Dove in italiano dici «alle», in portoghese dici «às»: «às oito».',
      exercises: [
        {
          type: 'choice',
          prompt: '«São nove e meia.» Che ore sono?',
          options: ['Le 9:30', 'Le 9:15', 'Le 8:30', 'Le 19:00'],
          why: '«Meia» è mezza. Un quarto è «um quarto».',
          say: 'São nove e meia.',
        },
        {
          type: 'gap',
          prompt: 'È l’una',
          text: '___ uma hora',
          options: ['É', 'São', 'Está', 'Às'],
          why: 'Una sola ora, quindi singolare.',
          say: 'É uma hora.',
        },
        {
          type: 'order',
          prompt: 'La cena è alle otto',
          answer: 'O jantar é às oito',
          extra: ['são', 'as'],
          why: '«Às» è «a» più «as»: alle.',
          say: 'O jantar é às oito.',
        },
      ],
    },
    {
      id: 'pt-price',
      lesson: {
        title: 'Quanto costa?',
        body: '«Quanto custa?» per una cosa, «quanto custam?» per più cose. Per il totale si sente spesso «quanto é?». «Isto» è una cosa vicina a te, «isso» vicina a chi ascolta.',
        say: 'Quanto custa isto?',
      },
      hint: 'Come in italiano: costa e costano, custa e custam.',
      exercises: [
        {
          type: 'order',
          prompt: 'Quanto costa questo?',
          answer: 'Quanto custa isto',
          extra: ['quando', 'esta'],
          why: '«Isto» indica una cosa vicina a chi parla.',
          say: 'Quanto custa isto?',
        },
        {
          type: 'gap',
          prompt: 'Quanto costano i biglietti?',
          text: 'Quanto ___ os bilhetes?',
          options: ['custam', 'custa', 'custas', 'custar'],
          why: 'La terza persona plurale finisce in m.',
          say: 'Quanto custam os bilhetes?',
        },
      ],
    },
  ],
};
