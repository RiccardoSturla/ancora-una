import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const describingPeople = buildUnit({
  id: 'pt-describing-people',
  title: 'Com’è fatto?',
  goal: 'Descrivere una persona: aspetto e carattere',
  lessons: [
    lesson(
      'pt-dele-dela',
      {
        title: '«Seu» o «dele»?',
        body: '«O seu carro» in Portogallo di solito vuol dire «la sua macchina», signore. Per dire di lui o di lei si mette dopo «dele» o «dela»: «o carro dele», la macchina di lui. Per loro: «deles», «delas».',
        say: 'O carro dele. A casa dela.',
        hint: '«Dele» è «de» più «ele»: alla lettera, «di lui».',
      },
      [
        gap(
          'Il fratello di lei è simpatico',
          'O irmão ___ é simpático',
          ['dela', 'dele', 'seu', 'delas'],
          '«De» più «ela» fa «dela».',
        ),
        choice(
          'Uno sconosciuto ti dice «O seu cão é bonito». Di chi è il cane?',
          ['Tuo', 'Suo, di lui', 'Di sua moglie', 'Di nessuno'],
          '«Seu» si rivolge a te, con il lei.',
          'O seu cão é bonito.',
        ),
        order(
          'I loro figli sono alti',
          'Os filhos deles são altos',
          ['seus', 'dele'],
          '«Deles» è «di loro».',
        ),
      ],
    ),
    lesson(
      'pt-looks-like',
      {
        title: 'A chi somigli?',
        body: '«Parecer» è sembrare: «pareces cansado», sembri stanco. «Parecer-se com» o «ser parecido com» è somigliare: «é parecido com o pai», somiglia a suo padre.',
        say: 'Pareces cansado. És parecido com o teu pai.',
        hint: 'In portoghese si somiglia «con» qualcuno.',
      },
      [
        gap(
          'Somiglia a sua madre',
          'É parecida ___ a mãe',
          ['com', 'a', 'de', 'para'],
          '«Parecido com»: somigliante «con».',
        ),
        gap(
          'Sembri triste',
          '___ triste',
          ['Pareces', 'Pareces-te', 'Parece-se', 'Parecido'],
          'Con un aggettivo basta «parecer», senza pronome.',
        ),
      ],
    ),
    lesson(
      'pt-adjective-plurals',
      {
        title: 'Gentile, gentili: «gentil, gentis»',
        body: 'Gli aggettivi in -e hanno una sola forma: «um homem forte, uma mulher forte». Quelli in -al, -el fanno -ais, -eis: «iguais», «amáveis». Quelli in -il accentata fanno -is: «gentis». «Fácil» fa «fáceis».',
        say: 'Uma mulher forte. Pessoas gentis.',
        hint: 'La l finale cade sempre e arriva una i.',
      },
      [
        gap(
          'Sono persone gentili',
          'São pessoas ___',
          ['gentis', 'gentils', 'gentiles', 'gentil'],
          '«Gentil» al plurale fa «gentis».',
        ),
        mistake(
          '«Gli esercizi sono facili.» Trova l’errore',
          'Os exercícios são fáciles',
          'fáciles',
          'fáceis',
          'È la forma spagnola. In portoghese «fácil» fa «fáceis».',
        ),
      ],
    ),
    verbTable(
      'conhecer',
      'conoscere',
      'presente',
      'conheço conheces conhece conhecemos conhecem',
      'Davanti alla o serve la ç per tenere il suono s.',
    ),
    verbTable(
      'dizer',
      'dire',
      'presente',
      'digo dizes diz dizemos dizem',
      'La g compare solo con «eu», come in italiano.',
    ),
  ],
  words: `
o corpo | il corpo | O [corpo] precisa de descanso. | Il corpo ha bisogno di riposo.
a cabeça | la testa | Pôs o chapéu na [cabeça]. | Si è messo il cappello in testa.
o nariz | il naso | Ele tem o [nariz] grande. | Lui ha il naso grande.
a boca | la bocca | O bebé pôs a mão na [boca]. | Il neonato si è messo la mano in bocca.
a orelha | l’orecchio | O cão tem uma [orelha] preta. | Il cane ha un orecchio nero.
o braço | il braccio | O meu [braço] é forte. | Il mio braccio è forte.
o dedo | il dito | Tenho um anel no [dedo]. | Ho un anello al dito.
a perna | la gamba | A minha [perna] está melhor. | La mia gamba sta meglio. | Falso amico: la penna è «caneta».
o pé | il piede | O [pé] não cabe no sapato. | Il piede non entra nella scarpa.
as costas | la schiena | Ele dorme de [costas]. | Lui dorme sulla schiena. | Sempre plurale. Falso amico: la costa del mare è «a costa».
a barriga | la pancia | O gato tem a [barriga] cheia. | Il gatto ha la pancia piena.
o joelho | il ginocchio | Caí e magoei o [joelho]. | Sono caduto e mi sono fatto male al ginocchio.
o pescoço | il collo | A girafa tem o [pescoço] comprido. | La giraffa ha il collo lungo.
o ombro | la spalla | Tem uma mala no [ombro]. | Ha una borsa sulla spalla.
a barba | la barba | O professor tem [barba]. | Il professore ha la barba.
o bigode | i baffi | O meu avô usa [bigode]. | Mio nonno porta i baffi.
loiro | biondo | O namorado dela é [loiro]. | Il suo fidanzato è biondo.
moreno | bruno, scuro di pelle | O meu primo é [moreno]. | Mio cugino è bruno.
careca | calvo | O meu tio é [careca]. | Mio zio è calvo.
liso | liscio | Ela tem o cabelo [liso]. | Lei ha i capelli lisci.
encaracolado | riccio | O cabelo dele é [encaracolado]. | I suoi capelli sono ricci.
forte | forte | O teu irmão é muito [forte]. | Tuo fratello è molto forte.
fraco | debole | O café está muito [fraco]. | Il caffè è molto debole.
lindo | bellissimo | O bebé é [lindo]! | Il neonato è bellissimo!
a idade | l’età | Que [idade] tem o teu filho? | Quanti anni ha tuo figlio?
o feitio | il carattere | Ele tem bom [feitio]. | Lui ha un buon carattere.
amável | gentile | A tua vizinha é muito [amável]. | La tua vicina è molto gentile.
educado | educato | O rapaz é muito [educado]. | Il ragazzo è molto educato.
engraçado | buffo, divertente | O meu avô é [engraçado]. | Mio nonno è buffo.
sério | serio | O professor parece [sério]. | Il professore sembra serio.
tímido | timido | A minha filha não é [tímida]. | Mia figlia non è timida.
preguiçoso | pigro | O nosso gato é [preguiçoso]. | Il nostro gatto è pigro.
trabalhador | gran lavoratore | O Rui é muito [trabalhador]. | Rui è un gran lavoratore.
curioso | curioso | As crianças são [curiosas]. | I bambini sono curiosi.
teimoso | testardo | O burro é um animal [teimoso]. | L’asino è un animale testardo.
paciente | paziente | A avó é muito [paciente]. | La nonna è molto paziente.
nervoso | nervoso | Hoje estou um pouco [nervoso]. | Oggi sono un po’ nervoso.
calado | silenzioso, zitto | Porque estás tão [calado]? | Perché sei così silenzioso?
generoso | generoso | O teu tio é [generoso]. | Tuo zio è generoso.
honesto | onesto | Ela é uma pessoa [honesta]. | Lei è una persona onesta.
estranho | strano, insolito | O vizinho é um homem [estranho]. | Il vicino è un uomo strano. | Falso amico: uno straniero è «estrangeiro».
famoso | famoso | O pai dela é [famoso]. | Suo padre è famoso.
parecido | simile | O João é [parecido] com o avô. | João somiglia al nonno.
diferente | diverso | As irmãs são muito [diferentes]. | Le sorelle sono molto diverse.
parecer | sembrare | Vai [parecer] mentira. | Sembrerà una bugia.
sorrir | sorridere | Ela está sempre a [sorrir]. | Lei sorride sempre.
usar óculos | portare gli occhiali | Tenho de [usar óculos]. | Devo portare gli occhiali.
`,
  readings: [
    reading(
      'pt-read-describing-people',
      'Alla stazione',
      'Olá, Paula! Não posso ir à estação, mas o meu irmão vai buscar-te. Ele é alto e magro, tem o cabelo escuro e encaracolado e usa óculos. É um pouco tímido, mas muito amável. Leva um casaco vermelho. Vais vê-lo logo! Marta',
      '«Vai buscar-te»: viene a prenderti. «Leva» qui è indossa.',
      [
        {
          prompt: 'Come riconosce Paula il fratello di Marta?',
          options: ['Ha una giacca rossa', 'Ha la barba', 'È biondo', 'Ha un cappello'],
          why: '«Leva um casaco vermelho.»',
        },
        {
          prompt: 'Com’è di carattere?',
          options: ['Timido ma gentile', 'Serio e nervoso', 'Pigro', 'Molto divertente'],
          why: '«Um pouco tímido, mas muito amável.»',
        },
      ],
    ),
  ],
});
