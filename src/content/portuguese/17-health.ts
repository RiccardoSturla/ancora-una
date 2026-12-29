import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const health = buildUnit({
  id: 'pt-health',
  title: 'Dal medico',
  goal: 'Spiegare che cosa ti fa male e capire i consigli',
  level: 'A2: cavarsela da soli',
  lessons: [
    lesson(
      'pt-it-hurts',
      {
        title: '«Dói-me» la testa',
        body: '«Doer» funziona come il nostro «fare male»: «dói-me a cabeça», mi fa male la testa. Con più cose diventa «doem-me»: «doem-me as costas». Oppure usi «ter dores de»: «tenho dores de cabeça».',
        say: 'Dói-me a cabeça. Doem-me as costas.',
        hint: 'Il soggetto è la parte del corpo: una «dói», tante «doem».',
      },
      [
        gap(
          'Mi fa male la gola',
          '___ a garganta',
          ['Dói-me', 'Doem-me', 'Doo-me', 'Me dói'],
          '«Garganta» è singolare, quindi «dói». A inizio frase il pronome va dopo.',
        ),
        gap(
          'Mi fanno male i piedi',
          '___ os pés',
          ['Doem-me', 'Dói-me', 'Doem', 'Tenho'],
          '«Os pés» è plurale: «doem-me».',
        ),
        order(
          'Ho mal di testa',
          'Tenho dores de cabeça',
          ['da', 'dói'],
          '«Ter dores de» più la parte del corpo, senza articolo.',
        ),
      ],
    ),
    lesson(
      'pt-formal-imperative',
      {
        title: '«Tome», «beba», «abra»',
        body: 'Per dare istruzioni con il lei la vocale si scambia: i verbi in -ar prendono la e, «tomar», «tome»; quelli in -er e -ir la a, «beber», «beba», «abrir», «abra». Irregolari: «vá», «faça», «venha», «esteja».',
        say: 'Tome este comprimido e beba muita água.',
        hint: 'Come in italiano: parlare, parli; prendere, prenda.',
      },
      [
        gap(
          'Prenda queste compresse',
          '___ estes comprimidos',
          ['Tome', 'Toma', 'Tomar', 'Tomo'],
          '«Tomar» è in -ar: con il lei diventa «tome».',
        ),
        gap(
          'Beva molta acqua',
          '___ muita água',
          ['Beba', 'Bebe', 'Beber', 'Bebo'],
          '«Beber» è in -er: con il lei diventa «beba».',
        ),
        choice(
          'Il medico dice «Vá para casa e descanse». Che cosa devi fare?',
          ['Andare a casa e riposare', 'Restare in ospedale', 'Tornare domani', 'Fare una passeggiata'],
          '«Vá» è l’imperativo formale di «ir».',
          'Vá para casa e descanse.',
        ),
      ],
    ),
    lesson(
      'pt-estar-com',
      {
        title: '«Estou com febre»',
        body: 'Per i sintomi e gli stati passeggeri si usa spesso «estar com»: «estou com febre», «estou com tosse», «estou com sono». «Tenho febre» va altrettanto bene.',
        say: 'Estou com febre e com tosse.',
        hint: 'Alla lettera: «sto con la febbre».',
      },
      [
        gap('Ho la tosse', 'Estou ___ tosse', ['com', 'de', 'em', 'a'], '«Estar com» più il sintomo.'),
        order(
          'Il bambino ha la febbre alta',
          'O menino está com febre alta',
          ['é', 'tem'],
          '«Estar com febre»: avere la febbre.',
        ),
      ],
    ),
    verbTable(
      'sentir-se',
      'sentirsi',
      'presente',
      'sinto-me sentes-te sente-se sentimo-nos sentem-se',
      '«Não me sinto bem»: con «não» il pronome torna davanti.',
    ),
  ],
  words: `
a saúde | la salute | O tabaco faz mal à [saúde]. | Il tabacco fa male alla salute.
a dor | il dolore | Tenho uma [dor] no braço. | Ho un dolore al braccio. | Femminile. Plurale: «dores».
a febre | la febbre | A [febre] está a baixar. | La febbre si sta abbassando.
a tosse | la tosse | Esta [tosse] não passa. | Questa tosse non passa.
a constipação | il raffreddore | É só uma [constipação]. | È solo un raffreddore. | Falso amico: la stitichezza è «prisão de ventre».
a gripe | l’influenza | Estou de cama com [gripe]. | Sono a letto con l’influenza.
a garganta | la gola | Dói-me a [garganta]. | Mi fa male la gola.
o estômago | lo stomaco | Tenho dores de [estômago]. | Ho mal di stomaco.
o sangue | il sangue | Tenho de tirar [sangue]. | Devo fare il prelievo del sangue.
o osso | l’osso | O cão tem um [osso]. | Il cane ha un osso.
a ferida | la ferita | A [ferida] está melhor. | La ferita va meglio.
a doença | la malattia | É uma [doença] rara. | È una malattia rara.
o hospital | l’ospedale | O [hospital] fica fora da cidade. | L’ospedale è fuori città.
a farmácia | la farmacia | A [farmácia] está aberta à noite. | La farmacia è aperta di notte.
a consulta | la visita medica | Tenho uma [consulta] às três. | Ho una visita alle tre.
o dentista | il dentista | Tenho medo do [dentista]. | Ho paura del dentista.
o medicamento | la medicina | Este [medicamento] é forte. | Questa medicina è forte. | «Medicina» è la facoltà o la scienza.
o comprimido | la compressa | Tome um [comprimido] por dia. | Prenda una compressa al giorno.
o xarope | lo sciroppo | O [xarope] é para a tosse. | Lo sciroppo è per la tosse.
a receita | la ricetta | Precisa de uma [receita] do médico. | Le serve una ricetta del medico. | Vale per il medico e per la cucina.
a injeção | l’iniezione | A [injeção] não dói. | L’iniezione non fa male.
a vacina | il vaccino | A criança levou a [vacina]. | Il bambino ha fatto il vaccino.
a alergia | l’allergia | Tenho [alergia] ao marisco. | Ho un’allergia ai frutti di mare.
a ambulância | l’ambulanza | A [ambulância] chegou depressa. | L’ambulanza è arrivata in fretta.
as urgências | il pronto soccorso | Fomos às [urgências] do hospital. | Siamo andati al pronto soccorso dell’ospedale.
o acidente | l’incidente | Houve um [acidente] na ponte. | C’è stato un incidente sul ponte.
o socorro | l’aiuto, il soccorso | Ela gritou por [socorro]. | Lei ha gridato aiuto.
o peso | il peso | Preciso de perder [peso]. | Devo perdere peso.
a dieta | la dieta | Estou a fazer [dieta]. | Sto facendo la dieta.
o descanso | il riposo | O médico recomendou [descanso]. | Il medico ha consigliato riposo.
saudável | sano | Come fruta, é [saudável]. | Mangia frutta, è sana.
grave | grave | A doença não é [grave]. | La malattia non è grave.
grávida | incinta | A Joana está [grávida]. | Joana è incinta.
constipado | raffreddato | Hoje estou [constipado]. | Oggi sono raffreddato. | Falso amico: non è «costipato».
doer | fare male, dolere | Isto vai [doer] um pouco. | Questo farà un po’ male.
tossir | tossire | O avô não para de [tossir]. | Il nonno non smette di tossire.
cair | cadere | Tem cuidado para não [cair]. | Stai attento a non cadere.
partir uma perna | rompersi una gamba | Cuidado, podes [partir uma perna]! | Attento, puoi romperti una gamba!
cortar | tagliare | Podes [cortar] o pão? | Puoi tagliare il pane?
sarar | guarire (di una ferita) | A ferida vai [sarar] depressa. | La ferita guarirà in fretta.
respirar | respirare | Pode [respirar] fundo? | Può respirare a fondo?
fumar | fumare | É proibido [fumar] no hospital. | È vietato fumare in ospedale.
evitar | evitare | Deve [evitar] o sal. | Deve evitare il sale.
sentir-se | sentirsi | Ele está a [sentir-se] mal. | Lui si sta sentendo male.
depressa | in fretta | Vamos [depressa] para o hospital! | Andiamo in fretta all’ospedale!
as melhoras | buona guarigione (augurio) | Adeus, [as melhoras]! | Arrivederci, buona guarigione!
`,
  readings: [
    reading(
      'pt-read-health',
      'Nello studio medico',
      '— Então, o que se passa?\n— Dói-me a garganta e estou com febre desde ontem.\n— Abra a boca, por favor. Hum... É uma gripe. Tome um comprimido de oito em oito horas e beba muita água.\n— Posso ir trabalhar?\n— Não, fique em casa três dias. As melhoras!',
      '«De oito em oito horas»: ogni otto ore. «Fique» è l’imperativo formale di «ficar».',
      [
        {
          prompt: 'Ogni quanto va presa la compressa?',
          options: ['Ogni otto ore', 'Otto volte al giorno', 'Alle otto', 'Ogni tre giorni'],
          why: '«De oito em oito horas»: ogni otto ore.',
        },
        {
          prompt: 'Che cosa dice il medico del lavoro?',
          options: [
            'Di restare a casa tre giorni',
            'Che può andarci',
            'Di andarci domani',
            'Di lavorare meno',
          ],
          why: '«Fique em casa três dias.»',
        },
      ],
    ),
  ],
});
