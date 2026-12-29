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
  ],
};
