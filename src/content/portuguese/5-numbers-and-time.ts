import { buildUnit, reading } from './build';

export const numbersAndTime = buildUnit({
  id: 'pt-numbers-and-time',
  title: 'Numeri, giorni e ore',
  goal: 'Capire prezzi, orari e appuntamenti',
  lessons: [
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
  words: `
zero | zero | O jogo acabou [zero] a zero. | La partita è finita zero a zero.
trinta | trenta | O autocarro chega em [trinta] minutos. | L’autobus arriva fra trenta minuti.
quarenta | quaranta | O meu tio tem [quarenta] anos. | Mio zio ha quarant’anni.
cinquenta | cinquanta | O quarto custa [cinquenta] euros. | La camera costa cinquanta euro.
sessenta | sessanta | Uma hora tem [sessenta] minutos. | Un’ora ha sessanta minuti.
setenta | settanta | A minha avó tem [setenta] anos. | Mia nonna ha settant’anni. | La t di «sete» la distingue da «sessenta».
oitenta | ottanta | São [oitenta] euros por noite. | Sono ottanta euro a notte.
noventa | novanta | O jogo dura [noventa] minutos. | La partita dura novanta minuti.
cem | cento | O bilhete custa [cem] euros. | Il biglietto costa cento euro. | Da 101 in poi diventa «cento»: «cento e um».
duzentos | duecento | O hotel tem [duzentos] quartos. | L’hotel ha duecento camere.
quinhentos | cinquecento | A renda são [quinhentos] euros. | L’affitto è di cinquecento euro.
mil | mille | O computador custa [mil] euros. | Il computer costa mille euro. | «Duemila» è «dois mil».
o milhão | il milione | Lisboa não tem um [milhão] de habitantes. | Lisbona non ha un milione di abitanti.
primeiro | primo | Moro no [primeiro] andar. | Abito al primo piano.
segundo | secondo | O gabinete é no [segundo] andar. | L’ufficio è al secondo piano.
terceiro | terzo | Este é o meu [terceiro] café. | Questo è il mio terzo caffè.
último | ultimo | O [último] comboio é às onze. | L’ultimo treno è alle undici.
a segunda-feira | il lunedì | O museu fecha à [segunda-feira]. | Il museo chiude il lunedì.
o sábado | il sabato | No [sábado] vamos à praia. | Sabato andiamo in spiaggia.
o domingo | la domenica | Ao [domingo] almoço com os meus pais. | La domenica pranzo con i miei genitori.
o fim de semana | il fine settimana | Bom [fim de semana]! | Buon fine settimana!
a semana | la settimana | Fico cá uma [semana]. | Resto qui una settimana.
o dia | il giorno | Hoje é um [dia] bonito. | Oggi è una bella giornata. | Maschile, anche se finisce in a.
o mês | il mese | Este [mês] trabalho muito. | Questo mese lavoro molto. | Plurale: «meses».
o ano | l’anno | O [ano] tem doze meses. | L’anno ha dodici mesi.
janeiro | gennaio | O ano começa em [janeiro]. | L’anno comincia a gennaio.
fevereiro | febbraio | O Carnaval é em [fevereiro]. | Il Carnevale è a febbraio.
março | marzo | A primavera começa em [março]. | La primavera comincia a marzo.
abril | aprile | O feriado é a 25 de [abril]. | La festa è il 25 aprile. | È l’anniversario della Rivoluzione dei garofani, del 1974.
maio | maggio | A Marta casa em [maio]. | Marta si sposa a maggio.
junho | giugno | As festas de Lisboa são em [junho]. | Le feste di Lisbona sono a giugno.
julho | luglio | Em [julho] há muitos turistas. | A luglio ci sono molti turisti.
agosto | agosto | Em [agosto] estou de férias. | Ad agosto sono in ferie.
setembro | settembre | As aulas começam em [setembro]. | Le lezioni cominciano a settembre.
outubro | ottobre | Faço anos em [outubro]. | Compio gli anni a ottobre.
novembro | novembre | Em [novembro] chove muito. | A novembre piove molto.
dezembro | dicembre | O Natal é em [dezembro]. | Il Natale è a dicembre.
a manhã | la mattina | Trabalho só de [manhã]. | Lavoro solo di mattina.
a tarde | il pomeriggio | Passo a [tarde] em casa. | Passo il pomeriggio a casa.
a noite | la sera, la notte | A [noite] está muito fria. | La notte è molto fredda.
o minuto | il minuto | Espera um [minuto], por favor. | Aspetta un minuto, per favore.
agora | adesso | O que fazemos [agora]? | Che cosa facciamo adesso?
cedo | presto (non tardi) | Amanhã saio muito [cedo]. | Domani esco molto presto.
tarde | tardi | Já é muito [tarde]. | È già molto tardi.
sempre | sempre | Ele chega [sempre] atrasado. | Lui arriva sempre in ritardo.
nunca | mai | [Nunca] bebo café à noite. | Non bevo mai caffè la sera. | Davanti al verbo non serve «não».
às vezes | a volte | [Às vezes] vou a pé. | A volte vado a piedi.
o aniversário | il compleanno | O meu [aniversário] é em julho. | Il mio compleanno è a luglio.
`,
  readings: [
    reading(
      'pt-read-numbers-and-time',
      'Orari del museo',
      'Museu da Cidade\nAberto de terça a domingo, das dez às seis.\nFechado à segunda-feira.\nBilhete: oito euros. Grátis no primeiro domingo do mês.',
      '«Terça» è martedì, «segunda» lunedì. «Das… às…» è «dalle… alle…».',
      [
        {
          prompt: 'In quale giorno non puoi visitare il museo?',
          options: ['Lunedì', 'Martedì', 'Domenica', 'Sabato'],
          why: '«Fechado à segunda-feira»: chiuso il lunedì.',
        },
        {
          prompt: 'Quando si entra gratis?',
          options: ['La prima domenica del mese', 'Ogni domenica', 'Il martedì', 'Dopo le sei'],
          why: '«Grátis no primeiro domingo do mês.»',
        },
      ],
    ),
  ],
});
