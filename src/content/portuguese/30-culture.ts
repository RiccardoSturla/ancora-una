import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const culture = buildUnit({
  id: 'pt-culture',
  title: 'Musica, cinema, libri',
  goal: 'Parlare di quello che guardi, leggi e ascolti',
  lessons: [
    lesson(
      'pt-reported-speech',
      {
        title: 'Ha detto che…',
        body: '«Disse que» più il verbo: se l’altro parlava al presente, di solito si passa all’imperfetto. «Estou cansado» diventa «disse que estava cansado». Per un ordine si usa «pedir para»: «pediu-me para esperar».',
        say: 'Ele disse que estava cansado.',
        hint: 'Come in italiano: ha detto che era stanco.',
      },
      [
        gap(
          'Ha detto che era malato',
          'Ele disse que ___ doente',
          ['estava', 'esteve', 'está sendo', 'foi'],
          'Presente riportato al passato: imperfetto.',
        ),
        order(
          'Mi ha chiesto di aspettare',
          'Pediu-me para esperar',
          ['de', 'esperei'],
          '«Pedir para» più infinito.',
        ),
      ],
    ),
    lesson(
      'pt-both-pronouns',
      {
        title: 'Me lo dai? «Dás-mo?»',
        body: 'I due pronomi si fondono: «me» più «o» fa «mo», «te» più «o» fa «to», «lhe» più «o» fa «lho». «Ele deu-mo», me lo ha dato. Nel parlato molti evitano la fusione: basta riconoscerla.',
        say: 'Ele deu-mo. Eu dei-lho.',
        hint: 'Mo: me lo. To: te lo. Lho: glielo.',
      },
      [
        choice(
          '«O livro? A Ana deu-mo.» Che cosa è successo?',
          ['Ana me lo ha dato', 'Ana te lo ha dato', 'L’ho dato ad Ana', 'Ana lo ha perso'],
          '«Mo» è «me» più «o».',
          'A Ana deu-mo.',
        ),
        choice(
          '«Já lho disse» vuol dire…',
          ['Gliel’ho già detto', 'Me l’ha già detto', 'Te l’ho già detto', 'L’ho già sentito'],
          '«Lho» è «lhe» più «o»: glielo.',
          'Já lho disse.',
        ),
      ],
    ),
    lesson(
      'pt-exclamations',
      {
        title: 'Che bello! Che peccato!',
        body: '«Que» forma quasi ogni esclamazione: «que giro!», che carino!; «que seca!», che noia!; «que fixe!», che figo!. «Giro» e «fixe» si usano solo in Portogallo e suonano molto naturali.',
        say: 'Que giro! Que fixe! Que seca!',
        hint: '«Giro» non è un giro: è carino.',
      },
      [
        choice(
          'Un’amica vede le tue scarpe e dice «Que giras!». Che cosa pensa?',
          ['Che sono carine', 'Che girano', 'Che sono strane', 'Che sono strette'],
          '«Giro, gira» è carino. Al plurale femminile «giras».',
          'Que giras!',
        ),
        choice(
          'Il film è lunghissimo e il tuo amico sospira «Que seca!». Come lo trova?',
          ['Noioso', 'Bellissimo', 'Triste', 'Divertente'],
          '«Seca» è siccità, ma nel parlato è una noia.',
          'Que seca!',
        ),
      ],
    ),
    verbTable('ler', 'leggere', 'passato', 'li leste leu lemos leram', '«Leu», ha letto: come «comeu».'),
    verbTable('ir', 'andare', 'imperfetto', 'ia ias ia íamos iam', '«Eu ia dizer isso»: stavo per dirlo.'),
  ],
  words: `
a cultura | la cultura | Gosto da [cultura] portuguesa. | Mi piace la cultura portoghese.
o cinema | il cinema | O [cinema] fica no centro comercial. | Il cinema è nel centro commerciale.
o filme | il film | Este [filme] é legendado. | Questo film ha i sottotitoli.
a série | la serie | Estou a ver uma [série] nova. | Sto guardando una nuova serie.
a legenda | il sottotitolo, la didascalia | Não consigo ler a [legenda]. | Non riesco a leggere il sottotitolo. | Falso amico: una leggenda è «lenda».
o ator | l’attore | O [ator] principal é português. | L’attore principale è portoghese.
a atriz | l’attrice | A [atriz] ganhou um prémio. | L’attrice ha vinto un premio.
o realizador | il regista | O [realizador] tem noventa anos. | Il regista ha novant’anni.
o teatro | il teatro | Vamos ao [teatro] na sexta? | Andiamo a teatro venerdì?
o palco | il palco | O cantor subiu ao [palco]. | Il cantante è salito sul palco.
o espetáculo | lo spettacolo | O [espetáculo] durou duas horas. | Lo spettacolo è durato due ore.
o concerto | il concerto | O [concerto] foi cancelado. | Il concerto è stato annullato.
a canção | la canzone | Esta [canção] é muito triste. | Questa canzone è molto triste.
o fado | il fado | O [fado] fala de saudade. | Il fado parla di nostalgia.
o cantor | il cantante | O [cantor] tem uma voz bonita. | Il cantante ha una bella voce.
a voz | la voce | Perdi a [voz] no concerto. | Ho perso la voce al concerto.
a banda | la band | A [banda] vem do Porto. | La band viene da Porto.
o romance | il romanzo | Estou a ler um [romance]. | Sto leggendo un romanzo.
o poema | la poesia (testo) | Aprendi este [poema] na escola. | Ho imparato questa poesia a scuola.
o capítulo | il capitolo | Só falta um [capítulo]. | Manca solo un capitolo.
a personagem | il personaggio | A [personagem] principal morre. | Il personaggio principale muore.
a revista | la rivista | Li isso numa [revista]. | L’ho letto in una rivista.
a exposição | la mostra | A [exposição] acaba no domingo. | La mostra finisce domenica.
a arte | l’arte | Não percebo muito de [arte]. | Non mi intendo molto di arte.
a pintura | la pittura, il dipinto | Esta [pintura] é do século vinte. | Questo dipinto è del ventesimo secolo.
o pintor | il pittore | O [pintor] nasceu aqui. | Il pittore è nato qui.
o azulejo | la piastrella dipinta | A igreja tem um [azulejo] famoso. | La chiesa ha una piastrella dipinta famosa. | Decorano case, chiese e stazioni in tutto il Portogallo.
o prémio | il premio | Este escritor ganhou um [prémio]. | Questo scrittore ha vinto un premio.
o público | il pubblico | O [público] adorou o concerto. | Il pubblico ha adorato il concerto.
o desenho animado | il cartone animato | O meu filho vê um [desenho animado]. | Mio figlio guarda un cartone animato.
o episódio | l’episodio | O último [episódio] é o melhor. | L’ultimo episodio è il migliore.
o canal | il canale | Muda de [canal], por favor. | Cambia canale, per favore.
a publicidade | la pubblicità | Há muita [publicidade]. | C’è molta pubblicità.
o assunto | l’argomento | Não conheço o [assunto]. | Non conosco l’argomento.
gravar | registrare | Vou [gravar] o programa. | Registro il programma.
assistir | assistere | Fomos [assistir] a um concerto. | Siamo andati ad assistere a un concerto.
representar | recitare, rappresentare | Ela sabe [representar]. | Lei sa recitare.
recomendar | raccomandare | Podes [recomendar] um livro? | Puoi raccomandare un libro?
rir-se | farsi una risata | O público começou a [rir-se]. | Il pubblico si è messo a ridere.
aborrecer-se | annoiarsi | Vais [aborrecer-te] com este filme. | Ti annoierai con questo film.
giro | carino | Que filme tão [giro]! | Che film carino!
fixe | figo, forte | O concerto foi muito [fixe]. | Il concerto è stato fortissimo. | Si legge «fisce». In Brasile si dice «legal».
popular | popolare | É uma canção muito [popular]. | È una canzone molto popolare.
emocionante | emozionante | O fim foi [emocionante]. | Il finale è stato emozionante.
esgotado | esaurito | O espetáculo está [esgotado]. | Lo spettacolo è esaurito.
em direto | in diretta | O jogo passa [em direto]. | La partita va in diretta.
a rádio | la radio | Ouço [rádio] no carro. | Ascolto la radio in macchina.
criar | creare | Eles vão [criar] uma banda. | Creeranno una band.
`,
  readings: [
    reading(
      'pt-read-culture',
      'Il fado',
      'O fado nasceu nos bairros pobres de Lisboa, no século dezanove. O fadista canta acompanhado por uma guitarra portuguesa, e o público ouve em silêncio. As canções falam de amor, do mar e de saudade. Em Coimbra há outro fado, cantado por estudantes. Desde 2011 é património da UNESCO.',
      '«Fadista» è chi canta il fado. «Em silêncio», in silenzio.',
      [
        {
          prompt: 'Che cosa ci si aspetta dal pubblico?',
          options: ['Che ascolti in silenzio', 'Che canti', 'Che balli', 'Che batta le mani a tempo'],
          why: '«O público ouve em silêncio.»',
        },
        {
          prompt: 'Chi canta il fado di Coimbra?',
          options: ['Gli studenti', 'I pescatori', 'Le donne anziane', 'I turisti'],
          why: '«Cantado por estudantes.»',
        },
      ],
    ),
  ],
});
