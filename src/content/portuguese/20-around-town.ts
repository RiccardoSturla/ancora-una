import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const aroundTown = buildUnit({
  id: 'pt-around-town',
  title: 'In città: i servizi',
  goal: 'Sbrigare commissioni: posta, banca, polizia, negozi',
  lessons: [
    lesson(
      'pt-informal-imperative',
      {
        title: 'A un amico: «fala», «come», «abre»',
        body: 'L’imperativo del tu è uguale a «ele fala»: «fala mais alto!», «come a sopa!». Irregolari: «vem», «vai», «faz», «diz», «põe», «sê». In negativo cambia: «não fales», «não comas».',
        say: 'Fala mais alto! Não fales tão alto!',
        hint: 'Positivo: togli la s a «tu falas». Negativo: prendi la forma del lei e aggiungi una s.',
      },
      [
        gap(
          'Aspetta un momento!',
          '___ um momento!',
          ['Espera', 'Espere', 'Esperas', 'Esperar'],
          '«Tu esperas» senza la s. «Espere» è per il lei.',
        ),
        gap(
          'Non parlare così forte!',
          'Não ___ tão alto!',
          ['fales', 'fala', 'falas', 'fale'],
          'In negativo il tu di «falar» è «não fales».',
        ),
        choice(
          'Come dici «vieni qui» a un amico?',
          ['Vem cá', 'Venha cá', 'Vai cá', 'Vens cá'],
          '«Vem» è l’imperativo di «vir» per il tu.',
          'Vem cá!',
        ),
      ],
    ),
    lesson(
      'pt-indirect-pronouns',
      {
        title: 'Gli do, le dico: sempre «lhe»',
        body: 'Per «a me, a te, a noi» si usa «me, te, nos». Per «a lui», «a lei» e «a Lei» c’è una sola forma, «lhe», e per «a loro» «lhes»: «dou-lhe o livro», «digo-lhes a verdade».',
        say: 'Dou-lhe o livro. Digo-lhes a verdade.',
        hint: 'Gli, le, Le: tutto «lhe».',
      },
      [
        gap(
          'Le do il mio numero',
          '___ o meu número',
          ['Dou-lhe', 'Dou-a', 'Dou-lhes', 'Lhe dou'],
          'A lei, una persona: «lhe», dopo il verbo.',
        ),
        gap(
          'Non gli ho detto niente',
          'Não ___ disse nada',
          ['lhe', 'o', 'ele', 'se'],
          '«Dizer a alguém» vuole il pronome indiretto.',
        ),
        order(
          'Mi può dare una mano?',
          'Pode dar-me uma ajuda',
          ['mim', 'dá'],
          'Alla lettera «può darmi un aiuto?».',
        ),
      ],
    ),
    lesson(
      'pt-signs',
      {
        title: 'Leggere i cartelli',
        body: '«Proibido» vieta, «é favor» chiede con gentilezza: «é favor fechar a porta». «Avariado» è guasto, «esgotado» esaurito, «encerrado» chiuso, «senha» il numero per la fila.',
        say: 'É favor fechar a porta.',
        hint: 'In posta e in banca prendi subito la «senha», o aspetterai per niente.',
      },
      [
        choice(
          'Sul distributore c’è scritto «AVARIADO». Che cosa fai?',
          ['Ne cerchi un altro', 'Inserisci la moneta', 'Tiri la leva', 'Aspetti il tuo turno'],
          '«Avariado» è guasto.',
        ),
        choice(
          'All’ufficio postale leggi «Tire a sua senha». Che cosa devi prendere?',
          ['Il numero per la fila', 'La password', 'Un modulo', 'Le tue cose'],
          'La «senha» è il bigliettino con il turno. In Brasile è anche la password.',
          'Tire a sua senha.',
        ),
      ],
    ),
    verbTable(
      'dar',
      'dare',
      'presente',
      'dou dás dá damos dão',
      '«Dá para» più infinito vuol dire «si può»: «dá para pagar com cartão?».',
    ),
    verbTable(
      'dar',
      'dare',
      'passato',
      'dei deste deu demos deram',
      'Finisce come i verbi in -er: «deu», come «comeu».',
    ),
  ],
  words: `
os correios | la posta | Os [correios] fecham às seis. | La posta chiude alle sei.
a carta | la lettera | Recebi uma [carta] do banco. | Ho ricevuto una lettera dalla banca.
o selo | il francobollo | Falta o [selo] na carta. | Manca il francobollo sulla lettera.
a encomenda | il pacco, l’ordine | A minha [encomenda] chegou. | Il mio pacco è arrivato.
a morada | l’indirizzo | Escreva aqui a sua [morada]. | Scriva qui il suo indirizzo. | In Brasile è «endereço».
o código postal | il codice postale | Qual é o seu [código postal]? | Qual è il suo codice postale?
o banco | la banca, la panchina | O [banco] abre às oito e meia. | La banca apre alle otto e mezza.
o multibanco | il bancomat | Há um [multibanco] na estação. | C’è un bancomat in stazione.
a esquadra | il commissariato | A [esquadra] fica na praça. | Il commissariato è in piazza. | Falso amico: la squadra è «equipa».
a câmara municipal | il municipio | A [câmara municipal] está encerrada. | Il municipio è chiuso.
a embaixada | l’ambasciata | Liga para a [embaixada] italiana. | Chiama l’ambasciata italiana.
o ladrão | il ladro | O [ladrão] fugiu a correr. | Il ladro è fuggito di corsa.
o roubo | il furto | Quero participar um [roubo]. | Voglio denunciare un furto.
a livraria | la libreria (negozio) | A [livraria] mais antiga fica em Lisboa. | La libreria più antica è a Lisbona.
a sapataria | il negozio di scarpe | A [sapataria] está em saldos. | Il negozio di scarpe è in saldo.
o quiosque | il chiosco, l’edicola | Compro o jornal no [quiosque]. | Compro il giornale all’edicola.
o centro comercial | il centro commerciale | O [centro comercial] fecha à meia-noite. | Il centro commerciale chiude a mezzanotte.
a lavandaria | la lavanderia | Deixei o fato na [lavandaria]. | Ho lasciato l’abito in lavanderia.
a oficina | l’officina | O carro está na [oficina]. | L’auto è in officina.
a fila | la fila | A [fila] é muito longa. | La fila è molto lunga.
a senha | il numero per la fila | Já tirou a [senha]? | Ha già preso il numero?
o balcão | il bancone, lo sportello | Pergunte ao [balcão] dois. | Chieda allo sportello due. | Falso amico: il balcone è «varanda».
o funcionário | l’impiegato | O [funcionário] foi muito amável. | L’impiegato è stato molto gentile.
o impresso | il modulo | Tem de preencher este [impresso]. | Deve compilare questo modulo.
a assinatura | la firma, l’abbonamento | Falta a sua [assinatura]. | Manca la sua firma.
o documento | il documento | Tem algum [documento] consigo? | Ha qualche documento con sé?
a informação | l’informazione | Preciso de uma [informação]. | Mi serve un’informazione.
o sinal | il segnale, il cartello | O [sinal] diz «proibido entrar». | Il cartello dice «vietato entrare».
a passadeira | le strisce pedonali | Atravesse na [passadeira]. | Attraversi sulle strisce.
o trânsito | il traffico | Hoje há muito [trânsito]. | Oggi c’è molto traffico.
o peão | il pedone | O [peão] tem prioridade. | Il pedone ha la precedenza.
o estacionamento | il parcheggio | O [estacionamento] é grátis. | Il parcheggio è gratis.
o semáforo | il semaforo | O [semáforo] está vermelho. | Il semaforo è rosso.
aberto | aperto | O banco já está [aberto]. | La banca è già aperta.
fechado | chiuso | Os correios estão [fechados]. | La posta è chiusa.
proibido | vietato | É [proibido] estacionar aqui. | È vietato parcheggiare qui.
grátis | gratis | A entrada é [grátis]. | L’ingresso è gratis.
avariado | guasto | O multibanco está [avariado]. | Il bancomat è guasto.
levantar dinheiro | prelevare soldi | Preciso de [levantar dinheiro]. | Devo prelevare dei soldi.
preencher | compilare, riempire | Pode [preencher] o impresso? | Può compilare il modulo?
entregar | consegnare | Vim [entregar] uma encomenda. | Sono venuto a consegnare un pacco.
receber | ricevere | Vais [receber] uma carta. | Riceverai una lettera.
roubar | rubare | Tentaram [roubar] a minha mala. | Hanno provato a rubarmi la borsa.
queixar-se | lamentarsi | Ele foi [queixar-se] ao gerente. | Lui è andato a lamentarsi dal direttore.
devolver | restituire | Queria [devolver] estes sapatos. | Vorrei restituire queste scarpe.
informar-se | informarsi | Vou [informar-me] na câmara. | Mi informo in comune.
o edifício | l’edificio | Este [edifício] é a câmara. | Questo edificio è il municipio.
`,
  readings: [
    reading(
      'pt-read-around-town',
      'All’ufficio postale',
      '— Senha trinta e dois!\n— Sou eu. Queria enviar esta encomenda para Itália.\n— Tem de preencher este impresso com a morada.\n— Quanto tempo demora?\n— Cinco dias úteis. São doze euros.\n— Dá para pagar com cartão?\n— Hoje não, a máquina está avariada. Há um multibanco ali em frente.',
      '«Demorar» è metterci tempo. «Dias úteis» sono i giorni lavorativi.',
      [
        {
          prompt: 'Perché il cliente non può pagare con la carta?',
          options: [
            'La macchina è guasta',
            'L’importo è troppo basso',
            'Non ha un documento',
            'La posta sta chiudendo',
          ],
          why: '«A máquina está avariada.»',
        },
        {
          prompt: 'Quanto ci mette il pacco?',
          options: ['Cinque giorni lavorativi', 'Dodici giorni', 'Due settimane', 'Un giorno'],
          why: '«Cinco dias úteis.» Dodici sono gli euro.',
        },
      ],
    ),
  ],
});
