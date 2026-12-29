import { buildUnit, choice, gap, lesson, mistake, order, reading, verbTable } from './build';

export const clothes = buildUnit({
  id: 'pt-clothes',
  title: 'Vestiti e colori',
  goal: 'Comprare vestiti: taglie, colori, «questo» e «quello»',
  lessons: [
    lesson(
      'pt-this-that',
      {
        title: 'Tre distanze: este, esse, aquele',
        body: '«Este» è vicino a me, «esse» vicino a te, «aquele» lontano da tutti e due. Al femminile «esta», «essa», «aquela». In negozio: «gosto dessa camisa», mi piace la camicia che hai lì tu.',
        say: 'Este casaco, esse casaco, aquele casaco.',
        hint: 'Este: qui, aqui. Esse: lì da te, aí. Aquele: laggiù, ali.',
      },
      [
        choice(
          'Hai in mano una camicia. Come la indichi?',
          ['Esta camisa', 'Essa camisa', 'Aquela camisa', 'Este camisa'],
          'È vicina a te che parli: «esta», e «camisa» è femminile.',
          'Esta camisa.',
        ),
        gap(
          'Quel cappotto laggiù è bello',
          '___ casaco ali é bonito',
          ['Aquele', 'Este', 'Esse', 'Aquela'],
          '«Ali», là, va con «aquele».',
        ),
        gap(
          'Mi piace quella gonna che hai tu',
          'Gosto ___ saia que tens',
          ['dessa', 'desta', 'daquela', 'essa'],
          '«De» più «essa» fa «dessa».',
        ),
      ],
    ),
    lesson(
      'pt-isto-isso-aquilo',
      {
        title: 'Isto, isso, aquilo',
        body: 'Quando non nomini la cosa usi tre forme invariabili: «isto», questo qui; «isso», quello lì da te; «aquilo», quello laggiù. «Isso» riprende anche quello che ha detto l’altro: «isso é verdade», è vero.',
        say: 'O que é isto? Isso é verdade.',
        hint: 'Con un nome: este, esse, aquele. Senza nome: isto, isso, aquilo.',
      },
      [
        gap(
          'Che cos’è quello laggiù?',
          'O que é ___ ali?',
          ['aquilo', 'isto', 'aquele', 'este'],
          'Lontano e senza nome: «aquilo».',
        ),
        choice(
          'Un amico dice una cosa giusta. Come commenti?',
          ['Isso é verdade', 'Isto é verdade', 'Aquele é verdade', 'Esse é verdade'],
          'Riprendi le parole dell’altro: «isso».',
          'Isso é verdade.',
        ),
      ],
    ),
    lesson(
      'pt-colours',
      {
        title: 'Alcuni colori non cambiano',
        body: '«Branco», «preto», «vermelho», «amarelo» concordano: «saia branca», «sapatos pretos». «Azul» fa «azuis» e «verde» fa «verdes». «Cor de laranja» e «cor-de-rosa» non cambiano mai.',
        say: 'Uma saia branca. Dois casacos azuis.',
        hint: 'Come in italiano: il rosa non cambia, il bianco sì.',
      },
      [
        gap(
          'Due camicie bianche',
          'Duas camisas ___',
          ['brancas', 'brancos', 'branca', 'branco'],
          '«Camisas» è femminile plurale.',
        ),
        gap(
          'I pantaloni sono blu',
          'As calças são ___',
          ['azuis', 'azul', 'azules', 'azulas'],
          'La l finale al plurale diventa -is.',
        ),
      ],
    ),
    lesson(
      'pt-fits',
      {
        title: '«Fica-lhe bem»',
        body: 'Per dire che un vestito sta bene si usa «ficar»: «fica-te bem», ti sta bene. Se è troppo grande, «fica-me grande». Per provarlo: «posso experimentar?».',
        say: 'Posso experimentar? Fica-te muito bem.',
        hint: 'Lo stesso «ficar» di «restare»: il vestito ti «resta» bene.',
      },
      [
        choice(
          'Il commesso ti dice «Fica-lhe bem». Che cosa intende?',
          ['Che ti sta bene', 'Che è finito', 'Che devi aspettare', 'Che è troppo caro'],
          '«Ficar bem a» è stare bene a qualcuno.',
          'Fica-lhe bem.',
        ),
        order(
          'Posso provare questi pantaloni?',
          'Posso experimentar estas calças',
          ['provar', 'este'],
          'Per i vestiti si usa «experimentar». «Provar» è soprattutto assaggiare.',
        ),
        mistake(
          '«Questa giacca mi sta grande.» Trova l’errore',
          'Este casaco está-me grande',
          'está-me',
          'fica-me',
          'Per come sta un vestito si usa «ficar».',
        ),
      ],
    ),
    verbTable(
      'vestir',
      'indossare, vestire',
      'presente',
      'visto vestes veste vestimos vestem',
      'Solo «visto» ha la i. Uguale fa «servir», servire: «sirvo».',
    ),
  ],
  words: `
a camisa | la camicia | A [camisa] é de algodão. | La camicia è di cotone.
a t-shirt | la maglietta | Levo só uma [t-shirt]. | Porto solo una maglietta.
as calças | i pantaloni | As [calças] são compridas. | I pantaloni sono lunghi. | Falso amico: le calze sono «meias».
as meias | i calzini | Perdi as [meias] pretas. | Ho perso i calzini neri.
a saia | la gonna | A [saia] fica-te bem. | La gonna ti sta bene.
o vestido | il vestito da donna | O [vestido] é para a festa. | Il vestito è per la festa.
o casaco | la giacca, il cappotto | Leva o [casaco], está frio. | Prendi la giacca, fa freddo.
os sapatos | le scarpe | Estes [sapatos] são caros. | Queste scarpe sono care.
os ténis | le scarpe da ginnastica | Corro com uns [ténis] velhos. | Corro con delle vecchie scarpe da ginnastica.
as botas | gli stivali | As [botas] são de pele. | Gli stivali sono di pelle.
o chapéu | il cappello | O [chapéu] é do meu avô. | Il cappello è di mio nonno.
o cachecol | la sciarpa | Esqueci-me do [cachecol]. | Ho dimenticato la sciarpa.
as luvas | i guanti | Preciso de umas [luvas]. | Mi servono dei guanti.
o cinto | la cintura | O [cinto] é castanho. | La cintura è marrone.
os óculos | gli occhiali | Onde estão os meus [óculos]? | Dove sono i miei occhiali?
o relógio | l’orologio | O [relógio] está parado. | L’orologio è fermo.
a mala | la borsa, la valigia | A [mala] é muito pesada. | La borsa è molto pesante.
a carteira | il portafoglio | Perdi a [carteira] no metro. | Ho perso il portafoglio in metropolitana.
o guarda-chuva | l’ombrello | Está a chover, leva o [guarda-chuva]. | Sta piovendo, prendi l’ombrello.
o fato de banho | il costume da bagno | Falta o [fato de banho]. | Manca il costume da bagno.
o bolso | la tasca | O telemóvel está no [bolso]. | Il cellulare è in tasca. | Falso amico: la borsa è «mala».
o tamanho | la taglia, la grandezza | Qual é o seu [tamanho]? | Qual è la sua taglia?
a cor | il colore | Não gosto desta [cor]. | Non mi piace questo colore. | Femminile. Falso amico: il cuore è «coração».
branco | bianco | O vinho [branco] é fresco. | Il vino bianco è fresco.
preto | nero | Queria um café e um casaco [preto]. | Vorrei un caffè e una giacca nera.
vermelho | rosso | O carro da Rita é [vermelho]. | La macchina di Rita è rossa.
azul | blu, azzurro | O mar está [azul]. | Il mare è azzurro.
verde | verde | O limão ainda está [verde]. = O limão está ainda verde. | Il limone è ancora verde.
amarelo | giallo | O elétrico é [amarelo]. | Il tram è giallo.
castanho | marrone | O meu cão é [castanho]. | Il mio cane è marrone.
cinzento | grigio | O céu está [cinzento]. | Il cielo è grigio.
cor-de-rosa | rosa | A minha filha gosta de [cor-de-rosa]. | A mia figlia piace il rosa.
claro | chiaro | Prefiro o azul mais [claro]. | Preferisco l’azzurro più chiaro.
escuro | scuro | O fato é azul [escuro]. | L’abito è blu scuro.
curto | corto | O vestido é demasiado [curto]. | Il vestito è troppo corto.
apertado | stretto, aderente | O sapato está muito [apertado]. | La scarpa è molto stretta.
elegante | elegante | O teu casaco é [elegante]. | La tua giacca è elegante.
experimentar | provare (vestiti) | Queria [experimentar] esta saia. | Vorrei provare questa gonna.
vestir | indossare | Hoje vou [vestir] o fato azul. | Oggi indosso l’abito blu.
trocar | cambiare, scambiare | Posso [trocar] a camisa? | Posso cambiare la camicia?
gastar | spendere | Não quero [gastar] muito dinheiro. | Non voglio spendere molti soldi. | Falso amico: guastare è «estragar».
o provador | il camerino | O [provador] é ao fundo. | Il camerino è in fondo.
os saldos | i saldi | Os [saldos] começam hoje. | I saldi cominciano oggi.
o desconto | lo sconto | Este casaco tem [desconto]? | Questa giacca è scontata?
a pele | la pelle | A mala é de [pele]. | La borsa è di pelle.
o algodão | il cotone | A toalha é de [algodão]. | L’asciugamano è di cotone.
demasiado | troppo | A camisa é [demasiado] cara. | La camicia è troppo cara.
aí | lì (vicino a te) | A tua mala está [aí]? | La tua borsa è lì?
leve | leggero | Este casaco é muito [leve]. | Questa giacca è molto leggera.
pesado | pesante | O saco está [pesado]. | Il sacchetto è pesante.
`,
  readings: [
    reading(
      'pt-read-clothes',
      'Nel negozio di vestiti',
      '— Posso ajudar?\n— Sim, procuro um casaco preto.\n— Temos este, de pele, e aquele ali, mais barato.\n— Posso experimentar o barato?\n— Claro! O provador é ao fundo... Fica-lhe muito bem!\n— Está um pouco apertado. Tem o tamanho acima?',
      '«Ao fundo» è in fondo. «O tamanho acima» è la taglia in più.',
      [
        {
          prompt: 'Quale giacca prova il cliente?',
          options: ['Quella più economica', 'Quella di pelle', 'Tutte e due', 'Nessuna'],
          why: '«Posso experimentar o barato?»',
        },
        {
          prompt: 'Qual è il problema della giacca?',
          options: ['È un po’ stretta', 'È troppo cara', 'È troppo lunga', 'Non è nera'],
          why: '«Está um pouco apertado», quindi chiede una taglia in più.',
        },
      ],
    ),
  ],
});
