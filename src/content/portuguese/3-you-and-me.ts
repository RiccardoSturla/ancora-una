import { buildUnit, gap, lesson, order, reading, verbTable } from './build';

export const youAndMe = buildUnit({
  id: 'pt-you-and-me',
  title: 'Io e te',
  goal: 'Dire chi sei, come stai e fare domande',
  lessons: [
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
    lesson(
      'pt-voces',
      {
        title: 'Il voi è «vocês»',
        body: 'A più persone si dice «vocês», con il verbo di «eles»: «vocês são», «vocês têm». La forma antica «vós» resta in chiesa e in alcune zone del nord. Il possessivo però è «vosso»: «o vosso carro», la vostra macchina.',
        say: 'Vocês são italianos? O vosso carro.',
        hint: 'Voi siete, «vocês são»: usa sempre la forma di loro.',
      },
      [
        gap(
          'Di dove siete?',
          'De onde ___ vocês?',
          ['são', 'sois', 'somos', 'és'],
          '«Vocês» vuole la forma di «eles»: «são».',
        ),
        order(
          'Voi avete figli?',
          'Vocês têm filhos',
          ['tendes', 'tem'],
          '«Têm», con l’accento circonflesso, come «eles têm».',
        ),
        gap(
          'La vostra casa è bella',
          'A ___ casa é bonita',
          ['vossa', 'sua', 'nossa', 'vosso'],
          '«Vosso, vossa» è vostro, vostra.',
        ),
      ],
    ),
    verbTable(
      'estar',
      'stare, essere',
      'presente',
      'estou estás está estamos estão',
      'È come stai adesso, o dove si trova qualcosa che si sposta.',
    ),
    verbTable(
      'ter',
      'avere',
      'presente',
      'tenho tens tem temos têm',
      '«Tem» e «têm» si distinguono solo dall’accento.',
    ),
  ],
  words: `
a família | la famiglia | A minha [família] é grande. | La mia famiglia è grande.
o pai | il padre, il papà | O meu [pai] trabalha muito. | Mio padre lavora molto.
os pais | i genitori | Os meus [pais] moram em Itália. | I miei genitori abitano in Italia. | Non è «i paesi», che si dice «países».
o irmão | il fratello | Tenho um [irmão] mais novo. | Ho un fratello più giovane. | Plurale: «irmãos».
a irmã | la sorella | A minha [irmã] estuda medicina. | Mia sorella studia medicina.
o avô | il nonno | O meu [avô] tem oitenta anos. | Mio nonno ha ottant’anni. | La ô è chiusa. Con la ó aperta diventa la nonna.
a avó | la nonna | A minha [avó] cozinha muito bem. | Mia nonna cucina molto bene.
o tio | lo zio | O [tio] do Pedro é professor. | Lo zio di Pedro è professore.
a tia | la zia | A minha [tia] vive no Brasil. | Mia zia vive in Brasile.
o primo | il cugino | O meu [primo] é muito alto. | Mio cugino è molto alto.
o neto | il nipote (di nonni) | A avó tem um [neto]. | La nonna ha un nipote.
o sobrinho | il nipote (di zii) | O meu [sobrinho] tem dois anos. | Mio nipote ha due anni.
o marido | il marito | O [marido] da Ana é inglês. | Il marito di Ana è inglese.
o namorado | il fidanzato | O [namorado] dela é simpático. | Il suo fidanzato è simpatico.
o bebé | il neonato | O [bebé] está com sono. | Il neonato ha sonno.
o vizinho | il vicino di casa | O meu [vizinho] é francês. | Il mio vicino è francese.
casado | sposato | O meu irmão é [casado]. | Mio fratello è sposato.
solteiro | single, non sposato | Ele ainda é [solteiro]. = Ele é ainda solteiro. | Lui è ancora single.
alto | alto | O teu pai é muito [alto]. | Tuo padre è molto alto.
baixo | basso | O meu avô é [baixo]. | Mio nonno è basso.
magro | magro | O gato está muito [magro]. | Il gatto è molto magro.
gordo | grasso | O cão da Rita é [gordo]. | Il cane di Rita è grasso.
jovem | giovane | A tua mãe é muito [jovem]. | Tua madre è molto giovane.
simpático | simpatico | O vizinho é [simpático]. | Il vicino è simpatico.
inteligente | intelligente | A tua irmã é [inteligente]. | Tua sorella è intelligente.
divertido | divertente | O teu primo é [divertido]. | Tuo cugino è divertente.
cansado | stanco | Hoje estou muito [cansado]. | Oggi sono molto stanco.
contente | contento | A Rita está [contente]. | Rita è contenta.
triste | triste | Porque é que estás [triste]? | Perché sei triste?
doente | malato | O bebé está [doente]. | Il neonato è malato.
ocupado | occupato | Agora estou [ocupado]. | Adesso sono occupato.
pronto | pronto | O jantar está [pronto]. | La cena è pronta. | Da solo, «Pronto!» vuol dire «ecco, fatto». Al telefono si dice «Estou?».
meu | mio | O [meu] irmão chama-se João. | Mio fratello si chiama João. | Al femminile «minha».
teu | tuo | Este livro é [teu]? | Questo libro è tuo? | Al femminile «tua».
nosso | nostro | O [nosso] carro é velho. | La nostra automobile è vecchia.
quem | chi | [Quem] é aquela senhora? | Chi è quella signora?
onde | dove | [Onde] está o meu telemóvel? | Dov’è il mio cellulare?
quando | quando | [Quando] chegam os teus pais? | Quando arrivano i tuoi genitori?
como | come | [Como] se chama o bebé? | Come si chiama il neonato?
porque | perché | Não vou [porque] estou cansado. | Non vado perché sono stanco. | Nelle domande è «porque é que…?».
quantos | quanti | [Quantos] anos tens? | Quanti anni hai?
o que | che cosa | [O que] é isto? | Che cos’è questo?
qual | quale | [Qual] é a tua casa? | Qual è la tua casa?
com | con | Moro [com] os meus pais. | Abito con i miei genitori.
sem | senza | Ele veio [sem] a mulher. | È venuto senza la moglie.
`,
  readings: [
    reading(
      'pt-read-you-and-me',
      'La famiglia di Tiago',
      'O Tiago tem vinte anos e mora em Braga com os pais. O irmão dele é casado e vive no Porto. A avó tem oitenta anos e está um pouco doente, mas é muito divertida.',
      '«Os pais» sono i genitori. «O irmão dele» è suo fratello.',
      [
        {
          prompt: 'Con chi abita Tiago?',
          options: ['Con i genitori', 'Con il fratello', 'Con la nonna', 'Da solo'],
          why: '«Mora em Braga com os pais.» «Pais» sono i genitori.',
        },
        {
          prompt: 'Che cosa si dice della nonna?',
          options: ['È un po’ malata ma divertente', 'È stanca e triste', 'Vive a Porto', 'Ha sessant’anni'],
          why: '«Está um pouco doente», ma è «muito divertida».',
        },
      ],
    ),
  ],
});
