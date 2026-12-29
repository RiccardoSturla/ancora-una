import { buildUnit, reading, verbTable } from './build';

export const firstContact = buildUnit({
  id: 'pt-first-contact',
  title: 'Primi contatti',
  goal: 'Salutare, ringraziare, scusarti e presentarti',
  level: 'A1: le basi',
  lessons: [
    {
      id: 'pt-greetings',
      lesson: {
        title: 'Il saluto segue la luce',
        body: '«Bom dia» vale fino all’ora di pranzo, «boa tarde» nel pomeriggio e «boa noite» da quando fa buio. A differenza della nostra buonanotte, «boa noite» si dice anche quando arrivi.',
        say: 'Bom dia. Boa tarde. Boa noite.',
      },
      hint: 'Guarda fuori: mattina «bom dia», pomeriggio «boa tarde», buio «boa noite».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Sono le quattro del pomeriggio ed entri in un negozio. Cosa dici?',
          options: ['Boa tarde', 'Bom dia', 'Boa noite', 'Até logo'],
          why: 'Dal pranzo fino al buio si usa «boa tarde».',
          say: 'Boa tarde.',
        },
        {
          type: 'gap',
          prompt: 'Buongiorno, signora Ana',
          text: '___ dia, dona Ana',
          options: ['Bom', 'Boa', 'Bem', 'Buon'],
          why: '«Dia» è maschile anche se finisce per a, quindi «bom». «Tarde» e «noite» sono femminili.',
          say: 'Bom dia, dona Ana.',
        },
        {
          type: 'order',
          prompt: 'Buonasera a tutti',
          answer: 'Boa noite a todos',
          extra: ['Bom', 'tudo'],
          why: '«Todos» sono tutti, «tudo» è tutto.',
          say: 'Boa noite a todos.',
        },
      ],
    },
    {
      id: 'pt-thanks',
      lesson: {
        title: '«Grazie» dipende da chi parla',
        body: 'In portoghese il grazie concorda con chi lo dice, non con chi lo riceve. Un uomo dice «obrigado», una donna «obrigada», a chiunque si rivolga. È come dire «obbligato» e «obbligata».',
        say: 'Obrigado. Obrigada.',
      },
      hint: 'Pensa a «ti sono obbligato»: la parola descrive chi ringrazia.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Una donna ringrazia un uomo. Cosa dice?',
          options: ['Obrigada', 'Obrigado', 'Obrigados', 'Prego'],
          why: 'Conta chi parla: una donna dice sempre «obrigada».',
          say: 'Obrigada.',
        },
        {
          type: 'choice',
          prompt: 'Ti dicono «Obrigado!». Come rispondi «prego»?',
          options: ['De nada', 'Prego', 'Por favor', 'Desculpe'],
          why: '«Prego» in portoghese è un chiodo, e anche un panino con la carne.',
          say: 'De nada.',
        },
        {
          type: 'mistake',
          prompt: 'Parla Maria. Quale parola è sbagliata?',
          sentence: 'Muito obrigado pela ajuda',
          wrong: 'obrigado',
          fix: 'obrigada',
          why: 'Maria è una donna, quindi dice «muito obrigada». «Muito» invece non cambia.',
          say: 'Muito obrigada pela ajuda.',
        },
      ],
    },
    {
      id: 'pt-please',
      lesson: {
        title: 'Due modi di dire «per favore»',
        body: '«Por favor» va sempre bene. In Portogallo sentirai spessissimo anche «se faz favor», che serve pure a chiamare il cameriere o a richiamare l’attenzione di qualcuno.',
        say: 'Um café, se faz favor.',
      },
      hint: 'Alla lettera «se faz favor» è «se fa favore».',
      exercises: [
        {
          type: 'choice',
          prompt: 'A Lisbona un cliente alza la mano e dice «Se faz favor!». Cosa vuole?',
          options: ['Chiamare il cameriere', 'Ringraziare', 'Protestare', 'Salutare'],
          why: 'Vuol dire «per favore», ma si usa anche come il nostro «scusi!».',
        },
        {
          type: 'order',
          prompt: 'Un caffè, per favore',
          answer: 'Um café por favor',
          accept: ['Por favor um café'],
          extra: ['uma', 'obrigado'],
          why: '«Café» è maschile come in italiano. A Lisbona l’espresso si chiama anche «bica».',
          say: 'Um café, por favor.',
        },
        {
          type: 'gap',
          prompt: 'Il conto, per favore',
          text: 'A conta, se ___ favor',
          options: ['faz', 'por', 'fica', 'está'],
          why: '«Faz» è la terza persona di «fazer», fare.',
          say: 'A conta, se faz favor.',
        },
      ],
    },
    {
      id: 'pt-sorry',
      lesson: {
        title: 'Scusa, scusi, permesso',
        body: 'A un amico dici «desculpa», a uno sconosciuto «desculpe». Se invece devi solo passare tra la gente, come il nostro «permesso», dici «com licença».',
        say: 'Desculpe. Com licença.',
      },
      hint: '«Desculpe» è per il lei, «desculpa» per il tu. «Com licença» chiede spazio, non perdono.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Devi scendere dal tram e c’è gente davanti alla porta. Cosa dici?',
          options: ['Com licença', 'Desculpa', 'De nada', 'Tudo bem'],
          why: '«Com licença» è il nostro «permesso».',
          say: 'Com licença.',
        },
        {
          type: 'choice',
          prompt: 'Hai urtato una signora anziana. Cosa le dici?',
          options: ['Desculpe', 'Desculpa', 'Com licença', 'Obrigado'],
          why: 'Con chi non conosci si usa la forma di cortesia: «desculpe».',
          say: 'Desculpe.',
        },
        {
          type: 'gap',
          prompt: 'Scusa, Pedro, sono in ritardo',
          text: '___, Pedro, estou atrasado',
          options: ['Desculpa', 'Desculpe', 'Licença', 'Obrigado'],
          why: 'A Pedro dai del tu, quindi «desculpa».',
          say: 'Desculpa, Pedro, estou atrasado.',
        },
      ],
    },
    {
      id: 'pt-how-are-you',
      lesson: {
        title: '«Tudo bem?» è domanda e risposta',
        body: 'Alla lettera è «tutto bene?». Puoi rispondere con le stesse parole: «Tudo bem, e contigo?». Con chi non conosci si dice «Como está?», con un amico «Como estás?».',
        say: 'Olá, tudo bem?',
      },
      hint: 'La s finale segna il tu: «estás» è «stai», «está» è «sta».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Un’amica ti chiede «Tudo bem?». Qual è una risposta naturale?',
          options: ['Tudo bem, e contigo?', 'De nada', 'Boa noite', 'Com licença'],
          why: '«E contigo?» è «e tu?», alla lettera «e con te?».',
          say: 'Tudo bem, e contigo?',
        },
        {
          type: 'gap',
          prompt: 'Buongiorno, signor Silva, come sta?',
          text: 'Bom dia, senhor Silva, como ___?',
          options: ['está', 'estás', 'estou', 'é'],
          why: 'Con il signor Silva serve la terza persona, come il nostro «lei».',
          say: 'Bom dia, senhor Silva, como está?',
        },
        {
          type: 'order',
          prompt: 'Ciao Ana, come stai?',
          answer: 'Olá Ana como estás',
          accept: ['Olá como estás Ana'],
          extra: ['está', 'és'],
          why: 'Con Ana usi il tu: «estás». «És» viene da «ser» e chiederebbe com’è fatta.',
          say: 'Olá Ana, como estás?',
        },
      ],
    },
    {
      id: 'pt-name',
      lesson: {
        title: 'In Portogallo «mi» va dopo il verbo',
        body: '«Mi chiamo Luca» si dice «Chamo-me Luca», con il pronome attaccato in fondo. Dopo una parola interrogativa torna davanti: «Como te chamas?». In Brasile si sente «Me chamo».',
        say: 'Chamo-me Luca. Como te chamas?',
      },
      hint: 'Frase semplice: verbo e poi pronome. Domanda con «como»: pronome e poi verbo.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Come ti presenti a Lisbona?',
          options: ['Chamo-me Luca', 'Me chama Luca', 'Mi chamo Luca', 'Chamas-te Luca'],
          why: 'Il pronome va dopo il verbo, unito da un trattino.',
          say: 'Chamo-me Luca.',
        },
        {
          type: 'gap',
          prompt: 'Come ti chiami?',
          text: 'Como te ___?',
          options: ['chamas', 'chamo', 'chama', 'chamar'],
          why: '«Tu chamas»: la seconda persona finisce in s.',
          say: 'Como te chamas?',
        },
        {
          type: 'order',
          prompt: 'Mi chiamo Sara e sono italiana',
          answer: 'Chamo-me Sara e sou italiana',
          accept: ['Sou italiana e chamo-me Sara'],
          extra: ['estou', 'me'],
          why: 'La nazionalità ti definisce, quindi «sou» e non «estou».',
          say: 'Chamo-me Sara e sou italiana.',
        },
      ],
    },
    {
      id: 'pt-goodbye',
      lesson: {
        title: '«Adeus» pesa un po’ di più',
        body: 'Per salutare chi rivedrai presto si dice «até logo», a più tardi, o «até amanhã», a domani. «Adeus» si usa, ma può suonare più definitivo. Tra amici va benissimo «tchau», preso dall’italiano.',
        say: 'Até logo. Até amanhã.',
      },
      hint: '«Até» vuol dire «fino a»: fino a dopo, fino a domani.',
      exercises: [
        {
          type: 'choice',
          prompt: 'Rivedrai la tua collega domani. Come la saluti?',
          options: ['Até amanhã', 'Até ontem', 'Bom dia', 'Olá'],
          why: '«Amanhã» è domani, «ontem» è ieri.',
          say: 'Até amanhã.',
        },
        {
          type: 'gap',
          prompt: 'A più tardi!',
          text: '___ logo!',
          options: ['Até', 'Já', 'Com', 'Em'],
          why: '«Até» indica il punto d’arrivo: «até logo», «até sexta», «até ao Porto».',
          say: 'Até logo!',
        },
      ],
    },
    {
      id: 'pt-understand',
      lesson: {
        title: '«Não percebo» ti salverà spesso',
        body: 'In Portogallo «perceber» vuol dire capire, non percepire. «Não percebo» è «non capisco». Poi puoi chiedere «Pode repetir?», può ripetere?',
        say: 'Desculpe, não percebo. Pode repetir?',
      },
      hint: 'Per dire «capito?» un portoghese chiede «Percebes?».',
      exercises: [
        {
          type: 'choice',
          prompt: 'Un portoghese ti chiede «Percebes?». Cosa vuole sapere?',
          options: ['Se hai capito', 'Se lo vedi', 'Se senti freddo', 'Se sei d’accordo'],
          why: '«Perceber» è capire. In Brasile si dice piuttosto «entender».',
        },
        {
          type: 'gap',
          prompt: 'Scusi, non capisco',
          text: 'Desculpe, não ___',
          options: ['percebo', 'percebes', 'capisco', 'repito'],
          why: 'La prima persona finisce in o, come in italiano.',
          say: 'Desculpe, não percebo.',
        },
        {
          type: 'order',
          prompt: 'Può ripetere, per favore?',
          answer: 'Pode repetir por favor',
          accept: ['Por favor pode repetir', 'Pode por favor repetir'],
          extra: ['Posso', 'repete'],
          why: '«Pode» è «può», «posso» è uguale all’italiano.',
          say: 'Pode repetir, por favor?',
        },
      ],
    },
    verbTable(
      'ser',
      'essere',
      'presente',
      'sou és é somos são',
      'È quello che sei: nome, origine, professione. «Você», il lei, usa la forma di «ele».',
    ),
  ],
  words: `
olá | ciao (quando arrivi) | [Olá], eu sou a Marta! | Ciao, io sono Marta!
sim | sì | [Sim], falo italiano. | Sì, parlo italiano.
não | no, non | [Não], não sou espanhol. | No, non sono spagnolo.
eu | io | [Eu] sou de Roma. | Io sono di Roma.
tu | tu | E [tu], de onde és? | E tu, di dove sei?
ele | lui | [Ele] é meu amigo. | Lui è mio amico.
ela | lei | [Ela] é minha amiga. | Lei è mia amica.
nós | noi | [Nós] somos italianos. | Noi siamo italiani.
eles | loro | [Eles] são do Porto. | Loro sono di Porto.
o nome | il nome | O meu [nome] é Sara. | Il mio nome è Sara.
o apelido | il cognome | Qual é o seu [apelido]? | Qual è il suo cognome? | Il soprannome invece è «alcunha».
o senhor | il signore | O [senhor] Silva está? | C’è il signor Silva?
a senhora | la signora | Bom dia, [senhora] Costa. | Buongiorno, signora Costa.
o homem | l’uomo | O [homem] fala inglês. | L’uomo parla inglese.
a mulher | la donna, la moglie | Aquela [mulher] é portuguesa. | Quella donna è portoghese.
o rapaz | il ragazzo | O [rapaz] chama-se Tiago. | Il ragazzo si chiama Tiago.
a rapariga | la ragazza | A [rapariga] é de Coimbra. | La ragazza è di Coimbra. | Normale in Portogallo, ma offensivo in Brasile: là si dice «moça».
a criança | il bambino, la bambina | A [criança] tem três anos. | Il bambino ha tre anni. | Sempre femminile, anche per un maschio.
o amigo | l’amico | O Rui é um bom [amigo]. | Rui è un buon amico.
a amiga | l’amica | A minha [amiga] mora aqui. | La mia amica abita qui.
as pessoas | le persone, la gente | As [pessoas] aqui são simpáticas. = As pessoas são simpáticas aqui. | La gente qui è simpatica.
o país | il paese (nazione) | Portugal é um [país] pequeno. | Il Portogallo è un paese piccolo.
a cidade | la città | Lisboa é uma [cidade] bonita. | Lisbona è una bella città.
Portugal | il Portogallo | Moro em [Portugal]. | Abito in Portogallo. | Senza articolo: «em Portugal», «de Portugal».
a Itália | l’Italia | Sou de [Itália]. | Vengo dall’Italia.
o Brasil | il Brasile | O [Brasil] é muito grande. | Il Brasile è molto grande.
a Espanha | la Spagna | A [Espanha] fica ao lado. | La Spagna è lì accanto.
português | portoghese | Estudo [português] todos os dias. | Studio portoghese tutti i giorni.
italiano | italiano | O meu pai é [italiano]. | Mio padre è italiano.
inglês | inglese | Fala [inglês]? | Parla inglese?
espanhol | spagnolo | O vinho é [espanhol]. | Il vino è spagnolo.
a língua | la lingua | O português é uma [língua] difícil? | Il portoghese è una lingua difficile?
falar | parlare | Queria [falar] com a Ana. | Vorrei parlare con Ana.
morar | abitare | Queria [morar] em Lisboa. | Vorrei abitare a Lisbona.
aqui | qui | A Marta não está [aqui]. | Marta non è qui.
ali | là, lì | O hotel é [ali]. | L’hotel è là.
muito | molto | É [muito] simpático. | È molto simpatico.
um pouco | un po’ | Falo [um pouco] de português. | Parlo un po’ di portoghese.
devagar | piano, lentamente | Pode falar mais [devagar]? | Può parlare più lentamente?
bem | bene | Estou [bem], obrigado. | Sto bene, grazie.
mal | male | Falo muito [mal] francês. | Parlo molto male francese.
também | anche | Eu [também] sou italiano. = Eu sou também italiano. | Anch’io sono italiano. | La m finale non si legge: la e diventa nasale.
prazer | piacere (presentandosi) | Sou o Luca, muito [prazer]! | Sono Luca, molto piacere!
bem-vindo | benvenuto | [Bem-vindo] a Portugal! | Benvenuto in Portogallo!
boa viagem | buon viaggio | [Boa viagem] e até breve! | Buon viaggio e a presto!
vocês | voi | [Vocês] são italianos? | Voi siete italiani?
`,
  readings: [
    reading(
      'pt-read-first-contact',
      'In un bar di Coimbra',
      '— Olá! Sou a Marta. E tu, como te chamas?\n— Chamo-me Luca. Sou italiano, de Roma.\n— Falas muito bem português!\n— Obrigado, mas só falo um pouco.',
      'Marta si presenta, Luca dice da dove viene e quanto parla la lingua.',
      [
        {
          prompt: 'Di dove è Luca?',
          options: ['Di Roma', 'Di Coimbra', 'Di Milano', 'Di Porto'],
          why: '«Sou italiano, de Roma.»',
        },
        {
          prompt: 'Quanto portoghese parla Luca, secondo lui?',
          options: ['Solo un po’', 'Molto bene', 'Per niente', 'Meglio dell’italiano'],
          why: '«Só falo um pouco»: parlo solo un po’. È Marta a dire che parla molto bene.',
        },
      ],
    ),
  ],
});
