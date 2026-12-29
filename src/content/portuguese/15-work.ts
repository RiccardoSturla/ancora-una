import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const work = buildUnit({
  id: 'pt-work',
  title: 'Il lavoro',
  goal: 'Dire che lavoro fai, da quanto tempo e come va',
  lessons: [
    lesson(
      'pt-jobs',
      {
        title: 'Faccio il medico: «sou médico»',
        body: 'Per il mestiere si usa «ser» senza articolo: «sou médica». Il femminile di solito è in -a: «professora», «enfermeira». I nomi in -ista non cambiano: «o dentista, a dentista».',
        say: 'Sou médica. Ele é professor.',
        hint: 'Niente «fare» e niente articolo: «sou» e il mestiere.',
      },
      [
        order(
          'Lei fa l’infermiera',
          'Ela é enfermeira',
          ['faz', 'uma'],
          'Con i mestieri basta «ser», senza articolo.',
        ),
        mistake(
          '«Faccio il cuoco.» Trova l’errore',
          'Faço cozinheiro num hotel',
          'Faço',
          'Sou',
          'Il mestiere si dice con «ser».',
        ),
        choice(
          'Come si dice «la giornalista»?',
          ['A jornalista', 'A jornalisto', 'A jornalistra', 'O jornalista'],
          'Quelli in -ista cambiano solo l’articolo.',
          'A jornalista.',
        ),
      ],
    ),
    lesson(
      'pt-ha-desde',
      {
        title: 'Da due anni: «há dois anos»',
        body: '«Há» indica anche una durata: «trabalho aqui há dois anos», lavoro qui da due anni. Per il momento d’inizio si usa «desde»: «desde 2024», «desde maio». Con un passato, «há» vale «fa»: «cheguei há uma hora».',
        say: 'Trabalho aqui há dois anos. Trabalho aqui desde maio.',
        hint: 'Quantità di tempo: «há». Punto di partenza: «desde».',
      },
      [
        gap(
          'Vivo qui da tre anni',
          'Vivo aqui ___ três anos',
          ['há', 'desde', 'de', 'para'],
          'Tre anni è una durata: «há».',
        ),
        gap(
          'Lavoro qui da gennaio',
          'Trabalho aqui ___ janeiro',
          ['desde', 'há', 'de', 'em'],
          'Gennaio è il punto di partenza: «desde».',
        ),
        order(
          'Sono arrivato un’ora fa',
          'Cheguei há uma hora',
          ['desde', 'faz'],
          'Con il passato «há» vuol dire «fa».',
          ['Há uma hora cheguei'],
        ),
      ],
    ),
    lesson(
      'pt-vir-ir',
      {
        title: 'Vengo o vado?',
        body: '«Vir» è verso chi parla, «ir» è lontano da chi parla. Al telefono, se un amico ti aspetta, dici «já vou», non «já venho». «Já venho» vuol dire torno subito.',
        say: 'Já vou! Já venho!',
        hint: 'L’italiano dice «vengo da te»; il portoghese dice «vou a tua casa».',
      },
      [
        choice(
          'Un amico ti chiama dalla cucina: «O jantar está pronto!». Rispondi…',
          ['Já vou!', 'Já venho!', 'Já vim!', 'Já foi!'],
          'Ti sposti verso di lui: per te è «ir».',
          'Já vou!',
        ),
        choice(
          'Un collega esce e dice «Já venho». Che cosa intende?',
          ['Torno subito', 'Me ne vado', 'Sono arrivato', 'Vieni con me'],
          '«Vir» è verso il punto in cui si trova adesso.',
          'Já venho.',
        ),
      ],
    ),
    verbTable(
      'vir',
      'venire',
      'presente',
      'venho vens vem vimos vêm',
      '«Vem» e «vêm»: come «tem» e «têm», cambia solo l’accento.',
    ),
    verbTable(
      'trazer',
      'portare qui',
      'presente',
      'trago trazes traz trazemos trazem',
      'Come «dizer»: «digo», «trago».',
    ),
  ],
  words: `
o emprego | l’impiego, il posto di lavoro | Ando à procura de [emprego]. | Sto cercando lavoro.
a empresa | l’azienda | A [empresa] tem vinte pessoas. | L’azienda ha venti persone.
o chefe | il capo | O meu [chefe] é português. | Il mio capo è portoghese.
o colega | il collega | O meu [colega] está de férias. | Il mio collega è in ferie.
a reunião | la riunione | A [reunião] começa às dez. | La riunione comincia alle dieci.
o professor | il professore, l’insegnante | O [professor] fala devagar. | Il professore parla piano.
o médico | il medico | O [médico] chega às nove. | Il medico arriva alle nove.
a enfermeira | l’infermiera | A [enfermeira] é muito simpática. | L’infermiera è molto simpatica.
o advogado | l’avvocato | Preciso de um [advogado]. | Mi serve un avvocato.
o engenheiro | l’ingegnere | O marido dela é [engenheiro]. | Suo marito è ingegnere.
o cozinheiro | il cuoco | O [cozinheiro] é italiano. | Il cuoco è italiano.
o polícia | il poliziotto | O [polícia] ajudou a senhora. | Il poliziotto ha aiutato la signora. | «A polícia» è anche il corpo di polizia.
o bombeiro | il pompiere | O meu primo é [bombeiro]. | Mio cugino è pompiere.
o motorista | l’autista | O [motorista] não falou. | L’autista non ha parlato.
o vendedor | il venditore | O [vendedor] fez um desconto. | Il venditore ha fatto uno sconto.
o agricultor | l’agricoltore | O meu avô era [agricultor]. | Mio nonno era agricoltore.
o carpinteiro | il falegname | O [carpinteiro] fez esta mesa. | Il falegname ha fatto questo tavolo.
o cabeleireiro | il parrucchiere | Vou ao [cabeleireiro] amanhã. = Amanhã vou ao cabeleireiro. | Domani vado dal parrucchiere.
o jornalista | il giornalista | O [jornalista] fez uma pergunta. | Il giornalista ha fatto una domanda.
o escritor | lo scrittore | O [escritor] vive em Lisboa. | Lo scrittore vive a Lisbona.
o reformado | il pensionato | O meu pai já é [reformado]. | Mio padre è già in pensione.
o desempregado | il disoccupato | O Paulo está [desempregado]. | Paulo è disoccupato.
o salário | lo stipendio | O [salário] é baixo. | Lo stipendio è basso.
as férias | le ferie, le vacanze | As [férias] são em agosto. | Le ferie sono ad agosto. | Falso amico: «feira» è il mercato o la fiera.
o horário | l’orario | O [horário] é bom. | L’orario è buono.
o turno | il turno | Hoje faço o [turno] da noite. | Oggi faccio il turno di notte.
o cliente | il cliente | O [cliente] tem sempre razão. | Il cliente ha sempre ragione.
o computador | il computer | O [computador] está desligado. | Il computer è spento.
a impressora | la stampante | A [impressora] não tem papel. | La stampante non ha carta.
o papel | la carta | Escreve o nome neste [papel]. | Scrivi il nome su questo foglio.
o projeto | il progetto | O [projeto] acaba em junho. | Il progetto finisce a giugno.
a entrevista | il colloquio, l’intervista | Amanhã tenho uma [entrevista]. | Domani ho un colloquio.
a carreira | la carriera | Ela tem uma boa [carreira]. | Lei ha una buona carriera.
a experiência | l’esperienza | Tenho cinco anos de [experiência]. | Ho cinque anni di esperienza.
o erro | l’errore | Há um [erro] no texto. | C’è un errore nel testo.
ganhar | guadagnare, vincere | Quero [ganhar] mais dinheiro. | Voglio guadagnare più soldi.
enviar | inviare | Podes [enviar] o documento? | Puoi inviare il documento?
assinar | firmare | Tem de [assinar] aqui. | Deve firmare qui.
explicar | spiegare | Pode [explicar] outra vez? | Può spiegare un’altra volta?
resolver | risolvere | Vamos [resolver] o problema. | Risolveremo il problema.
construir | costruire | Eles vão [construir] uma ponte. | Costruiranno un ponte.
despedir-se | licenziarsi, congedarsi | Ele quer [despedir-se] do emprego. | Lui vuole licenziarsi.
reunir | riunire | Vou [reunir] a equipa. | Riunisco la squadra.
a equipa | la squadra | A nossa [equipa] é pequena. | La nostra squadra è piccola.
importante | importante | A reunião é muito [importante]. | La riunione è molto importante.
urgente | urgente | Este trabalho é [urgente]. | Questo lavoro è urgente.
ligado | acceso, collegato | A impressora está [ligada]. | La stampante è accesa.
`,
  readings: [
    reading(
      'pt-read-work',
      'Un nuovo lavoro',
      'A Sofia é engenheira e trabalha em Aveiro há três anos. Gosta da equipa, mas o horário é difícil: às vezes faz o turno da noite. Ontem teve uma entrevista numa empresa do Porto. O salário é mais baixo, mas pode trabalhar em casa.',
      '«Teve» è il passato di «ter»: ha avuto. «Mais baixo» è più basso.',
      [
        {
          prompt: 'Da quanto tempo Sofia lavora ad Aveiro?',
          options: ['Da tre anni', 'Da ieri', 'Da tre mesi', 'Da un anno'],
          why: '«Trabalha em Aveiro há três anos.»',
        },
        {
          prompt: 'Qual è il vantaggio del nuovo lavoro?',
          options: ['Può lavorare da casa', 'Paga di più', 'Il capo è simpatico', 'È vicino al mare'],
          why: '«O salário é mais baixo, mas pode trabalhar em casa.»',
        },
      ],
    ),
  ],
});
