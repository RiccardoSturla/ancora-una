import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const parties = buildUnit({
  id: 'pt-parties',
  title: 'Feste e inviti',
  goal: 'Invitare, accettare, rifiutare e fare gli auguri',
  lessons: [
    lesson(
      'pt-with-me',
      {
        title: 'Con me: «comigo»',
        body: '«Com» si fonde con i pronomi: «comigo», «contigo», «connosco», con me, con te, con noi. «Consigo» è «con Lei», in modo formale. Per lui e lei resta diviso: «com ele», «com ela».',
        say: 'Vens comigo? Vou contigo.',
        hint: 'L’italiano antico diceva «meco» e «teco»: è la stessa idea.',
      },
      [
        gap(
          'Vieni con noi?',
          'Vens ___?',
          ['connosco', 'com nós', 'comigo', 'conosco'],
          '«Com» più «nós» fa «connosco», con due n.',
        ),
        gap(
          'Vado alla festa con te',
          'Vou à festa ___',
          ['contigo', 'com tu', 'com te', 'consigo'],
          '«Com» più «ti» fa «contigo».',
        ),
      ],
    ),
    lesson(
      'pt-invitations',
      {
        title: 'Invitare e rifiutare con garbo',
        body: 'Per invitare: «queres vir jantar?», «apetece-te um café?», ti va un caffè? Per accettare: «boa ideia!», «com todo o gosto». Per rifiutare: «gostava muito, mas não posso», «fica para a próxima».',
        say: 'Apetece-te um café? Boa ideia!',
        hint: '«Apetece-me» è mi va. «Fica para a próxima» è sarà per la prossima volta.',
      },
      [
        choice(
          'Un amico risponde «Fica para a próxima». Viene?',
          ['No, sarà per un’altra volta', 'Sì, arriva fra poco', 'Sì, ma resta poco', 'Non ha capito'],
          'È un modo gentile di rimandare.',
          'Fica para a próxima.',
        ),
        gap(
          'Ti va un gelato?',
          '___ um gelado?',
          ['Apetece-te', 'Gostas-te', 'Vai-te', 'Apetece-me'],
          '«Apetece-te» è ti va, per la voglia del momento.',
        ),
        order(
          'Mi piacerebbe molto ma non posso',
          'Gostava muito mas não posso',
          ['gosto', 'posse'],
          'Prima il desiderio, poi il rifiuto: suona gentile.',
        ),
      ],
    ),
    lesson(
      'pt-wishes',
      {
        title: 'Auguri per ogni occasione',
        body: '«Parabéns!» vale per compleanni e successi. «Feliz Natal», «Bom Ano», «Feliz Páscoa» per le feste. «Boa sorte» è buona fortuna, «saúde!» si dice per brindare e a chi starnutisce.',
        say: 'Parabéns! Muitas felicidades!',
        hint: 'Per il compleanno i portoghesi cantano «Parabéns a você».',
      },
      [
        choice(
          'Un collega ha appena avuto una promozione. Gli dici…',
          ['Parabéns!', 'As melhoras!', 'Boa viagem!', 'Bom apetite!'],
          '«Parabéns» vale per compleanni e congratulazioni.',
          'Parabéns!',
        ),
        choice(
          'Come brindi in Portogallo?',
          ['Saúde!', 'Parabéns!', 'Boa sorte!', 'Com licença!'],
          '«Saúde», salute, come in italiano. Si sente anche «tchim-tchim».',
          'Saúde!',
        ),
      ],
    ),
    verbTable(
      'saber',
      'sapere',
      'passato',
      'soube soubeste soube soubemos souberam',
      '«Soube que casaste»: ho saputo che ti sei sposato.',
    ),
    verbTable(
      'dar',
      'dare',
      'imperfetto',
      'dava davas dava dávamos davam',
      '«Dava jeito» è un’espressione utilissima: farebbe comodo.',
    ),
  ],
  words: `
o convite | l’invito | Obrigado pelo [convite]! | Grazie per l’invito!
o convidado | l’invitato | O último [convidado] saiu às duas. | L’ultimo invitato è uscito alle due.
o presente | il regalo | Abre o teu [presente]! | Apri il tuo regalo! | Si dice anche «a prenda».
o bolo de anos | la torta di compleanno | O [bolo de anos] tem dez velas. | La torta di compleanno ha dieci candeline.
a vela | la candela | Apaga a última [vela]. | Spegni l’ultima candela.
o casamento | il matrimonio | O [casamento] é em setembro. | Il matrimonio è a settembre.
a noiva | la sposa | A [noiva] chegou atrasada. | La sposa è arrivata in ritardo.
o noivo | lo sposo | O [noivo] estava nervoso. | Lo sposo era nervoso.
o Natal | il Natale | Passo o [Natal] com a família. | Passo il Natale con la famiglia.
a Páscoa | la Pasqua | Na [Páscoa] vamos à aldeia. | A Pasqua andiamo al paesino.
o Ano Novo | il Capodanno | Festejámos o [Ano Novo] na praia. | Abbiamo festeggiato il Capodanno in spiaggia.
o Carnaval | il Carnevale | No [Carnaval] há desfiles. | A Carnevale ci sono le sfilate.
o feriado | il giorno festivo | Amanhã é [feriado]. | Domani è festa. | Falso amico: le ferie sono «as férias».
os santos populares | le feste dei santi di giugno | Vamos aos [santos populares]? | Andiamo alle feste dei santi? | A Lisbona si mangiano sardine in strada.
o fogo de artifício | i fuochi d’artificio | O [fogo de artifício] é à meia-noite. | I fuochi d’artificio sono a mezzanotte.
a árvore de Natal | l’albero di Natale | Já fizeste a [árvore de Natal]? | Hai già fatto l’albero di Natale?
o copo de água | il bicchiere d’acqua, il pranzo di nozze | O [copo de água] é numa quinta. | Il pranzo di nozze è in una tenuta.
a música | la musica | A [música] está muito alta. | La musica è molto alta.
o ambiente | l’atmosfera, l’ambiente | O bar tem bom [ambiente]. | Il bar ha una bella atmosfera.
a conversa | la conversazione | Tivemos uma [conversa] longa. | Abbiamo avuto una lunga conversazione.
a ideia | l’idea | Tenho uma [ideia]! | Ho un’idea!
o gosto | il gusto, il piacere | Ela tem bom [gosto]. | Lei ha buon gusto.
o encontro | l’incontro, l’appuntamento | O [encontro] é às nove. | L’appuntamento è alle nove.
a companhia | la compagnia | Gosto da tua [companhia]. | Mi piace la tua compagnia.
o grupo | il gruppo | Somos um [grupo] de oito. | Siamo un gruppo di otto.
a piada | la battuta | Não percebi a [piada]. | Non ho capito la battuta.
os parabéns | gli auguri, le congratulazioni | Dá-lhe os [parabéns]! | Fagli gli auguri!
festejar | festeggiare | Vamos [festejar] em casa. | Festeggiamo a casa.
celebrar | celebrare | Vamos [celebrar] a tua vitória. | Celebriamo la tua vittoria.
fazer anos | compiere gli anni | A Rita vai [fazer anos]. | Rita sta per compiere gli anni.
aceitar | accettare | Tens de [aceitar] o convite. | Devi accettare l’invito.
recusar | rifiutare | Não posso [recusar]. | Non posso rifiutare.
combinar | mettersi d’accordo | Temos de [combinar] um jantar. | Dobbiamo organizzare una cena.
oferecer | regalare, offrire | Vou [oferecer] um livro à Ana. | Regalo un libro ad Ana.
agradecer | ringraziare | Quero [agradecer] a tua ajuda. | Voglio ringraziarti per l’aiuto.
apresentar | presentare | Vou [apresentar] a minha namorada. | Presento la mia fidanzata.
cumprimentar | salutare | Vai [cumprimentar] os teus tios. | Vai a salutare i tuoi zii.
conversar | chiacchierare | Ficámos a [conversar] até tarde. | Siamo rimasti a chiacchierare fino a tardi.
enfeitar | decorare | Vamos [enfeitar] a sala. | Decoriamo il soggiorno.
brindar | brindare | Vamos [brindar] aos noivos! | Brindiamo agli sposi!
embrulhar | incartare | Pode [embrulhar] o presente? | Può incartare il regalo?
livre | libero | Estás [livre] no sábado? | Sei libero sabato?
combinado | d’accordo, affare fatto | Às oito então, [combinado]! | Alle otto allora, d’accordo!
claro que sim | certo che sì | Se vou à festa? [Claro que sim]! | Se vengo alla festa? Certo che sì!
que pena | che peccato | Não podes vir? [Que pena]! | Non puoi venire? Che peccato!
boa ideia | buona idea | Jantar fora é uma [boa ideia]. | Cenare fuori è una buona idea.
boa sorte | buona fortuna | [Boa sorte] para o exame! | Buona fortuna per l’esame!
`,
  readings: [
    reading(
      'pt-read-parties',
      'L’invito',
      'Olá a todos! No próximo sábado faço trinta anos e vou festejar em casa dos meus pais, a partir das sete. Há comida e música, só falta trazerem boa disposição! Quem quiser pode ficar para dormir. Digam-me até quinta se vêm. Um beijinho, Inês',
      '«A partir das sete»: dalle sette in poi. «Até quinta»: entro giovedì.',
      [
        {
          prompt: 'Entro quando bisogna rispondere?',
          options: ['Entro giovedì', 'Entro sabato', 'Entro le sette', 'Non serve rispondere'],
          why: '«Digam-me até quinta se vêm.»',
        },
        {
          prompt: 'Dove si fa la festa?',
          options: ['A casa dei genitori di Inês', 'A casa di Inês', 'In un ristorante', 'In spiaggia'],
          why: '«Em casa dos meus pais»: «pais» sono i genitori.',
        },
      ],
    ),
  ],
});
