import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const feelings = buildUnit({
  id: 'pt-feelings',
  title: 'Emozioni e relazioni',
  goal: 'Dire come ti senti e parlare dei rapporti con gli altri',
  lessons: [
    lesson(
      'pt-ficar-feelings',
      {
        title: 'Diventare triste: «ficar triste»',
        body: 'Per un cambiamento di stato si usa «ficar»: «fiquei contente», sono stato contento, mi ha fatto piacere; «ficou zangada», si è arrabbiata. «Estar» descrive, «ficar» racconta il cambiamento.',
        say: 'Fiquei contente. Ela ficou zangada.',
        hint: 'Dove in italiano dici «ci sono rimasto male», il portoghese pensa uguale: «fiquei».',
      },
      [
        gap(
          'Si è arrabbiata con me',
          'Ela ___ zangada comigo',
          ['ficou', 'foi', 'era', 'fez'],
          'È un cambiamento: «ficar».',
        ),
        choice(
          '«Fiquei muito contente com a notícia.» Che cosa dice?',
          [
            'La notizia lo ha reso felice',
            'È restato a casa contento',
            'Era contento già prima',
            'Non ha capito la notizia',
          ],
          '«Ficar» più aggettivo: l’effetto di qualcosa.',
          'Fiquei muito contente com a notícia.',
        ),
      ],
    ),
    lesson(
      'pt-ter-feelings',
      {
        title: 'Paura, vergogna, voglia',
        body: 'Molte emozioni si «hanno»: «ter medo de», aver paura di; «ter vergonha de», vergognarsi di; «ter vontade de», aver voglia di; «ter ciúmes de», essere geloso di; «ter orgulho em», essere orgoglioso di.',
        say: 'Tenho medo de cães. Tenho vontade de rir.',
        hint: 'Quasi tutte vogliono «de». «Orgulho» fa eccezione con «em».',
      },
      [
        gap('Ho paura dei ragni', 'Tenho medo ___ aranhas', ['de', 'a', 'das que', 'por'], '«Ter medo de».'),
        gap(
          'Ho voglia di piangere',
          'Tenho ___ de chorar',
          ['vontade', 'medo', 'vergonha', 'saudades'],
          '«Vontade» è voglia, desiderio.',
        ),
        order('Sono orgoglioso di te', 'Tenho orgulho em ti', ['de', 'sou'], '«Orgulho» vuole «em».'),
      ],
    ),
    lesson(
      'pt-each-other',
      {
        title: 'Vedersi, conoscersi',
        body: 'Per l’azione reciproca si usano gli stessi pronomi dei riflessivi: «conhecemo-nos em Faro», ci siamo conosciuti a Faro; «eles amam-se», si amano. Nel «noi» cade la s: «vemo-nos amanhã».',
        say: 'Vemo-nos amanhã! Conhecemo-nos em Faro.',
        hint: '«Vemos» più «nos» fa «vemo-nos».',
      },
      [
        gap(
          'Ci vediamo domani!',
          '___ amanhã!',
          ['Vemo-nos', 'Vemos-nos', 'Nos vemos', 'Vemos'],
          'Davanti a «nos» cade la s del verbo.',
        ),
        gap(
          'Loro si scrivono ogni giorno',
          'Eles ___ todos os dias',
          ['escrevem-se', 'escrevem', 'se escrevem', 'escrevem-os'],
          'Frase positiva: il pronome va dopo.',
        ),
      ],
    ),
    verbTable(
      'sentir',
      'sentire, provare',
      'presente',
      'sinto sentes sente sentimos sentem',
      '«Sinto muito» è mi dispiace. Per un suono si usa «ouvir».',
    ),
    verbTable(
      'sentir',
      'sentire, provare',
      'passato',
      'senti sentiste sentiu sentimos sentiram',
      'Regolare: come tutti i verbi in -ir.',
    ),
  ],
  words: `
o amor | l’amore | O [amor] não tem idade. | L’amore non ha età.
a amizade | l’amicizia | A nossa [amizade] é antiga. | La nostra amicizia è di vecchia data.
o medo | la paura | O meu cão tem [medo] do mar. | Il mio cane ha paura del mare.
a alegria | l’allegria, la gioia | Que [alegria] ver-vos! | Che gioia vedervi!
a tristeza | la tristezza | Ela chorou de [tristeza]. | Lei ha pianto di tristezza.
a raiva | la rabbia | Senti muita [raiva]. | Ho provato molta rabbia.
a vergonha | la vergogna | Tenho [vergonha] de cantar. | Mi vergogno a cantare.
a vontade | la voglia | Tenho [vontade] de viajar. | Ho voglia di viaggiare.
o orgulho | l’orgoglio | O pai sente [orgulho] no filho. | Il padre è orgoglioso del figlio.
os ciúmes | la gelosia | O gato tem [ciúmes] do bebé. | Il gatto è geloso del neonato.
a paixão | la passione | A música é a minha [paixão]. | La musica è la mia passione.
a paciência | la pazienza | Tem [paciência], já acabo. | Abbi pazienza, finisco subito.
a confiança | la fiducia | Tenho [confiança] em ti. | Ho fiducia in te.
a esperança | la speranza | Ainda há [esperança]. | C’è ancora speranza.
o sentimento | il sentimento | É um [sentimento] estranho. | È un sentimento strano.
o abraço | l’abbraccio | Dá-me um [abraço]! | Dammi un abbraccio!
o beijo | il bacio | Dei-lhe um [beijo]. | Le ho dato un bacio.
o casal | la coppia | O [casal] vive em Faro. | La coppia vive a Faro.
o divórcio | il divorzio | O [divórcio] foi rápido. | Il divorzio è stato veloce.
o ex-marido | l’ex marito | O [ex-marido] dela é simpático. | Il suo ex marito è simpatico.
a relação | la relazione, il rapporto | Temos uma boa [relação]. | Abbiamo un buon rapporto.
o conhecido | il conoscente | É só um [conhecido] meu. | È solo un mio conoscente.
o sonho | il sogno | Tive um [sonho] estranho. | Ho fatto un sogno strano.
o desejo | il desiderio | Pede um [desejo]! | Esprimi un desiderio!
amar | amare | Vou [amar]-te sempre. | Ti amerò sempre. | Per cibi e attività si usa «adorar».
odiar | odiare | Vais [odiar] este filme. | Odierai questo film.
adorar | adorare | Vais [adorar] os Açores! | Adorerai le Azzorre!
abraçar | abbracciare | Quero [abraçar] a minha mãe. | Voglio abbracciare mia madre.
beijar | baciare | Ela quis [beijar] o noivo. | Lei ha voluto baciare lo sposo.
apaixonar-se | innamorarsi | Vais [apaixonar-te] por Lisboa. | Ti innamorerai di Lisbona. | Ci si innamora «por» qualcuno.
separar-se | separarsi | Eles vão [separar-se]. | Loro si separeranno.
perdoar | perdonare | Não consigo [perdoar] isso. | Non riesco a perdonarlo.
confiar | fidarsi | Podes [confiar] em mim. | Puoi fidarti di me.
preocupar-se | preoccuparsi | A mãe costuma [preocupar-se] muito. | La mamma di solito si preoccupa molto.
sonhar | sognare | Costumo [sonhar] com o mar. | Di solito sogno il mare. | Si sogna «com» qualcosa.
irritar | irritare | Estás a [irritar] o cão. | Stai irritando il cane.
preocupado | preoccupato | Estou [preocupado] com o exame. | Sono preoccupato per l’esame.
apaixonado | innamorato | O Rui está [apaixonado]. | Rui è innamorato.
assustado | spaventato | O gato ficou [assustado]. | Il gatto si è spaventato.
surpreendido | sorpreso | Fiquei muito [surpreendido]. | Sono rimasto molto sorpreso.
ciumento | geloso | O namorado dela é [ciumento]. | Il suo fidanzato è geloso.
orgulhoso | orgoglioso | O avô está [orgulhoso] de ti. | Il nonno è orgoglioso di te.
desiludido | deluso | Ele ficou [desiludido] connosco. | Lui è rimasto deluso da noi.
sensível | sensibile | É uma criança [sensível]. | È un bambino sensibile.
sincero | sincero | Quero ser [sincero] contigo. | Voglio essere sincero con te.
divorciado | divorziato | O meu chefe é [divorciado]. | Il mio capo è divorziato.
não faz mal | non fa niente | [Não faz mal], eu espero. | Non fa niente, aspetto.
a esposa | la consorte | A [esposa] do senhor Reis é médica. | La consorte del signor Reis è medico.
a coragem | il coraggio | É preciso ter [coragem]. | Bisogna avere coraggio.
louco | pazzo | O teu amigo é [louco]. | Il tuo amico è pazzo.
estúpido | stupido | Foi um erro [estúpido]. | È stato un errore stupido.
`,
  readings: [
    reading(
      'pt-read-feelings',
      'Come si sono conosciuti',
      'O Miguel e a Clara conheceram-se num comboio. Ela estava a chorar porque tinha perdido a mala. Ele ficou com pena e ofereceu-lhe um café. Falaram durante toda a viagem e, no fim, ele tinha vergonha de pedir o número. Foi ela que lho deu! Hoje são casados.',
      '«Tinha perdido»: aveva perso. «Lho deu»: glielo ha dato. «Ter pena»: dispiacersi per qualcuno.',
      [
        {
          prompt: 'Perché Clara piangeva?',
          options: ['Aveva perso la valigia', 'Aveva litigato', 'Aveva perso il treno', 'Era malata'],
          why: '«Tinha perdido a mala»: «mala» è valigia o borsa.',
        },
        {
          prompt: 'Chi ha dato il numero di telefono?',
          options: ['Clara', 'Miguel', 'Nessuno dei due', 'Il controllore'],
          why: '«Foi ela que lho deu!»: è stata lei a darglielo.',
        },
      ],
    ),
  ],
});
