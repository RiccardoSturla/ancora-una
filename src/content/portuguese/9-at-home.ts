import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const atHome = buildUnit({
  id: 'pt-at-home',
  title: 'La casa',
  goal: 'Descrivere casa tua e dire dove sono le cose',
  lessons: [
    lesson(
      'pt-ha',
      {
        title: '«Há» vale per c’è e ci sono',
        body: '«Há» non cambia mai: «há uma mesa», c’è un tavolo, e «há duas mesas», ci sono due tavoli. Per dire dove si trova una cosa precisa usi «estar»: «a mesa está na cozinha».',
        say: 'Há uma mesa. Há duas mesas.',
        hint: 'Una parola sola per singolare e plurale: «há». La h è muta.',
      },
      [
        gap(
          'Ci sono due camere',
          '___ dois quartos',
          ['Há', 'São', 'Hão', 'Estão'],
          '«Há» resta uguale anche al plurale.',
        ),
        gap(
          'Le chiavi sono sul tavolo',
          'As chaves ___ na mesa',
          ['estão', 'há', 'são', 'têm'],
          'Di una cosa precisa dici dove sta: «estar».',
        ),
        order(
          'C’è un gatto in giardino',
          'Há um gato no jardim',
          ['está', 'na'],
          '«Há» presenta qualcosa di nuovo.',
          ['No jardim há um gato'],
        ),
      ],
    ),
    lesson(
      'pt-where-things-are',
      {
        title: 'Sopra, sotto, dentro',
        body: '«Em cima de» sopra, «debaixo de» sotto, «dentro de» dentro, «ao lado de» accanto, «atrás de» dietro, «à frente de» davanti. Il «de» si fonde con l’articolo: «debaixo da cama», sotto il letto.',
        say: 'Debaixo da cama. Em cima da mesa.',
        hint: 'Tutte finiscono con «de», che diventa «do» o «da».',
      },
      [
        gap(
          'Il gatto è sotto il letto',
          'O gato está ___ da cama',
          ['debaixo', 'em cima', 'dentro', 'ao lado'],
          '«Debaixo de» è sotto.',
        ),
        gap(
          'Il libro è sopra il divano',
          'O livro está em cima ___ sofá',
          ['do', 'da', 'no', 'de'],
          '«De» più «o» fa «do», e «sofá» è maschile.',
        ),
        order(
          'La lampada è accanto alla porta',
          'O candeeiro está ao lado da porta',
          ['do', 'atrás'],
          '«Ao lado de» più «a» fa «ao lado da».',
        ),
      ],
    ),
    lesson(
      'pt-plurals',
      {
        title: 'Un pane, due «pães»',
        body: 'Di solito basta una s: «casas». Le parole in -m fanno -ns: «jardim», «jardins». Quelle in -l fanno -is: «hotel», «hotéis». Quelle in -ão di solito fanno -ões, «avião», «aviões», ma «mão» fa «mãos» e «pão» fa «pães».',
        say: 'Avião, aviões. Mão, mãos. Pão, pães.',
        hint: 'Nel dubbio con -ão scegli -ões: è il caso più comune.',
      },
      [
        gap(
          'In Portogallo ci sono molti hotel',
          'Em Portugal há muitos ___',
          ['hotéis', 'hotels', 'hoteles', 'hotéles'],
          'La l finale diventa -is.',
        ),
        choice(
          'Qual è il plurale di «estação»?',
          ['Estações', 'Estaçãos', 'Estaçõis', 'Estaçães'],
          '«Estação» segue la regola più comune: -ões.',
          'Estações.',
        ),
        mistake(
          '«Ho le mani fredde.» Quale parola è sbagliata?',
          'Tenho as mões frias',
          'mões',
          'mãos',
          '«Mão» è un’eccezione: «mãos».',
        ),
      ],
    ),
    verbTable(
      'pôr',
      'mettere',
      'presente',
      'ponho pões põe pomos põem',
      'È irregolare, ma serve ogni giorno: «ponho a mesa», apparecchio.',
    ),
  ],
  words: `
o quarto | la camera da letto | O meu [quarto] é no primeiro andar. | La mia camera è al primo piano.
a sala | il soggiorno | A [sala] tem muita luz. | Il soggiorno è molto luminoso.
a cozinha | la cucina | Eles estão na [cozinha]. | Loro sono in cucina.
a casa de banho | il bagno | A [casa de banho] está ocupada. | Il bagno è occupato.
a varanda | il balcone | Almoçamos na [varanda]. | Pranziamo sul balcone.
o corredor | il corridoio | O [corredor] é muito estreito. | Il corridoio è molto stretto.
a escada | la scala | A [escada] tem vinte degraus. | La scala ha venti gradini.
o elevador | l’ascensore | O [elevador] não funciona. | L’ascensore non funziona.
o andar | il piano (di un edificio) | Vivo no terceiro [andar]. | Vivo al terzo piano.
o apartamento | l’appartamento | O [apartamento] tem dois quartos. | L’appartamento ha due camere.
o prédio | il palazzo | O [prédio] é muito alto. | Il palazzo è molto alto.
a parede | la parete | A [parede] da sala é branca. | La parete del soggiorno è bianca.
o chão | il pavimento, la terra | O gato dorme no [chão]. | Il gatto dorme per terra.
o teto | il soffitto | O [teto] é baixo. | Il soffitto è basso.
o sofá | il divano | O [sofá] é novo. | Il divano è nuovo.
o armário | l’armadio | A roupa está no [armário]. | I vestiti sono nell’armadio.
a estante | la libreria, lo scaffale | Os livros estão na [estante]. | I libri sono sullo scaffale.
o espelho | lo specchio | Há um [espelho] no corredor. | C’è uno specchio in corridoio.
o tapete | il tappeto | O cão está em cima do [tapete]. | Il cane è sopra il tappeto.
o candeeiro | la lampada | O [candeeiro] está ligado. | La lampada è accesa.
a luz | la luce | Podes apagar a [luz]? | Puoi spegnere la luce?
o frigorífico | il frigorifero | O leite está no [frigorífico]. | Il latte è nel frigorifero.
o fogão | i fornelli, la cucina a gas | O [fogão] é a gás. | I fornelli sono a gas.
o forno | il forno | O bolo está no [forno]. | La torta è nel forno.
a máquina de lavar | la lavatrice | A [máquina de lavar] é velha. | La lavatrice è vecchia.
o duche | la doccia | Vou tomar um [duche]. | Vado a fare una doccia.
a banheira | la vasca da bagno | O quarto tem uma [banheira]. | La camera ha una vasca da bagno.
a toalha | l’asciugamano, la tovaglia | Preciso de uma [toalha] limpa. | Mi serve un asciugamano pulito.
o sabonete | la saponetta | Não há [sabonete]. | Non c’è la saponetta.
o lençol | il lenzuolo | O [lençol] está lavado. | Il lenzuolo è lavato. | Plurale: «lençóis».
a almofada | il cuscino | Quero outra [almofada]. | Voglio un altro cuscino.
o cobertor | la coperta | Está frio, onde há um [cobertor]? | Fa freddo, dove c’è una coperta?
o lixo | la spazzatura | Vou levar o [lixo]. | Porto giù la spazzatura.
limpar | pulire | Ao sábado vou [limpar] a casa. | Il sabato pulisco la casa.
arrumar | mettere in ordine | Tens de [arrumar] o quarto. | Devi mettere in ordine la camera.
lavar | lavare | Podes [lavar] os pratos? | Puoi lavare i piatti?
ligar | accendere, telefonare | Podes [ligar] a televisão? | Puoi accendere la televisione? | «Ligar à Ana» è telefonare ad Ana.
apagar | spegnere, cancellare | Não te esqueças de [apagar] o forno. | Non dimenticarti di spegnere il forno.
limpo | pulito | O chão está [limpo]. | Il pavimento è pulito.
sujo | sporco | O tapete está muito [sujo]. | Il tappeto è molto sporco.
confortável | comodo | Este sofá é [confortável]. | Questo divano è comodo.
estreito | stretto | O quarto é um pouco [estreito]. | La camera è un po’ stretta.
vazio | vuoto | O frigorífico está [vazio]. | Il frigorifero è vuoto.
dentro | dentro | As toalhas estão [dentro] do armário. | Gli asciugamani sono dentro l’armadio.
fora | fuori | O cão dorme lá [fora]. | Il cane dorme là fuori.
debaixo | sotto | O gato está [debaixo] da mesa. | Il gatto è sotto il tavolo.
em cima | sopra | O jornal está [em cima] da cama. | Il giornale è sopra il letto.
`,
  readings: [
    reading(
      'pt-read-at-home',
      'Annuncio: affittasi',
      'Apartamento no centro, terceiro andar, com elevador. Dois quartos, sala grande com varanda, cozinha com forno e frigorífico. A casa de banho tem duche, mas não tem banheira. Seiscentos euros por mês.',
      '«Tem» è ha, «não tem» è non ha. Cerca «elevador» e «banheira».',
      [
        {
          prompt: 'Che cosa manca in questo appartamento?',
          options: ['La vasca da bagno', 'L’ascensore', 'Il balcone', 'Il forno'],
          why: '«A casa de banho tem duche, mas não tem banheira.»',
        },
        {
          prompt: 'Quanto costa al mese?',
          options: ['600 euro', '500 euro', '700 euro', '60 euro'],
          why: '«Seiscentos» è seicento.',
        },
      ],
    ),
  ],
});
