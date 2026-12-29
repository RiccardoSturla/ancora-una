import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const money = buildUnit({
  id: 'pt-money',
  title: 'Soldi e burocrazia',
  goal: 'Gestire conti, documenti e numeri grandi',
  lessons: [
    lesson(
      'pt-big-numbers',
      {
        title: 'Centinaia e migliaia',
        body: 'Le centinaia hanno un genere: «duzentos euros», «duzentas pessoas». «Cem» è cento esatto, poi «cento e vinte». «Mil» non cambia: «dois mil». Tra centinaia, decine e unità c’è «e»: «cento e vinte e três».',
        say: 'Cento e vinte e três. Duzentas pessoas. Dois mil euros.',
        hint: 'Metti «e» tra i pezzi, come se contassi ad alta voce sommando.',
      },
      [
        choice(
          '«Mil quinhentos e vinte» è…',
          ['1520', '1052', '15020', '1250'],
          '«Mil» 1000, «quinhentos» 500, «vinte» 20.',
          'Mil quinhentos e vinte.',
        ),
        gap(
          'Trecento persone',
          '___ pessoas',
          ['Trezentas', 'Trezentos', 'Três centos', 'Tresentas'],
          '«Pessoas» è femminile, quindi «trezentas».',
        ),
        gap(
          'Costa 120 euro',
          'Custa ___ e vinte euros',
          ['cento', 'cem', 'centos', 'um cento'],
          '«Cem» solo da solo; con altri numeri «cento».',
        ),
      ],
    ),
    lesson(
      'pt-indefinites',
      {
        title: 'Qualche, nessuno, ciascuno',
        body: 'Davanti a un nome: «algum, alguma, alguns, algumas» per qualche, «nenhum, nenhuma» per nessuno. «Cada» è ogni e non cambia. «Vários» è parecchi. Per le persone da sole: «alguém», «ninguém».',
        say: 'Algum problema? Nenhum problema!',
        hint: 'C’è un nome? «Algum». È una persona sola, senza nome? «Alguém».',
      },
      [
        gap(
          'Non ho nessuna moneta',
          'Não tenho ___ moeda',
          ['nenhuma', 'ninguém', 'nenhum', 'nada'],
          'Con un nome femminile: «nenhuma».',
        ),
        gap(
          'Ho qualche dubbio',
          'Tenho ___ dúvidas',
          ['algumas', 'alguém', 'alguma', 'alguns'],
          'In portoghese qui c’è il plurale: «algumas dúvidas».',
        ),
        mistake(
          '«Ogni giorno costa di più.» Trova l’errore',
          'Cadas dia custa mais',
          'Cadas',
          'Cada',
          '«Cada» è invariabile.',
        ),
      ],
    ),
    lesson(
      'pt-past-perfect',
      {
        title: 'Avevo già pagato: «tinha pago»',
        body: 'Per un fatto accaduto prima di un altro si usa «tinha» più il participio: «quando cheguei, ele já tinha saído», era già uscito. Si usa sempre «ter», anche dove l’italiano vuole «essere».',
        say: 'Quando cheguei, ele já tinha saído.',
        hint: 'Avevo o ero più participio: sempre «tinha».',
      },
      [
        gap(
          'Il treno era già partito',
          'O comboio já ___ partido',
          ['tinha', 'era', 'estava', 'foi'],
          'Anche con i verbi di movimento si usa «ter».',
        ),
        order(
          'Avevo già pagato il conto',
          'Já tinha pago a conta',
          ['era', 'pagado'],
          '«Pago» è il participio irregolare di «pagar».',
          ['Tinha já pago a conta'],
        ),
      ],
    ),
    verbTable(
      'valer',
      'valere',
      'presente',
      'valho vales vale valemos valem',
      '«Vale a pena»: vale la pena.',
    ),
  ],
  words: `
o dinheiro | i soldi | Não tenho [dinheiro] comigo. | Non ho soldi con me.
a moeda | la moneta | Preciso de uma [moeda] de um euro. | Mi serve una moneta da un euro.
o troco | il resto (in denaro) | Falta-me o [troco]. | Mi manca il resto.
o cartão | la carta, la tessera | Posso pagar com [cartão]? | Posso pagare con la carta?
o recibo | la ricevuta | Quer o [recibo]? | Vuole la ricevuta?
a fatura | la fattura, la bolletta | A [fatura] da luz está alta. | La bolletta della luce è alta. | In negozio ti chiedono «fatura com contribuinte?».
o número de contribuinte | il codice fiscale | Qual é o seu [número de contribuinte]? | Qual è il suo codice fiscale? | Si dice anche «NIF».
o imposto | la tassa, l’imposta | Este [imposto] é novo. | Questa tassa è nuova.
a dívida | il debito | Paguei a minha [dívida]. | Ho pagato il mio debito.
o empréstimo | il prestito | Pedimos um [empréstimo] ao banco. | Abbiamo chiesto un prestito alla banca.
a conta bancária | il conto in banca | Quero abrir uma [conta bancária]. | Voglio aprire un conto in banca.
a transferência | il bonifico, il trasferimento | Fiz a [transferência] ontem. = Ontem fiz a transferência. | Ho fatto il bonifico ieri.
o seguro | l’assicurazione | O carro não tem [seguro]. | L’auto non ha l’assicurazione.
o prazo | la scadenza, il termine | O [prazo] acaba amanhã. | La scadenza è domani.
o pedido | la richiesta | O meu [pedido] foi aceite. | La mia richiesta è stata accettata.
o visto | il visto | Preciso de um [visto] para o Brasil? | Mi serve un visto per il Brasile?
o cidadão | il cittadino | Sou [cidadão] europeu. | Sono cittadino europeo. | Plurale: «cidadãos».
o estado civil | lo stato civile | Escreva o seu [estado civil]. | Scriva il suo stato civile.
a data de nascimento | la data di nascita | Qual é a [data de nascimento]? | Qual è la data di nascita?
a nacionalidade | la nazionalità | Tenho [nacionalidade] italiana. | Ho nazionalità italiana.
a lei | la legge | A [lei] é igual para todos. | La legge è uguale per tutti.
o direito | il diritto | Tens [direito] a um desconto. | Hai diritto a uno sconto.
o tribunal | il tribunale | O [tribunal] fica no centro. | Il tribunale è in centro.
a multa | la multa | Recebi uma [multa]. | Ho ricevuto una multa.
a reforma | la pensione | A [reforma] dela é baixa. | La sua pensione è bassa.
poupar | risparmiare | Quero [poupar] para uma viagem. | Voglio risparmiare per un viaggio.
emprestar | prestare | Podes [emprestar]-me dez euros? | Puoi prestarmi dieci euro?
dever dinheiro | dovere soldi | Não gosto de [dever dinheiro]. | Non mi piace dovere soldi.
custar | costare | Quanto vai [custar] o jantar? | Quanto costerà la cena?
investir | investire | Queres [investir] nesta empresa? | Vuoi investire in questa azienda?
transferir | trasferire, fare un bonifico | Vou [transferir] o dinheiro hoje. | Faccio il bonifico oggi.
renovar | rinnovare | Tenho de [renovar] o passaporte. | Devo rinnovare il passaporto.
apresentar um pedido | presentare una richiesta | Quero [apresentar um pedido]. | Voglio presentare una richiesta.
cumprir | rispettare, mantenere | Temos de [cumprir] o prazo. | Dobbiamo rispettare la scadenza.
obrigatório | obbligatorio | O seguro é [obrigatório]. | L’assicurazione è obbligatoria.
válido | valido | O passaporte ainda é [válido]. = O passaporte é ainda válido. | Il passaporto è ancora valido.
caducado | scaduto (documento) | O cartão está [caducado]. | La carta è scaduta.
gratuito | gratuito | O serviço é [gratuito]. | Il servizio è gratuito.
total | totale | Qual é o valor [total]? | Qual è l’importo totale?
o valor | il valore, l’importo | O [valor] está errado. | L’importo è sbagliato.
cada | ogni, ciascuno | [Cada] bilhete custa dois euros. | Ogni biglietto costa due euro.
algum | qualche | Tens [algum] dinheiro? | Hai un po’ di soldi?
nenhum | nessuno (con un nome) | Não recebi [nenhum] recibo. | Non ho ricevuto nessuna ricevuta.
vários | parecchi | Tenho [vários] documentos. | Ho parecchi documenti.
outro | altro | Queria [outro] recibo. | Vorrei un’altra ricevuta.
em dinheiro | in contanti | Prefere pagar [em dinheiro]? | Preferisce pagare in contanti?
o juiz | il giudice | O [juiz] ouviu o casal. | Il giudice ha ascoltato la coppia.
`,
  readings: [
    reading(
      'pt-read-money',
      'Messaggio della banca',
      'Caro cliente, o seu cartão está quase a caducar. O prazo acaba a 31 de março. Para receber um cartão novo, confirme a sua morada na aplicação ou em qualquer balcão. O serviço é gratuito. Atenção: o banco nunca pede a sua palavra-passe por mensagem.',
      '«Quase a caducar»: sta per scadere. «Qualquer balcão»: qualsiasi sportello.',
      [
        {
          prompt: 'Che cosa deve fare il cliente?',
          options: ['Confermare l’indirizzo', 'Pagare una tassa', 'Inviare la password', 'Aprire un conto'],
          why: '«Confirme a sua morada»: «morada» è l’indirizzo.',
        },
        {
          prompt: 'Che cosa non chiede mai la banca?',
          options: ['La password per messaggio', 'L’indirizzo', 'Il numero di telefono', 'Un documento'],
          why: '«O banco nunca pede a sua palavra-passe por mensagem.»',
        },
      ],
    ),
  ],
});
