import type { MixTopic } from './types';

export const mentalMath: MixTopic = {
  id: 'mental-math',
  name: 'Calcolo rapido',
  color: '#ff9fcb',
  ink: '#2a0717',
  art: 'digits',
  sprint: true,
  mode: 'mix',
  concepts: [
    {
      id: 'math-times-eleven',
      lesson: {
        title: 'Moltiplicare per 11 senza carta',
        body: 'Con un numero di due cifre, somma le cifre e metti il risultato in mezzo. 11 × 53: 5 e 3 fanno 8, quindi 583. Se la somma supera 9, riporta 1 a sinistra: 11 × 78 = 858.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: '11 × 64 = ?',
          options: ['704', '644', '694', '714'],
          why: '6 + 4 = 10: metti 0 in mezzo e riporta 1. Viene 704.',
        },
      ],
    },
    {
      id: 'math-swap-percentages',
      lesson: {
        title: 'Le percentuali si possono girare',
        body: 'L’8% di 50 è uguale al 50% di 8, cioè 4. Vale sempre, perché a% di b e b% di a sono lo stesso prodotto. Scegli il verso più facile.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa il 16% di 25?',
          options: ['4', '3,2', '5', '4,5'],
          why: 'È il 25% di 16, cioè un quarto di 16.',
        },
      ],
    },
    {
      id: 'math-squares-ending-in-five',
      lesson: {
        title: 'I quadrati che finiscono per 5',
        body: 'Prendi la decina, moltiplicala per il numero successivo e aggiungi 25 in fondo. 35²: 3 × 4 = 12, quindi 1225.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: '75² = ?',
          options: ['5625', '4925', '5525', '5725'],
          why: '7 × 8 = 56, poi 25.',
        },
      ],
    },
    {
      id: 'math-subtract-forward',
      lesson: {
        title: 'Sottrarre andando avanti',
        body: 'Per 83 − 47 non togliere: sali da 47 a 83. Fino a 50 sono 3, fino a 83 sono altri 33. Totale 36. Evita quasi tutti i prestiti.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: '92 − 58 = ?',
          options: ['34', '36', '44', '32'],
          why: 'Da 58 a 60 sono 2, da 60 a 92 sono 32.',
        },
      ],
    },
    {
      id: 'math-times-five',
      lesson: {
        title: 'Per 5 è metà di per 10',
        body: 'Moltiplicare per 5 è come moltiplicare per 10 e dividere per 2. 5 × 46: la metà di 46 è 23, quindi 230. Con i dispari aggiungi 5 in fondo: 5 × 47 = 235.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 5 × 84?',
          options: ['420', '410', '440', '425'],
          why: 'La metà di 84 è 42, per 10 fa 420.',
        },
      ],
    },
    {
      id: 'math-times-twenty-five',
      lesson: {
        title: 'Per 25 è un quarto di 100',
        body: 'Per moltiplicare per 25 dividi per 4 e moltiplica per 100. 25 × 36: 36 diviso 4 fa 9, quindi 900. Allo stesso modo il 25% di 36 è 9.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 25 × 48?',
          options: ['1.200', '1.250', '1.100', '960'],
          why: '48 : 4 = 12, per 100 fa 1.200.',
        },
      ],
    },
    {
      id: 'math-double-half',
      lesson: {
        title: 'Raddoppia uno, dimezza l’altro',
        body: 'Il prodotto non cambia se dimezzi un numero e raddoppi l’altro. 16 × 35 diventa 8 × 70, cioè 560. Cerca il verso che crea una decina tonda.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 14 × 45?',
          options: ['630', '610', '540', '670'],
          why: '7 × 90 = 630.',
        },
      ],
    },
    {
      id: 'math-near-hundred',
      lesson: {
        title: 'Passa dal numero tondo',
        body: 'Per 7 × 98 calcola 7 × 100 = 700 e togli 7 × 2 = 14: fa 686. Vale per ogni numero vicino a uno tondo, come i prezzi che finiscono in 99.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 6 × 97?',
          options: ['582', '588', '594', '572'],
          why: '600 − 18 = 582.',
        },
      ],
    },
    {
      id: 'math-difference-of-squares',
      lesson: {
        title: 'Due numeri intorno a uno tondo',
        body: '19 × 21 sembra difficile, ma i due numeri stanno a 1 di distanza da 20: il prodotto è 20² − 1² = 399. Allo stesso modo 18 × 22 = 400 − 4 = 396.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 29 × 31?',
          options: ['899', '901', '889', '909'],
          why: '30² − 1 = 900 − 1.',
        },
      ],
    },
    {
      id: 'math-divide-by-five',
      lesson: {
        title: 'Dividere per 5 raddoppiando',
        body: 'Per dividere per 5 raddoppia e togli uno zero. 130 : 5: il doppio è 260, quindi 26. Se non c’è uno zero sposta la virgola: 43 : 5 = 8,6.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 215 : 5?',
          options: ['43', '45', '41', '53'],
          why: 'Il doppio di 215 è 430, diviso 10 fa 43.',
        },
      ],
    },
    {
      id: 'math-fifteen-percent',
      lesson: {
        title: 'Il 15% in due mosse',
        body: 'Trova il 10% spostando la virgola, poi aggiungi la metà. Il 15% di 60: 6 più 3 fa 9. Con lo stesso trucco il 5% è metà del 10%, e il 20% è il doppio.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto è il 15% di 80?',
          options: ['12', '15', '10', '8'],
          why: '8 + 4 = 12.',
        },
      ],
    },
    {
      id: 'math-stacked-discounts',
      lesson: {
        title: 'Due sconti non si sommano',
        body: 'Uno sconto del 20% e poi uno del 10% non fanno 30%. Il secondo si calcola sul prezzo già scontato: 100 diventa 80, poi 72. In tutto è il 28%, e l’ordine non conta.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Uno sconto del 50% e poi un altro del 20%: qual è lo sconto totale?',
          options: ['60%', '70%', '65%', '50%'],
          why: '100 diventa 50, poi 40.',
        },
      ],
    },
    {
      id: 'math-divisible-by-three',
      lesson: {
        title: 'Sapere se si divide per 3',
        body: 'Somma le cifre: se il risultato si divide per 3, si divide anche il numero. 474: 4 + 7 + 4 = 15, quindi sì. Con il 9 vale la stessa regola, e la somma deve essere un multiplo di 9.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale numero si divide per 3?',
          options: ['852', '853', '751', '934'],
          why: '8 + 5 + 2 = 15, che è un multiplo di 3.',
        },
      ],
    },
    {
      id: 'math-times-nine',
      lesson: {
        title: 'Per 9 è per 10 meno uno',
        body: '9 × 37: calcola 370 e togli 37, fa 333. Per togliere in fretta togli 40 e rimetti 3. Lo stesso vale per 99: moltiplica per 100 e togli il numero.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa 9 × 64?',
          options: ['576', '566', '586', '574'],
          why: '640 − 64 = 576.',
        },
      ],
    },
    {
      id: 'math-celsius-fahrenheit',
      lesson: {
        title: 'Da Fahrenheit a Celsius, a occhio',
        body: 'Togli 30 e dividi per 2: 80 °F sono circa 25 °C. Il valore esatto è 26,7, perché la regola giusta toglie 32 e moltiplica per 5/9. A temperature da meteo l’errore è di un paio di gradi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In un film dicono che fuori ci sono 90 °F. Che temperatura è, circa?',
          options: ['30 °C', '45 °C', '20 °C', '60 °C'],
          why: '(90 − 30) : 2 = 30. Il valore esatto è 32 °C.',
        },
      ],
    },
    {
      id: 'math-kmh-to-ms',
      lesson: {
        title: 'Quanti metri fai in un secondo',
        body: 'Per passare da km/h a m/s dividi per 3,6. A 90 km/h fai 25 metri al secondo. Guardare il telefono per 2 secondi a quella velocità vuol dire guidare 50 metri senza vedere.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'A 72 km/h, quanti metri fai in un secondo?',
          options: ['20', '72', '36', '12'],
          why: '72 : 3,6 = 20.',
        },
      ],
    },
    {
      id: 'math-gauss-sum',
      lesson: {
        title: 'Sommare da 1 a 100 in un attimo',
        body: 'Accoppia il primo e l’ultimo: 1 + 100, 2 + 99, 3 + 98. Sono 50 coppie da 101, quindi 5.050. In generale la somma dei primi n numeri è n × (n + 1) : 2. Si racconta che Gauss lo scoprì da bambino.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto fa la somma dei numeri da 1 a 20?',
          options: ['210', '200', '190', '220'],
          why: '20 × 21 : 2 = 210.',
        },
      ],
    },
    {
      id: 'math-powers-of-two',
      lesson: {
        title: 'Mille è quasi 2 alla 10',
        body: '2¹⁰ fa 1.024, quasi mille. Così 2²⁰ è circa un milione e 2³⁰ circa un miliardo. Se pieghi un foglio 10 volte, in teoria hai circa mille strati.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanto vale, circa, 2²⁰?',
          options: ['Un milione', 'Un miliardo', 'Duecentomila', 'Mille'],
          why: '1.024 × 1.024 è poco più di un milione.',
        },
      ],
    },
  ],
};
