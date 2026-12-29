import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const freeTime = buildUnit({
  id: 'pt-free-time',
  title: 'Tempo libero e sport',
  goal: 'Parlare di hobby e usare «lo» e «la» senza ripeterti',
  lessons: [
    lesson(
      'pt-play',
      {
        title: 'Tre modi di giocare',
        body: '«Jogar» è per sport e giochi con regole: «jogar futebol», senza articolo. «Tocar» è per gli strumenti: «tocar guitarra». «Brincar» è il gioco dei bambini, e anche scherzare: «estás a brincar?».',
        say: 'Jogar futebol. Tocar guitarra. Brincar no jardim.',
        hint: 'Regole: jogar. Musica: tocar. Bambini e scherzi: brincar.',
      },
      [
        gap(
          'Mio figlio suona il pianoforte',
          'O meu filho ___ piano',
          ['toca', 'joga', 'brinca', 'faz'],
          'Gli strumenti si «toccano».',
        ),
        gap(
          'I bambini giocano in spiaggia',
          'As crianças ___ na praia',
          ['brincam', 'jogam', 'tocam', 'fazem'],
          'Giocano senza regole precise: «brincar».',
        ),
        choice(
          'Un amico ti dice «Estás a brincar!». Che cosa intende?',
          ['Stai scherzando!', 'Stai giocando bene!', 'Stai suonando!', 'Stai perdendo!'],
          '«Brincar» è anche scherzare.',
          'Estás a brincar!',
        ),
      ],
    ),
    lesson(
      'pt-object-pronouns',
      {
        title: 'Lo vedo: «vejo-o»',
        body: 'Lo, la, li, le sono «o, a, os, as», dopo il verbo con il trattino: «vejo-o», lo vedo. Con «não» tornano davanti: «não o vejo». Dopo -m diventano «no, na»: «comem-na».',
        say: 'Vejo-o. Não o vejo. Compro-a.',
        hint: 'Sono uguali agli articoli: «o livro», «leio-o».',
      },
      [
        gap(
          'Il libro? Lo leggo stasera',
          'O livro? ___ hoje à noite',
          ['Leio-o', 'O leio', 'Leio-a', 'Leio-lo'],
          '«Livro» è maschile e la frase è positiva: «leio-o».',
        ),
        gap(
          'Maria? Non la conosco',
          'A Maria? Não ___ conheço',
          ['a', 'o', 'lhe', 'ela'],
          'Con «não» il pronome va davanti al verbo.',
        ),
        mistake(
          '«Compro le mele e le mangio.» Trova l’errore',
          'Compro maçãs e como-os',
          'como-os',
          'como-as',
          '«Maçãs» è femminile plurale: «as».',
        ),
      ],
    ),
    lesson(
      'pt-lo-la',
      {
        title: 'Vederlo: «vê-lo»',
        body: 'Dopo un infinito la r cade e il pronome prende una l: «ver» più «o» fa «vê-lo», «comprar» più «a» fa «comprá-la». In -ar e -er compare un accento, in -ir no: «abri-lo».',
        say: 'Quero vê-lo. Vou comprá-la.',
        hint: 'È quasi l’italiano: vederlo, comprarla.',
      },
      [
        gap(
          'Il film? Voglio vederlo',
          'O filme? Quero ___',
          ['vê-lo', 'ver-o', 'vê-la', 'o ver'],
          '«Ver» perde la r: «vê-lo».',
        ),
        gap(
          'La bici? La compro domani',
          'A bicicleta? Vou ___ amanhã',
          ['comprá-la', 'comprar-a', 'comprá-lo', 'compra-la'],
          '«Comprar» più «a»: cade la r, arriva l’accento.',
        ),
        order(
          'Vorrei conoscerla meglio',
          'Queria conhecê-la melhor',
          ['conhecer', 'lhe'],
          '«Conhecer» più «a»: cade la r e arriva l’accento.',
        ),
      ],
    ),
    verbTable(
      'ter',
      'avere',
      'passato',
      'tive tiveste teve tivemos tiveram',
      '«Tive de sair»: ho dovuto uscire.',
    ),
    verbTable(
      'estar',
      'stare, essere',
      'passato',
      'estive estiveste esteve estivemos estiveram',
      'Uguale a «ter», con «es» davanti: «tive», «estive».',
    ),
  ],
  words: `
o tempo livre | il tempo libero | Não tenho muito [tempo livre]. | Non ho molto tempo libero.
o passatempo | il passatempo, l’hobby | Cozinhar é o meu [passatempo]. | Cucinare è il mio hobby.
o desporto | lo sport | Que [desporto] praticas? | Che sport fai?
o futebol | il calcio | Eles jogam [futebol] ao sábado. | Giocano a calcio il sabato.
o ténis de mesa | il ping-pong | Sabes jogar [ténis de mesa]? | Sai giocare a ping-pong?
a natação | il nuoto | Faço [natação] à terça. | Faccio nuoto il martedì.
o ginásio | la palestra | Vou ao [ginásio] depois do trabalho. | Vado in palestra dopo il lavoro. | Falso amico: non è il ginnasio.
o jogo | il gioco, la partita | O [jogo] começa às oito. | La partita comincia alle otto.
o jogador | il giocatore | O [jogador] é muito rápido. | Il giocatore è molto veloce.
o treinador | l’allenatore | O [treinador] está zangado. | L’allenatore è arrabbiato.
o estádio | lo stadio | O [estádio] estava cheio. | Lo stadio era pieno.
o golo | il gol | Que grande [golo]! | Che gran gol!
a bola | la palla | O cão corre atrás da [bola]. | Il cane corre dietro alla palla.
a corrida | la corsa | Ela ganhou a [corrida]. | Lei ha vinto la corsa.
o campeão | il campione | O meu primo foi [campeão]. | Mio cugino è stato campione.
a piscina | la piscina | A [piscina] abre em junho. | La piscina apre a giugno.
o parque | il parco | Há um lago no [parque]. | C’è un lago nel parco.
o passeio | la passeggiata, la gita | Demos um [passeio] pelo parque. | Abbiamo fatto una passeggiata nel parco. | È anche il marciapiede.
a caminhada | la camminata | Foi uma [caminhada] longa. | È stata una lunga camminata.
a guitarra | la chitarra | O Pedro toca [guitarra]. | Pedro suona la chitarra.
o piano | il pianoforte | Há um [piano] na sala. | C’è un pianoforte in soggiorno.
a dança | il ballo, la danza | Tenho aulas de [dança]. | Ho lezioni di ballo.
a fotografia | la fotografia | Tirei uma [fotografia] ao castelo. | Ho fatto una foto al castello.
as cartas | le carte da gioco | Vamos jogar às [cartas]? | Giochiamo a carte?
o xadrez | gli scacchi | O avô ensinou-me [xadrez]. | Il nonno mi ha insegnato gli scacchi.
o clube | il club, la squadra | Qual é o teu [clube]? | Qual è la tua squadra?
o sócio | il socio | Sou [sócio] do ginásio. | Sono socio della palestra.
nadar | nuotare | A minha filha sabe [nadar]. | Mia figlia sa nuotare.
jogar | giocare | Queres [jogar] connosco? | Vuoi giocare con noi?
tocar | suonare, toccare | Quero aprender a [tocar] piano. | Voglio imparare a suonare il pianoforte.
brincar | giocare (dei bambini), scherzare | As crianças querem [brincar]. | I bambini vogliono giocare.
dançar | ballare | Vamos [dançar] esta noite? | Andiamo a ballare stasera?
cantar | cantare | Ela gosta de [cantar] no duche. | Le piace cantare sotto la doccia.
desenhar | disegnare | O menino está a [desenhar]. | Il bambino sta disegnando.
pintar | dipingere | Vou [pintar] a parede de azul. | Dipingo la parete di blu.
pescar | pescare | O meu tio foi [pescar]. | Mio zio è andato a pescare.
treinar | allenarsi | Tenho de [treinar] mais. | Devo allenarmi di più.
vencer | vincere, sconfiggere | Esta equipa vai [vencer]. | Questa squadra vincerà.
divertir-se | divertirsi | Eles vão [divertir-se] na festa. | Si divertiranno alla festa.
aproveitar | approfittare, godersi | Quero [aproveitar] o sol. | Voglio godermi il sole.
colecionar | collezionare | Gosto de [colecionar] moedas. | Mi piace collezionare monete.
rápido | veloce | Este comboio é muito [rápido]. | Questo treno è molto veloce.
lento | lento | O elétrico é [lento]. | Il tram è lento.
zangado | arrabbiato | O João está [zangado] comigo. | João è arrabbiato con me.
ao ar livre | all’aperto | Gosto de almoçar [ao ar livre]. | Mi piace pranzare all’aperto.
em casa | in casa, a casa | Hoje ficamos [em casa]. | Oggi restiamo a casa.
um bocado | un po’, un pezzo | Descansa [um bocado]. | Riposati un po’.
`,
  readings: [
    reading(
      'pt-read-free-time',
      'Un fine settimana al parco',
      'No domingo estivemos no parque com os miúdos. Eles brincaram junto ao lago e nós jogámos às cartas. O Pedro levou a guitarra e tocou-a até à noite. A Rita queria nadar, mas a piscina ainda estava fechada. Divertimo-nos imenso!',
      '«Os miúdos» sono i bambini. «Imenso», nel parlato, vuol dire moltissimo.',
      [
        {
          prompt: 'Che cosa ha suonato Pedro?',
          options: ['La chitarra', 'Il pianoforte', 'Niente', 'Il campanello'],
          why: '«Levou a guitarra e tocou-a»: «a» sostituisce «a guitarra».',
        },
        {
          prompt: 'Perché Rita non ha nuotato?',
          options: ['La piscina era chiusa', 'Faceva freddo', 'Non sa nuotare', 'Era stanca'],
          why: '«A piscina ainda estava fechada»: era ancora chiusa.',
        },
      ],
    ),
  ],
});
