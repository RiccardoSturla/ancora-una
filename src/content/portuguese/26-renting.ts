import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const renting = buildUnit({
  id: 'pt-renting',
  title: 'Affitto e riparazioni',
  goal: 'Cercare casa, parlare col padrone e far riparare le cose',
  lessons: [
    lesson(
      'pt-relatives',
      {
        title: '«Que», «quem», «onde»',
        body: '«Que» unisce due frasi, per persone e cose: «a casa que vi», la casa che ho visto. Dopo una preposizione, per le persone, serve «quem»: «o senhor com quem falei». Per i luoghi «onde»: «a rua onde moro».',
        say: 'A casa que vi. O senhor com quem falei.',
        hint: 'Che, con cui, dove: «que», «com quem», «onde».',
      },
      [
        gap(
          'La casa che ho visto è cara',
          'A casa ___ vi é cara',
          ['que', 'quem', 'onde', 'qual'],
          '«Que» vale per cose e persone.',
        ),
        gap(
          'L’amico con cui abito è inglese',
          'O amigo com ___ moro é inglês',
          ['quem', 'que', 'onde', 'qual'],
          'Persona dopo una preposizione: «quem».',
        ),
        order(
          'La via dove abito è tranquilla',
          'A rua onde moro é calma',
          ['que', 'quem'],
          '«Onde» per i luoghi.',
        ),
      ],
    ),
    lesson(
      'pt-have-repaired',
      {
        title: 'Far riparare: «mandar arranjar»',
        body: 'Quando lo fa un altro per te si usa «mandar» più infinito: «mandei arranjar o carro», ho fatto riparare l’auto. «Arranjar» è riparare, ma anche procurarsi: «arranjei emprego», ho trovato lavoro.',
        say: 'Mandei arranjar o carro.',
        hint: 'Non tradurre il nostro «fare»: usa «mandar».',
      },
      [
        gap(
          'Ho fatto riparare la lavatrice',
          '___ arranjar a máquina de lavar',
          ['Mandei', 'Fiz', 'Deixei', 'Pedi'],
          '«Mandar» più infinito: far fare a qualcuno.',
        ),
        choice(
          '«Arranjei um apartamento no Porto.» Che cosa vuol dire?',
          [
            'Ho trovato un appartamento',
            'Ho riparato un appartamento',
            'Ho venduto un appartamento',
            'Ho arredato un appartamento',
          ],
          'Con case e lavori «arranjar» è trovare, procurarsi.',
          'Arranjei um apartamento no Porto.',
        ),
      ],
    ),
    lesson(
      'pt-participles',
      {
        title: 'È rotto, è riparato',
        body: 'Il participio finisce in -ado o -ido e con «estar» dice il risultato: «está fechado», «está partida». Alcuni sono irregolari: «aberto», «escrito», «feito», «posto», «visto», «pago».',
        say: 'A janela está partida. A conta está paga.',
        hint: 'Concorda come un aggettivo: «o vidro partido», «a janela partida».',
      },
      [
        gap(
          'La finestra è rotta',
          'A janela está ___',
          ['partida', 'partido', 'partir', 'partiu'],
          'Concorda con «janela», femminile.',
        ),
        gap(
          'L’affitto è pagato',
          'A renda está ___',
          ['paga', 'pagada', 'pago', 'pagou'],
          '«Pagar» ha il participio irregolare «pago, paga».',
        ),
        mistake(
          '«La porta è aperta.» Trova l’errore',
          'A porta está abrida',
          'abrida',
          'aberta',
          '«Abrir» ha il participio irregolare «aberto».',
        ),
      ],
    ),
    verbTable(
      'conseguir',
      'riuscire',
      'presente',
      'consigo consegues consegue conseguimos conseguem',
      '«Não consigo abrir a porta»: non riesco ad aprire. Senza preposizione.',
    ),
    verbTable(
      'pôr',
      'mettere',
      'imperfetto',
      'punha punhas punha púnhamos punham',
      'Come «tinha» e «vinha», ma con la u.',
    ),
  ],
  words: `
a renda | l’affitto | A [renda] é muito alta. | L’affitto è molto alto. | Falso amico: la rendita è «rendimento».
o senhorio | il padrone di casa | O [senhorio] vive no Porto. | Il padrone di casa vive a Porto.
o inquilino | l’inquilino | O novo [inquilino] é estudante. | Il nuovo inquilino è uno studente.
o contrato | il contratto | O [contrato] é de um ano. | Il contratto è di un anno.
a caução | la cauzione | A [caução] são dois meses. | La cauzione è di due mesi.
a imobiliária | l’agenzia immobiliare | Liguei para a [imobiliária]. | Ho chiamato l’agenzia immobiliare.
o anúncio | l’annuncio | Vi o [anúncio] na internet. | Ho visto l’annuncio su internet.
o rés do chão | il piano terra | Moro no [rés do chão]. | Abito al piano terra.
a moradia | la villa, la casa indipendente | Compraram uma [moradia] com jardim. | Hanno comprato una villa con giardino.
a garagem | il garage | A [garagem] é pequena. | Il garage è piccolo.
o telhado | il tetto | O gato está no [telhado]. | Il gatto è sul tetto.
os móveis | i mobili | Os [móveis] ficam na casa. | I mobili restano nella casa.
a mudança | il trasloco, il cambiamento | A [mudança] é no sábado. | Il trasloco è sabato.
o canalizador | l’idraulico | O [canalizador] vem amanhã. | L’idraulico viene domani.
o eletricista | l’elettricista | Temos de chamar o [eletricista]. | Dobbiamo chiamare l’elettricista.
a torneira | il rubinetto | A [torneira] está a pingar. | Il rubinetto gocciola.
o cano | il tubo | O [cano] da cozinha partiu. | Il tubo della cucina si è rotto.
a sanita | il water | A [sanita] está entupida. | Il water è intasato.
o lavatório | il lavandino | Lava as mãos no [lavatório]. | Lavati le mani nel lavandino.
a tomada | la presa elettrica | Há uma [tomada] atrás do sofá. | C’è una presa dietro il divano.
a lâmpada | la lampadina | Falta mudar a [lâmpada]. | Bisogna cambiare la lampadina. | Falso amico: la lampada è «candeeiro».
o gás | il gas | O [gás] está incluído na renda. | Il gas è compreso nell’affitto.
a eletricidade | l’elettricità | Pagamos a [eletricidade] à parte. | Paghiamo l’elettricità a parte.
a humidade | l’umidità | A parede tem [humidade]. | La parete ha l’umidità.
o vidro | il vetro | O [vidro] da janela partiu. | Il vetro della finestra si è rotto.
a fechadura | la serratura | A [fechadura] é nova. | La serratura è nuova.
o martelo | il martello | Empresta-me o [martelo]. | Prestami il martello.
o prego | il chiodo, il panino di manzo | Preciso de um [prego] para o quadro. | Mi serve un chiodo per il quadro. | Al bar «um prego» è un panino con la bistecca.
a tinta | la vernice, l’inchiostro | A [tinta] ainda está fresca. = A tinta está ainda fresca. | La vernice è ancora fresca.
a ferramenta | l’attrezzo | Falta-me uma [ferramenta]. | Mi manca un attrezzo.
a vassoura | la scopa | A [vassoura] está na varanda. | La scopa è sul balcone.
o balde | il secchio | O [balde] está cheio de água. | Il secchio è pieno d’acqua.
o aspirador | l’aspirapolvere | O [aspirador] faz muito barulho. | L’aspirapolvere fa molto rumore.
arrendar | affittare (una casa) | Queremos [arrendar] um apartamento. | Vogliamo affittare un appartamento. | Per auto e bici si dice «alugar».
arranjar | riparare, procurarsi | Podes [arranjar] a torneira? | Puoi riparare il rubinetto?
montar | montare | Tenho de [montar] o armário. | Devo montare l’armadio.
substituir | sostituire | É preciso [substituir] o vidro. | Bisogna sostituire il vetro.
pendurar | appendere | Quero [pendurar] este quadro. | Voglio appendere questo quadro.
varrer | spazzare | Vou [varrer] o chão. | Spazzo il pavimento.
aspirar | passare l’aspirapolvere | Preciso de [aspirar] o tapete. | Devo passare l’aspirapolvere sul tappeto.
assinar o contrato | firmare il contratto | Vamos [assinar o contrato] hoje. | Firmiamo il contratto oggi.
mobilado | arredato | O apartamento está [mobilado]. | L’appartamento è arredato.
partido | rotto | O espelho está [partido]. | Lo specchio è rotto.
entupido | intasato | O cano está [entupido]. | Il tubo è intasato.
silencioso | silenzioso (luogo) | É um bairro [silencioso]. | È un quartiere silenzioso.
central | centrale | O apartamento é muito [central]. | L’appartamento è molto centrale.
por mês | al mese | São setecentos euros [por mês]. | Sono settecento euro al mese.
a zona | la zona | A [zona] é calma. | La zona è tranquilla.
o espaço | lo spazio | Não há [espaço] para a cama. | Non c’è spazio per il letto.
`,
  readings: [
    reading(
      'pt-read-renting',
      'Messaggio al padrone di casa',
      'Boa tarde, senhor Martins. A torneira da cozinha está a pingar há três dias e agora o chão está todo molhado. Tentei arranjá-la, mas não consegui. Pode mandar um canalizador? Estou em casa todos os dias a partir das seis. Obrigado, Luca',
      '«Tentei arranjá-la»: ho provato a ripararla. «A partir das seis»: dalle sei in poi.',
      [
        {
          prompt: 'Che cosa chiede Luca?',
          options: [
            'Un idraulico',
            'Uno sconto sull’affitto',
            'Un rubinetto nuovo da montare',
            'Un elettricista',
          ],
          why: '«Pode mandar um canalizador?»',
        },
        {
          prompt: 'Quando si può passare?',
          options: ['Dopo le sei', 'La mattina', 'Fra tre giorni', 'Solo il sabato'],
          why: '«Todos os dias a partir das seis.»',
        },
      ],
    ),
  ],
});
