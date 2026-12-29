import type { MixTopic } from './types';

export const finance: MixTopic = {
  id: 'finance',
  name: 'Finanza e rischio',
  color: '#0a5a60',
  ink: '#ffffff',
  art: 'curves',
  mode: 'mix',
  concepts: [
    {
      id: 'fin-duration',
      lesson: {
        title: 'La duration in una riga',
        body: 'Se un’obbligazione ha duration modificata 7 e i tassi salgono di 1 punto, il prezzo scende di circa il 7%. È un’approssimazione lineare: buona per mosse piccole, meno per quelle grandi.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un’obbligazione ha duration 5 e i tassi salgono di 2 punti. Il prezzo fa circa…',
          options: ['−10%', '−5%', '−2,5%', '+10%'],
          why: 'Variazione ≈ −duration × variazione dei tassi = −5 × 2%.',
        },
      ],
    },
    {
      id: 'fin-convexity',
      lesson: {
        title: 'La convexity è dalla tua parte',
        body: 'Per un’obbligazione senza opzioni la curva prezzo-tasso è convessa. Se i tassi salgono perdi un po’ meno di quanto dice la duration, se scendono guadagni un po’ di più.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Due obbligazioni hanno la stessa duration. Con grandi mosse dei tassi, la più convessa…',
          options: [
            'va meglio in entrambe le direzioni',
            'va peggio se i tassi salgono',
            'si comporta allo stesso modo',
            'va meglio solo se i tassi scendono',
          ],
          why: 'Il termine di convexity è sempre positivo. Di solito però la paghi con un rendimento più basso.',
        },
      ],
    },
    {
      id: 'fin-value-at-risk',
      lesson: {
        title: 'Il VaR non dice quanto può andare male',
        body: 'Un VaR al 99% di 10 milioni dice che la perdita supera quella cifra nell’1% dei casi. Non dice di quanto. L’expected shortfall risponde proprio a questo: è la perdita media in quei casi peggiori.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quale misura usa Basilea per il modello interno sul rischio di mercato, dopo la FRTB?',
          options: ['Expected shortfall al 97,5%', 'VaR al 95%', 'VaR al 99,9%', 'Deviazione standard'],
          why: 'La FRTB ha sostituito il VaR con l’expected shortfall per i requisiti dei modelli interni.',
        },
      ],
    },
    {
      id: 'fin-rule-of-72',
      lesson: {
        title: 'La regola del 72',
        body: 'Per sapere in quanti anni raddoppia un capitale, dividi 72 per il tasso annuo. All’8% servono circa 9 anni. Funziona bene per tassi tra il 4 e il 12%.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un capitale rende il 6% annuo. In quanto tempo raddoppia?',
          options: ['Circa 12 anni', 'Circa 9 anni', 'Circa 16 anni', 'Circa 6 anni'],
          why: '72 / 6 = 12.',
        },
      ],
    },
    {
      id: 'fin-eve-and-nii',
      lesson: {
        title: 'EVE e NII guardano due orologi diversi',
        body: 'Nell’IRRBB l’EVE misura quanto cambia il valore economico del patrimonio se i tassi si muovono, su tutta la vita delle poste. L’NII misura l’effetto sul margine di interesse, di solito a un anno. Una banca può migliorare l’uno e peggiorare l’altro.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'I tassi si muovono. Quale misura dice l’effetto sugli utili di una banca nel prossimo anno?',
          options: ['NII', 'EVE', 'LCR', 'CET1'],
          why: 'L’EVE è una misura di valore, l’NII di reddito.',
        },
      ],
    },
    {
      id: 'fin-svb-run',
      lesson: {
        title: '42 miliardi in un giorno',
        body: 'Il 9 marzo 2023 i clienti di Silicon Valley Bank ritirarono circa 42 miliardi di dollari. La banca aveva molti titoli a lungo termine, svalutati dal rialzo dei tassi, e depositi in gran parte non assicurati. Chiuse il giorno dopo.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Quali due rischi si sommarono nel crollo di Silicon Valley Bank, nel 2023?',
          options: ['Tasso e liquidità', 'Credito e cambio', 'Operativo e modello', 'Cambio e liquidità'],
          why: 'Le perdite sui titoli sono diventate reali quando la banca ha dovuto venderli per pagare i ritiri.',
        },
      ],
    },
    {
      id: 'fin-loss-recovery',
      lesson: {
        title: 'Perdere il 50% richiede un +100%',
        body: 'Le perdite pesano più dei guadagni perché si riparte da una base più piccola. Da 100 a 50 è −50%, da 50 a 100 è +100%.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Un investimento perde il 20%. Quanto deve salire per tornare in pari?',
          options: ['+25%', '+20%', '+22%', '+40%'],
          why: 'Da 80 a 100 servono 20 su 80.',
        },
      ],
    },
    {
      id: 'fin-expected-loss',
      exercises: [
        {
          type: 'choice',
          prompt: 'Prestito da 1 milione, PD 2%, LGD 45%. Qual è la perdita attesa?',
          options: ['9.000', '20.000', '45.000', '90.000'],
          why: 'PD × LGD × EAD = 0,02 × 0,45 × 1.000.000.',
        },
      ],
    },
    {
      id: 'fin-put-call-parity',
      exercises: [
        {
          type: 'choice',
          prompt: 'Put-call parity, senza dividendi: C − P è uguale a…',
          options: ['S − K·e^(−rT)', 'K − S', 'S + K·e^(−rT)', 'S·e^(rT) − K²'],
          why: 'Comprare una call e vendere una put equivale a un acquisto a termine al prezzo K.',
        },
      ],
    },
    {
      id: 'fin-sharpe-ratio',
      exercises: [
        {
          type: 'choice',
          prompt: 'Rendimento 10%, tasso privo di rischio 2%, volatilità 16%. Lo Sharpe ratio è…',
          options: ['0,5', '0,63', '0,8', '2'],
          why: '(10 − 2) / 16 = 0,5.',
        },
      ],
    },
    {
      id: 'fin-two-heads',
      exercises: [
        {
          type: 'choice',
          prompt: 'Quanti lanci servono in media per vedere due teste di fila?',
          options: ['6', '4', '8', '5'],
          why: 'Classica da colloquio: E = 2 + 4 = 6. La sequenza testa-croce invece ne richiede in media 4.',
        },
      ],
    },
    {
      id: 'fin-daily-volatility',
      exercises: [
        {
          type: 'estimate',
          prompt: 'Un titolo ha volatilità annua del 16%. Quanto si muove in un giorno tipico?',
          answer: 1,
          min: 0,
          max: 5,
          step: 0.1,
          unit: '%',
          why: 'Si divide per √252, cioè circa 16. Per questo 16% annuo è circa 1% al giorno.',
        },
      ],
    },
  ],
};
