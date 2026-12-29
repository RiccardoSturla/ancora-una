import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const atTheMarket = buildUnit({
  id: 'pt-at-the-market',
  title: 'Al mercato',
  goal: 'Fare la spesa: quantità, prezzi e prodotti freschi',
  lessons: [
    lesson(
      'pt-quantities',
      {
        title: 'Un chilo «de», mezza dozzina «de»',
        body: 'Dopo una quantità c’è sempre «de»: «um quilo de maçãs», «uma garrafa de água», «meia dúzia de ovos». Per metà si dice «meio» al maschile e «meia» al femminile: «meio quilo», «meia hora».',
        say: 'Um quilo de maçãs e meia dúzia de ovos.',
        hint: 'Quantità, poi «de», poi la cosa, senza articolo.',
      },
      [
        gap(
          'Mezzo chilo di pomodori',
          '___ quilo de tomates',
          ['Meio', 'Meia', 'Metade', 'Médio'],
          '«Quilo» è maschile: «meio quilo».',
        ),
        order(
          'Vorrei mezza dozzina di uova',
          'Queria meia dúzia de ovos',
          ['meio', 'dos'],
          '«Dúzia» è femminile, quindi «meia».',
        ),
        mistake(
          '«Una bottiglia d’acqua.» Quale parola è di troppo o sbagliata?',
          'Queria uma garrafa da água',
          'da',
          'de',
          'Dopo una quantità non serve l’articolo: «garrafa de água».',
        ),
      ],
    ),
    lesson(
      'pt-muito',
      {
        title: '«Muito» cambia, ma non sempre',
        body: 'Davanti a un nome concorda: «muita fruta», «muitos ovos». Davanti a un aggettivo o dopo un verbo resta «muito»: «muito caras», «como muito». Lo stesso vale per «pouco».',
        say: 'Muita fruta. Muitos ovos. Muito caras.',
        hint: 'Come in italiano: molte mele, ma mele molto care.',
      },
      [
        gap(
          'C’è molta frutta',
          'Há ___ fruta',
          ['muita', 'muito', 'muitas', 'muitos'],
          'Davanti a un nome femminile singolare: «muita».',
        ),
        gap(
          'Le mele sono molto care',
          'As maçãs são ___ caras',
          ['muito', 'muitas', 'muita', 'muitos'],
          'Davanti a un aggettivo non cambia.',
        ),
        gap(
          'Ci sono poche arance',
          'Há ___ laranjas',
          ['poucas', 'pouco', 'pouca', 'poucos'],
          'Anche «pouco» concorda con il nome.',
        ),
      ],
    ),
    lesson(
      'pt-ask-price',
      {
        title: '«A quanto está o peixe?»',
        body: 'Per i prezzi che cambiano ogni giorno, come al mercato, si chiede «a quanto está?» o «a como é?». La risposta è «está a dez euros o quilo». «Mais alguma coisa?» vuol dire altro? Se basta, dici «é tudo».',
        say: 'A quanto está o peixe? Está a dez euros o quilo.',
        hint: '«Mais alguma coisa?» «Não, é tudo, obrigado.»',
      },
      [
        choice(
          'Al banco ti chiedono «Mais alguma coisa?». Se hai finito, rispondi…',
          ['É tudo, obrigado', 'De nada', 'Está bem caro', 'Com licença'],
          '«É tudo»: è tutto.',
          'É tudo, obrigado.',
        ),
        order(
          'A quanto sta il pesce?',
          'A quanto está o peixe',
          ['como', 'é'],
          'Con «estar», perché il prezzo cambia di giorno in giorno.',
        ),
      ],
    ),
    verbTable(
      'pedir',
      'chiedere, ordinare',
      'presente',
      'peço pedes pede pedimos pedem',
      'Come «faço»: la ç solo con «eu». Uguale fa «medir», misurare.',
    ),
  ],
  words: `
a fruta | la frutta | A [fruta] aqui é barata. = A fruta é barata aqui. | La frutta qui è economica.
os legumes | le verdure | Os [legumes] são do meu jardim. | Le verdure sono del mio giardino. | Falso amico: non sono solo i legumi.
a laranja | l’arancia | Esta [laranja] é muito doce. | Questa arancia è molto dolce.
a banana | la banana | Como uma [banana] ao lanche. | Mangio una banana a merenda.
o limão | il limone | Queria um chá com [limão]. | Vorrei un tè con il limone.
a uva | l’uva | A [uva] é para fazer vinho. | L’uva serve per fare il vino.
o morango | la fragola | O bolo leva um [morango]. | La torta ha una fragola.
a pera | la pera | Esta [pera] está verde. | Questa pera è acerba.
o pêssego | la pesca | Quero um [pêssego] maduro. | Voglio una pesca matura.
o melão | il melone | O [melão] está no frigorífico. | Il melone è nel frigorifero.
a cereja | la ciliegia | Só comi uma [cereja]. | Ho mangiato solo una ciliegia.
o tomate | il pomodoro | Falta [tomate] na salada. | Manca il pomodoro nell’insalata.
a cebola | la cipolla | A sopa leva [cebola]. | Nella zuppa c’è la cipolla.
o alho | l’aglio | Não gosto de [alho]. | Non mi piace l’aglio.
a cenoura | la carota | O coelho come uma [cenoura]. | Il coniglio mangia una carota.
a alface | la lattuga | Lava bem a [alface]. | Lava bene la lattuga.
o pepino | il cetriolo | Ponho [pepino] na salada. | Metto il cetriolo nell’insalata.
o feijão | i fagioli | O arroz de [feijão] é bom. | Il riso con i fagioli è buono. | Singolare in portoghese.
o cogumelo | il fungo | Este [cogumelo] não se come. | Questo fungo non si mangia.
a couve | il cavolo | O caldo verde leva [couve]. | Nel caldo verde c’è il cavolo.
o marisco | i frutti di mare | O [marisco] aqui é fresco. = O marisco é fresco aqui. | I frutti di mare qui sono freschi.
o camarão | il gambero | O arroz tem [camarão]. | Nel riso c’è il gambero.
o atum | il tonno | Quero uma sandes de [atum]. | Voglio un panino al tonno.
a vaca | la mucca, il manzo | O bife é de [vaca]. | La bistecca è di manzo.
o presunto | il prosciutto crudo | O [presunto] é muito salgado. | Il prosciutto crudo è molto salato.
o fiambre | il prosciutto cotto | Uma sandes de [fiambre], por favor. | Un panino al prosciutto cotto, per favore.
o iogurte | lo yogurt | Como [iogurte] ao pequeno-almoço. | Mangio lo yogurt a colazione.
a farinha | la farina | Falta [farinha] para o bolo. | Manca la farina per la torta.
a massa | la pasta | Hoje fazemos [massa] com atum. | Oggi facciamo la pasta con il tonno.
o quilo | il chilo | Queria um [quilo] de batatas. | Vorrei un chilo di patate.
a dúzia | la dozzina | Uma [dúzia] são doze ovos. | Una dozzina sono dodici uova.
a fatia | la fetta | Queres uma [fatia] de bolo? | Vuoi una fetta di torta?
o pacote | il pacchetto | Falta um [pacote] de arroz. | Manca un pacchetto di riso.
a lata | la lattina, la scatoletta | Comprei uma [lata] de atum. | Ho comprato una scatoletta di tonno.
o saco | il sacchetto | Precisa de um [saco]? | Le serve un sacchetto?
o supermercado | il supermercato | O [supermercado] fecha às nove. | Il supermercato chiude alle nove.
a padaria | il panificio | A [padaria] abre muito cedo. | Il panificio apre molto presto.
o talho | la macelleria | Compro a carne no [talho]. | Compro la carne in macelleria.
o preço | il prezzo | Qual é o [preço] do melão? | Qual è il prezzo del melone?
caro | caro, costoso | O marisco está muito [caro]. | I frutti di mare sono molto cari.
barato | economico | O peixe hoje está [barato]. = O peixe está barato hoje. | Il pesce oggi costa poco.
fresco | fresco | Este pão é [fresco]? | Questo pane è fresco?
maduro | maturo | O pêssego está [maduro]. | La pesca è matura.
pesar | pesare | Pode [pesar] estas maçãs? | Può pesare queste mele?
escolher | scegliere | Posso [escolher] a fruta? | Posso scegliere la frutta?
bastante | abbastanza | O melão é [bastante] grande. | Il melone è abbastanza grande.
chega | basta, è abbastanza | Um quilo [chega], obrigado. | Un chilo basta, grazie.
`,
  readings: [
    reading(
      'pt-read-at-the-market',
      'Dal fruttivendolo',
      '— Bom dia! A quanto estão os morangos?\n— Estão a quatro euros o quilo. São muito doces!\n— Queria meio quilo. E três limões, por favor.\n— Mais alguma coisa?\n— Não, é tudo. Tem um saco?\n— Tenho. São três euros.',
      '«Meio quilo» è mezzo chilo. «É tudo»: è tutto.',
      [
        {
          prompt: 'Quante fragole compra il cliente?',
          options: ['Mezzo chilo', 'Un chilo', 'Tre chili', 'Quattro chili'],
          why: '«Queria meio quilo.» Quattro euro è il prezzo al chilo.',
        },
        {
          prompt: 'Quanto paga in tutto?',
          options: ['3 euro', '4 euro', '2 euro', '7 euro'],
          why: '«São três euros.»',
        },
      ],
    ),
  ],
});
