import { buildUnit, gap, lesson, mistake, order, reading, verbTable } from './build';

export const travel = buildUnit({
  id: 'pt-travel',
  title: 'Viaggi e alberghi',
  goal: 'Prenotare, risolvere un problema in hotel e raccontare un viaggio',
  lessons: [
    lesson(
      'pt-pelo-pela',
      {
        title: 'Passo «pelo» Porto',
        body: '«Por» si fonde con l’articolo: «pelo», «pela», «pelos», «pelas». Indica un passaggio, «passo pela praia», un’ora approssimativa, «pelas oito», o chi compie l’azione, «feito pela avó».',
        say: 'Passo pela praia. Pelas oito.',
        hint: 'Por più o: «pelo». Por più a: «pela».',
      },
      [
        gap(
          'Il treno passa per il centro',
          'O comboio passa ___ centro',
          ['pelo', 'pela', 'por o', 'para o'],
          '«Centro» è maschile: «por» più «o».',
        ),
        gap(
          'Arrivo verso le nove',
          'Chego ___ nove',
          ['pelas', 'pelos', 'por as', 'das'],
          '«As nove (horas)» è femminile plurale: «pelas».',
        ),
      ],
    ),
    lesson(
      'pt-num-numa',
      {
        title: 'In un, in una: «num, numa»',
        body: 'Anche «em» più «um» si fonde: «num hotel», «numa pensão». Con «de» in Portogallo si può scegliere: «de um» o «dum». Nello scritto si preferisce «de um».',
        say: 'Num hotel. Numa pensão pequena.',
        hint: '«Num» non è un numero: è «em» più «um».',
      },
      [
        gap(
          'Dormiamo in una pensione',
          'Dormimos ___ pensão',
          ['numa', 'num', 'na uma', 'uma'],
          '«Pensão» è femminile.',
        ),
        order(
          'Lavoro in un albergo a Faro',
          'Trabalho num hotel em Faro',
          ['numa', 'no'],
          '«Em» più «um» fa «num».',
          ['Trabalho em Faro num hotel'],
        ),
      ],
    ),
    lesson(
      'pt-hotel-problems',
      {
        title: '«Não funciona»: farsi capire in hotel',
        body: 'Tre frasi risolvono quasi tutto: «o aquecimento não funciona», non funziona; «falta uma toalha», manca un asciugamano; «há muito barulho», c’è molto rumore. Poi chiedi «pode ajudar-me?».',
        say: 'O aquecimento não funciona. Falta uma toalha.',
        hint: '«Faltar» si accorda: «falta uma toalha», «faltam duas toalhas».',
      },
      [
        gap(
          'Mancano due asciugamani',
          '___ duas toalhas',
          ['Faltam', 'Falta', 'Faltamos', 'Não há'],
          'Il soggetto è «duas toalhas», plurale.',
        ),
        order(
          'L’aria condizionata non funziona',
          'O ar condicionado não funciona',
          ['trabalha', 'anda'],
          '«Funcionar» è per macchine e apparecchi.',
        ),
        mistake(
          '«Può aiutarmi?» Trova l’errore',
          'Pode ajudar-mim',
          'ajudar-mim',
          'ajudar-me',
          '«Mim» si usa solo dopo una preposizione: «para mim».',
        ),
      ],
    ),
    verbTable(
      'ver',
      'vedere',
      'passato',
      'vi viste viu vimos viram',
      '«Vimos» può essere «abbiamo visto» o, dal verbo «vir», «veniamo».',
    ),
    verbTable('vir', 'venire', 'passato', 'vim vieste veio viemos vieram', 'Attento a «veio», lui è venuto.'),
  ],
  words: `
a viagem | il viaggio | A [viagem] durou três horas. | Il viaggio è durato tre ore. | Femminile, come tutte le parole in -agem.
o hotel | l’hotel | O [hotel] tem piscina. | L’hotel ha la piscina.
a pensão | la pensione (alloggio) | A [pensão] é simples e limpa. | La pensione è semplice e pulita.
o parque de campismo | il campeggio | Dormimos num [parque de campismo]. | Abbiamo dormito in un campeggio.
a tenda | la tenda | A [tenda] é para quatro pessoas. | La tenda è per quattro persone.
a receção | la reception | Deixe a chave na [receção]. | Lasci la chiave alla reception.
a reserva | la prenotazione | Tenho uma [reserva] em nome de Rossi. | Ho una prenotazione a nome Rossi.
o quarto duplo | la camera doppia | Queria um [quarto duplo]. | Vorrei una camera doppia.
o quarto individual | la camera singola | Só há um [quarto individual]. | C’è solo una camera singola.
o hóspede | l’ospite | O [hóspede] saiu às onze. | L’ospite è uscito alle undici.
a bagagem | il bagaglio | Onde posso deixar a [bagagem]? | Dove posso lasciare il bagaglio?
o passaporte | il passaporto | O [passaporte] está na mala. | Il passaporto è nella borsa.
o cartão de cidadão | la carta d’identità | Mostrei o [cartão de cidadão]. | Ho mostrato la carta d’identità.
a fronteira | il confine, la frontiera | A [fronteira] fica a dez quilómetros. | Il confine è a dieci chilometri.
a alfândega | la dogana | Passámos pela [alfândega]. | Siamo passati per la dogana.
o voo | il volo | O [voo] foi cancelado. | Il volo è stato cancellato.
o atraso | il ritardo | O comboio tem um [atraso]. | Il treno ha un ritardo.
a chegada | l’arrivo | A [chegada] é às dez. | L’arrivo è alle dieci.
a partida | la partenza | A [partida] foi adiada. | La partenza è stata rimandata.
o lugar | il posto | Este [lugar] está ocupado? | Questo posto è occupato?
o turista | il turista | O [turista] pediu um mapa. | Il turista ha chiesto una mappa.
o guia | la guida | O nosso [guia] fala italiano. | La nostra guida parla italiano.
a excursão | l’escursione, la gita | A [excursão] inclui o almoço. | L’escursione include il pranzo.
a vista | la vista | O quarto tem [vista] para o mar. | La camera ha vista sul mare.
o postal | la cartolina | Mandei um [postal] à minha avó. | Ho mandato una cartolina a mia nonna.
a lembrança | il ricordo, il souvenir | Comprei uma [lembrança] para ti. | Ho comprato un souvenir per te.
o ar condicionado | l’aria condizionata | O [ar condicionado] está avariado. | L’aria condizionata è guasta.
o aquecimento | il riscaldamento | O [aquecimento] não funciona. | Il riscaldamento non funziona.
o barulho | il rumore | Há muito [barulho] na rua. | C’è molto rumore in strada.
a autoestrada | l’autostrada | Fomos pela [autoestrada]. | Siamo andati in autostrada.
a gasolina | la benzina | Temos de meter [gasolina]. | Dobbiamo fare benzina.
a portagem | il pedaggio | A [portagem] custa dois euros. | Il pedaggio costa due euro.
a carta de condução | la patente | Tenho a [carta de condução]. | Ho la patente.
viajar | viaggiare | Adoro [viajar] de comboio. | Adoro viaggiare in treno.
reservar | prenotare | Queria [reservar] um quarto. | Vorrei prenotare una camera.
cancelar | cancellare, disdire | Posso [cancelar] a reserva? | Posso disdire la prenotazione?
fazer a mala | fare la valigia | Ainda tenho de [fazer a mala]. | Devo ancora fare la valigia.
conduzir | guidare | Não gosto de [conduzir] à noite. | Non mi piace guidare di notte.
estacionar | parcheggiare | Aqui não pode [estacionar]. | Qui non può parcheggiare.
alugar | affittare, noleggiare | Queremos [alugar] um carro. | Vogliamo noleggiare un’auto.
aterrar | atterrare | O avião vai [aterrar]. | L’aereo sta per atterrare.
funcionar | funzionare | O elevador voltou a [funcionar]. | L’ascensore è tornato a funzionare.
disponível | disponibile | Há algum quarto [disponível]? | C’è qualche camera disponibile?
incluído | incluso | O pequeno-almoço está [incluído]. | La colazione è inclusa.
barulhento | rumoroso | O quarto é muito [barulhento]. | La camera è molto rumorosa.
inesquecível | indimenticabile | Foi uma viagem [inesquecível]. | È stato un viaggio indimenticabile.
através de | attraverso | Viajámos [através de] Espanha. | Abbiamo viaggiato attraverso la Spagna.
`,
  readings: [
    reading(
      'pt-read-travel',
      'Una recensione',
      'Ficámos três noites nesta pensão, perto da praia. O quarto era pequeno, mas tinha uma vista linda. O pequeno-almoço estava incluído e era ótimo. O problema foi o barulho: a rua tem muitos bares. Pedimos outro quarto e, na segunda noite, já dormimos bem.',
      '«Era», «tinha», «estava» sono imperfetti: era, aveva, stava.',
      [
        {
          prompt: 'Che cosa non è piaciuto agli ospiti?',
          options: ['Il rumore della strada', 'La colazione', 'La vista', 'Il prezzo'],
          why: '«O problema foi o barulho.»',
        },
        {
          prompt: 'Come hanno risolto?',
          options: [
            'Hanno cambiato camera',
            'Sono andati via',
            'Hanno chiamato la polizia',
            'Hanno chiuso le finestre',
          ],
          why: '«Pedimos outro quarto»: hanno chiesto un’altra camera.',
        },
      ],
    ),
  ],
});
