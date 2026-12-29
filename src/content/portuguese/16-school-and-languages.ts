import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const schoolAndLanguages = buildUnit({
  id: 'pt-school-and-languages',
  title: 'Scuola e lingue',
  goal: 'Parlare di studio, fare domande e dire cosa devi fare',
  lessons: [
    lesson(
      'pt-must',
      {
        title: 'Devo, dovrei, mi serve',
        body: '«Tenho de estudar» è un obbligo: devo studiare. «Devo estudar» è più debole, quasi un consiglio o una probabilità. «Preciso de estudar» dice che ne hai bisogno. «É preciso estudar» vale per tutti: bisogna studiare.',
        say: 'Tenho de estudar. É preciso estudar.',
        hint: 'Per un vero obbligo usa «ter de»: è il più comune.',
      },
      [
        gap(
          'Devo finire i compiti',
          '___ acabar os trabalhos de casa',
          ['Tenho de', 'Tenho', 'Preciso', 'É'],
          '«Ter de» più infinito. A «preciso» manca «de».',
        ),
        choice(
          '«Ele deve estar em casa.» Che cosa vuol dire di solito?',
          [
            'Probabilmente è a casa',
            'È obbligato a stare a casa',
            'È appena uscito di casa',
            'Vorrebbe essere a casa',
          ],
          '«Dever» spesso indica una probabilità, come in italiano.',
          'Ele deve estar em casa.',
        ),
        order(
          'Bisogna parlare piano',
          'É preciso falar devagar',
          ['de', 'preciso-me'],
          '«É preciso» più infinito, senza «de».',
        ),
      ],
    ),
    lesson(
      'pt-e-que',
      {
        title: 'Le domande con «é que»',
        body: 'Nel parlato i portoghesi allungano le domande con «é que», che non cambia il senso: «onde moras?» diventa «onde é que moras?». Per il perché è quasi obbligatorio: «porque é que estudas português?».',
        say: 'Onde é que moras? Porque é que estudas português?',
        hint: 'È come il francese «est-ce que»: suono in più, stesso significato.',
      },
      [
        choice(
          '«Quando é que chegas?» vuol dire…',
          ['Quando arrivi?', 'Quando è che sei?', 'Perché arrivi?', 'Chi arriva?'],
          '«É que» non aggiunge significato.',
          'Quando é que chegas?',
        ),
        order(
          'Perché studi il portoghese?',
          'Porque é que estudas português',
          ['o', 'quando'],
          'Dopo «porque» la domanda vuole «é que».',
        ),
      ],
    ),
    lesson(
      'pt-por-para',
      {
        title: '«Por» o «para»?',
        body: '«Para» guarda avanti: scopo, destinatario, meta. «Estudo para o exame», «é para ti». «Por» guarda indietro o attraverso: causa, passaggio, scambio, durata. «Obrigado por tudo», «passo por Lisboa».',
        say: 'É para ti. Obrigado por tudo.',
        hint: 'Freccia in avanti: «para». Motivo o passaggio: «por».',
      },
      [
        gap(
          'Questo libro è per te',
          'Este livro é ___ ti',
          ['para', 'por', 'pelo', 'a'],
          'Il destinatario vuole «para».',
        ),
        gap(
          'Grazie per l’aiuto',
          'Obrigado ___ ajuda',
          ['pela', 'para a', 'por o', 'da'],
          'Si ringrazia «por». «Por» più «a» fa «pela».',
        ),
        mistake(
          '«Studio per imparare.» Trova l’errore',
          'Estudo por aprender',
          'por',
          'para',
          'È uno scopo: «para».',
        ),
      ],
    ),
    verbTable(
      'ler',
      'leggere',
      'presente',
      'leio lês lê lemos leem',
      'La i di «leio» sparisce nelle altre forme.',
    ),
    verbTable(
      'ouvir',
      'ascoltare, sentire',
      'presente',
      'ouço ouves ouve ouvimos ouvem',
      'In Portogallo si dice anche «oiço», con lo stesso significato.',
    ),
  ],
  words: `
a escola | la scuola | A [escola] fica perto de casa. | La scuola è vicina a casa.
a universidade | l’università | Estudo na [universidade] do Porto. | Studio all’università di Porto.
o aluno | l’alunno, lo studente | O [aluno] fez uma boa pergunta. | L’alunno ha fatto una buona domanda.
a turma | la classe (gruppo) | A minha [turma] tem vinte alunos. | La mia classe ha venti alunni.
a aula | la lezione | A [aula] de português é às seis. | La lezione di portoghese è alle sei. | Falso amico: l’aula è «sala de aula».
o curso | il corso | O [curso] dura três meses. | Il corso dura tre mesi.
o exame | l’esame | O [exame] é na próxima semana. | L’esame è la prossima settimana.
a nota | il voto, la banconota | Tive uma boa [nota]. | Ho preso un buon voto.
os trabalhos de casa | i compiti | Já fiz os [trabalhos de casa]. | Ho già fatto i compiti.
o exercício | l’esercizio | Este [exercício] é fácil. | Questo esercizio è facile.
a pergunta | la domanda | Tenho uma [pergunta]. | Ho una domanda.
a resposta | la risposta | A [resposta] está certa. | La risposta è giusta.
a dúvida | il dubbio | Tenho uma [dúvida] sobre isto. | Ho un dubbio su questo.
a palavra | la parola | Não conheço esta [palavra]. | Non conosco questa parola.
a frase | la frase | Lê a [frase] em voz alta. | Leggi la frase ad alta voce.
o significado | il significato | Qual é o [significado] desta palavra? | Qual è il significato di questa parola?
a página | la pagina | Abram o livro na [página] dez. | Aprite il libro a pagina dieci.
o dicionário | il dizionario | Procura a palavra no [dicionário]. | Cerca la parola nel dizionario.
o caderno | il quaderno | Escreve no [caderno]. | Scrivi sul quaderno.
a caneta | la penna | Emprestas-me a [caneta]? | Mi presti la penna?
o lápis | la matita | O [lápis] está partido. | La matita è rotta.
a mochila | lo zaino | A [mochila] pesa muito. | Lo zaino pesa molto.
o quadro | la lavagna, il quadro | O professor escreve no [quadro]. | Il professore scrive alla lavagna.
a biblioteca | la biblioteca | Costumo estudar na [biblioteca]. | Di solito studio in biblioteca. | Una libreria, dove i libri si comprano, è «livraria».
a matemática | la matematica | Nunca gostei de [matemática]. | Non mi è mai piaciuta la matematica.
a ciência | la scienza | Ele escreve sobre [ciência]. | Lui scrive di scienza.
o francês | il francese | O [francês] é difícil para mim. | Il francese è difficile per me.
o alemão | il tedesco | O meu primo sabe [alemão]. | Mio cugino sa il tedesco.
a pronúncia | la pronuncia | A tua [pronúncia] é muito boa. | La tua pronuncia è molto buona.
o sotaque | l’accento (modo di parlare) | Ela tem [sotaque] brasileiro. | Lei ha l’accento brasiliano.
estrangeiro | straniero | Sou [estrangeiro], fale devagar. | Sono straniero, parli piano.
ensinar | insegnare | Ela quer [ensinar] português. | Lei vuole insegnare portoghese.
perceber | capire | Não consigo [perceber] nada. | Non riesco a capire niente. | Falso amico: non è percepire.
repetir | ripetere | Pode [repetir] a pergunta? | Può ripetere la domanda?
traduzir | tradurre | Podes [traduzir] esta frase? | Puoi tradurre questa frase?
corrigir | correggere | Pode [corrigir] o meu texto? | Può correggere il mio testo?
praticar | praticare, esercitarsi | Preciso de [praticar] mais. | Ho bisogno di esercitarmi di più.
melhorar | migliorare | Quero [melhorar] o meu português. | Voglio migliorare il mio portoghese.
querer dizer | voler dire, significare | O que [quer dizer] esta palavra? | Che cosa vuol dire questa parola?
faltar | mancare | Não podes [faltar] à aula. | Non puoi mancare alla lezione.
passar | passare, superare | Espero [passar] no exame. | Spero di superare l’esame.
certo | giusto, corretto | O teu exercício está [certo]. | Il tuo esercizio è giusto.
errado | sbagliato | O número está [errado]. | Il numero è sbagliato.
fácil | facile | O exame foi muito [fácil]. | L’esame è stato molto facile.
difícil | difficile | O alemão é [difícil]. | Il tedesco è difficile.
interessante | interessante | O curso é muito [interessante]. | Il corso è molto interessante.
aborrecido | noioso | O livro é um pouco [aborrecido]. | Il libro è un po’ noioso.
outra vez | un’altra volta, di nuovo | Lê o texto [outra vez]. | Leggi il testo un’altra volta.
sobre | su, riguardo a | O livro é [sobre] Portugal. | Il libro parla del Portogallo.
apenas | soltanto (formale) | Tenho [apenas] uma pergunta. | Ho soltanto una domanda.
compreender | comprendere | Quero [compreender] a frase. | Voglio comprendere la frase.
o teste | il test, la verifica | O [teste] tem dez perguntas. | Il test ha dieci domande.
`,
  readings: [
    reading(
      'pt-read-school',
      'Corso di portoghese',
      'Curso de português para estrangeiros. Aulas às terças e quintas, das sete às oito e meia da noite. Turmas pequenas, com dez alunos no máximo. Não é preciso saber português para começar. O primeiro exame é em junho. Traga um caderno e muita vontade de falar!',
      '«Não é preciso» è non serve. «Traga» è porti.',
      [
        {
          prompt: 'Quante volte a settimana c’è lezione?',
          options: ['Due', 'Una', 'Tre', 'Tutti i giorni'],
          why: '«Às terças e quintas»: il martedì e il giovedì.',
        },
        {
          prompt: 'Chi può iscriversi?',
          options: [
            'Anche chi parte da zero',
            'Solo chi parla già portoghese',
            'Solo i portoghesi',
            'Solo chi ha superato l’esame',
          ],
          why: '«Não é preciso saber português para começar.»',
        },
      ],
    ),
  ],
});
