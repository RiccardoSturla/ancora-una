import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const opinions = buildUnit({
  id: 'pt-opinions',
  title: 'Paragoni e opinioni',
  goal: 'Confrontare le cose e dire come la pensi',
  lessons: [
    lesson(
      'pt-comparatives',
      {
        title: 'Più grande «do que»',
        body: 'Per confrontare: «mais… do que», «menos… do que». «O Porto é mais pequeno do que Lisboa.» Per l’uguaglianza: «tão alto como», alto come, e «tanto… como» con i nomi.',
        say: 'O Porto é mais pequeno do que Lisboa.',
        hint: 'Il nostro «di» o «che» dei paragoni è sempre «do que».',
      },
      [
        gap(
          'Il treno è più veloce dell’autobus',
          'O comboio é mais rápido ___ o autocarro',
          ['do que', 'de', 'que de', 'como'],
          'Nei paragoni: «mais… do que».',
        ),
        gap(
          'Sono alto come mio padre',
          'Sou ___ alto como o meu pai',
          ['tão', 'tanto', 'mais', 'muito'],
          'Uguaglianza con un aggettivo: «tão… como».',
        ),
        order(
          'Questo vino è meno caro',
          'Este vinho é menos caro',
          ['mais', 'do'],
          '«Menos» più l’aggettivo.',
        ),
      ],
    ),
    lesson(
      'pt-irregular-comparatives',
      {
        title: 'Migliore, peggiore, maggiore',
        body: '«Bom» fa «melhor», «mau» fa «pior», «grande» fa «maior». Mai «mais bom» o «mais grande». «Mais pequeno» invece in Portogallo si dice, e «menor» è più raro.',
        say: 'Melhor, pior, maior, mais pequeno.',
        hint: 'Bom, melhor. Mau, pior. Grande, maior.',
      },
      [
        gap(
          'La mia casa è più grande della tua',
          'A minha casa é ___ do que a tua',
          ['maior', 'mais grande', 'melhor', 'grande'],
          '«Mais grande» non si dice: «maior».',
        ),
        gap(
          'Questa torta è più buona',
          'Este bolo é ___',
          ['melhor', 'mais bom', 'mais bem', 'ótimo'],
          '«Mais bom» non si dice: «melhor».',
        ),
        gap(
          'Oggi sto peggio',
          'Hoje estou ___',
          ['pior', 'mais mau', 'mais mal', 'maior'],
          '«Pior» vale per peggiore e per peggio.',
        ),
      ],
    ),
    lesson(
      'pt-superlatives',
      {
        title: 'Il più bello, bellissimo',
        body: '«O mais bonito» è il più bello: «é a cidade mais bonita do país». Per «-issimo» c’è «-íssimo»: «caríssimo», «lindíssimo». Irregolari: «ótimo», «péssimo». Nel parlato basta «muito».',
        say: 'É a cidade mais bonita do país.',
        hint: '«O melhor de todos»: il migliore di tutti.',
      },
      [
        order(
          'È la spiaggia più bella del Portogallo',
          'É a praia mais bonita de Portugal',
          ['do', 'que'],
          '«Portugal» non vuole l’articolo: «de Portugal».',
        ),
        gap(
          'Il ristorante era pessimo',
          'O restaurante era ___',
          ['péssimo', 'pioríssimo', 'mauíssimo', 'pior'],
          '«Mau» ha il superlativo irregolare «péssimo».',
        ),
      ],
    ),
    lesson(
      'pt-opinion',
      {
        title: '«Acho que sim»',
        body: '«Acho que» è il modo normale di dare un’opinione: «acho que é caro», penso che sia caro. Niente congiuntivo, a differenza dell’italiano. «Acho que sim», credo di sì; «acho que não», credo di no.',
        say: 'Acho que é caro. Acho que sim.',
        hint: '«Achar» è anche trovare: «io trovo che sia caro».',
      },
      [
        gap(
          'Penso che sia una buona idea',
          'Acho que ___ uma boa ideia',
          ['é', 'seja', 'ser', 'está'],
          'Dopo «acho que» si usa l’indicativo.',
        ),
        choice(
          '«Achas que vai chover?» «Acho que não.» Che cosa pensa?',
          ['Che non pioverà', 'Che pioverà', 'Non lo sa', 'Che sta già piovendo'],
          '«Acho que não»: credo di no.',
          'Acho que não.',
        ),
      ],
    ),
    verbTable(
      'perder',
      'perdere',
      'presente',
      'perco perdes perde perdemos perdem',
      'Con «eu» la d diventa c: «perco sempre as chaves».',
    ),
  ],
  words: `
a opinião | l’opinione | Qual é a tua [opinião]? | Qual è la tua opinione?
a diferença | la differenza | Há uma grande [diferença]. | C’è una grande differenza.
a vantagem | il vantaggio | A [vantagem] é o preço. | Il vantaggio è il prezzo.
a desvantagem | lo svantaggio | A única [desvantagem] é o barulho. | L’unico svantaggio è il rumore.
a qualidade | la qualità | A [qualidade] é ótima. | La qualità è ottima.
o defeito | il difetto | Todos temos um [defeito]. | Tutti abbiamo un difetto.
o exemplo | l’esempio | Dá-me um [exemplo]. | Dammi un esempio.
o motivo | il motivo | Não sei o [motivo]. | Non so il motivo.
o conselho | il consiglio | Preciso de um [conselho]. | Mi serve un consiglio.
a escolha | la scelta | Fizeste uma boa [escolha]. | Hai fatto una buona scelta.
a maioria | la maggioranza | A [maioria] prefere o verão. | La maggioranza preferisce l’estate.
a metade | la metà | Só li [metade] do livro. | Ho letto solo metà del libro.
o resto | il resto, ciò che rimane | O [resto] fica para amanhã. | Il resto lo teniamo per domani. | Il resto in denaro è «o troco».
o lado | il lato | Fica do outro [lado] do rio. | È dall’altro lato del fiume.
o tipo | il tipo, il genere | Não gosto deste [tipo] de filmes. | Non mi piace questo genere di film.
a maneira | il modo | É a melhor [maneira] de aprender. | È il modo migliore di imparare.
melhor | migliore, meglio | Este café é [melhor]. | Questo caffè è migliore.
pior | peggiore, peggio | O trânsito está [pior]. | Il traffico è peggiorato.
maior | maggiore, più grande | O meu quarto é [maior]. | La mia camera è più grande.
ótimo | ottimo | O jantar estava [ótimo]. | La cena era ottima.
péssimo | pessimo | O serviço foi [péssimo]. | Il servizio è stato pessimo.
igual | uguale | O teu casaco é [igual] ao meu. | La tua giacca è uguale alla mia.
único | unico | És o [único] que me percebe. | Sei l’unico che mi capisce.
útil | utile | O teu conselho foi [útil]. | Il tuo consiglio è stato utile.
inútil | inutile | Este mapa é [inútil]. | Questa mappa è inutile.
simples | semplice | A resposta é [simples]. | La risposta è semplice. | Uguale al singolare e al plurale.
complicado | complicato | O jogo é muito [complicado]. | Il gioco è molto complicato.
possível | possibile | Acho que é [possível]. | Penso che sia possibile.
impossível | impossibile | Isso é [impossível]! | È impossibile!
necessário | necessario | Não é [necessário] reservar. | Non è necessario prenotare.
normal | normale | É [normal] ter dúvidas. | È normale avere dubbi.
raro | raro | Este animal é muito [raro]. | Questo animale è molto raro.
verdadeiro | vero, autentico | É um [verdadeiro] amigo. | È un vero amico.
falso | falso | O documento era [falso]. | Il documento era falso.
achar | pensare, trovare | Podes [achar] que é caro. | Puoi pensare che sia caro.
concordar | essere d’accordo | Tenho de [concordar] contigo. | Devo darti ragione.
discutir | discutere, litigare | Não quero [discutir] contigo. | Non voglio litigare con te.
decidir | decidere | Tens de [decidir] hoje. | Devi decidere oggi.
comparar | confrontare | Vamos [comparar] os preços. | Confrontiamo i prezzi.
aconselhar | consigliare | Pode [aconselhar] um vinho? | Può consigliare un vino?
depender | dipendere | Tudo vai [depender] do tempo. | Tutto dipenderà dal tempo.
valer a pena | valere la pena | Vai [valer a pena] esperar. | Varrà la pena aspettare.
na minha opinião | secondo me | [Na minha opinião], é caro. | Secondo me è caro.
de acordo | d’accordo | Não estou [de acordo] contigo. | Non sono d’accordo con te.
pelo menos | almeno | Fica [pelo menos] uma hora. | Resta almeno un’ora.
talvez | forse | [Talvez] amanhã. | Forse domani.
com certeza | certamente | Ele vem [com certeza]. | Lui viene di sicuro.
por exemplo | per esempio | Podemos ir, [por exemplo], a Évora. | Possiamo andare, per esempio, a Évora.
terrível | terribile | O tempo está [terrível]. | Il tempo è terribile.
`,
  readings: [
    reading(
      'pt-read-opinions',
      'Lisbona o Porto?',
      '— Qual achas melhor, Lisboa ou o Porto?\n— Lisboa é maior e tem mais sol. Mas acho que o Porto é mais bonito e menos caro.\n— Não concordo! E a comida?\n— Nisso, o Porto ganha. As pessoas lá também são mais simpáticas.\n— Dizes isso porque nasceste lá!',
      '«Nisso»: in questo. «Nasceste lá»: ci sei nato.',
      [
        {
          prompt: 'Qual è un vantaggio di Lisbona, secondo chi risponde?',
          options: ['C’è più sole', 'È meno cara', 'Si mangia meglio', 'La gente è più simpatica'],
          why: '«Lisboa é maior e tem mais sol.»',
        },
        {
          prompt: 'Perché l’opinione potrebbe non essere obiettiva?',
          options: ['È nato a Porto', 'Non è mai stato a Lisbona', 'Lavora a Porto', 'Non gli piace il sole'],
          why: '«Dizes isso porque nasceste lá!»',
        },
      ],
    ),
  ],
});
