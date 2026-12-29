import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const cooking = buildUnit({
  id: 'pt-cooking',
  title: 'In cucina',
  goal: 'Seguire una ricetta portoghese e spiegarne una tua',
  lessons: [
    lesson(
      'pt-impersonal-se',
      {
        title: 'Si mangia, si vende: «come-se»',
        body: 'Il «si» impersonale è «se», dopo il verbo: «aqui come-se bem», qui si mangia bene. Se c’è un plurale il verbo si accorda: «vendem-se casas», si vendono case. Con «não» torna davanti: «não se come».',
        say: 'Aqui come-se bem. Não se come.',
        hint: 'Come in italiano, ma il «se» va in coda al verbo.',
      },
      [
        gap(
          'Come si dice «forchetta»?',
          'Como ___ «forchetta»?',
          ['se diz', 'diz-se', 'dizem', 'si diz'],
          'La domanda con «como» attira il pronome davanti.',
        ),
        gap(
          'Qui si mangia molto bene',
          'Aqui ___ muito bem',
          ['come-se', 'comem', 'come', 'comer-se'],
          'Frase positiva: «come-se».',
        ),
        choice(
          'Su una casa leggi «Vende-se». Che cosa vuol dire?',
          ['È in vendita', 'È stata venduta', 'Si affitta', 'Attenti al cane'],
          '«Vende-se»: si vende. «Aluga-se»: si affitta.',
        ),
      ],
    ),
    lesson(
      'pt-recipe-verbs',
      {
        title: 'Le istruzioni di una ricetta',
        body: 'Le ricette usano l’infinito o il «si»: «cortar a cebola», «corta-se a cebola». Parole chiave: «lume», il fuoco; «em lume brando», a fuoco basso; «q. b.», «quanto baste», quanto basta.',
        say: 'Cozinhar em lume brando durante dez minutos.',
        hint: '«Brando» è dolce, lento: il fuoco basso.',
      },
      [
        choice(
          'La ricetta dice «sal q. b.». Quanto sale metti?',
          ['Quanto basta', 'Un quarto di chilo', 'Niente', 'Un cucchiaio'],
          '«Quanto baste»: come il nostro «q. b.».',
        ),
        choice(
          '«Deixar em lume brando» vuol dire…',
          ['Lasciare a fuoco basso', 'Spegnere il fuoco', 'Mettere in forno', 'Lasciare raffreddare'],
          '«Lume» è il fuoco, «brando» è basso.',
          'Deixar em lume brando.',
        ),
        order(
          'Lasciare cuocere dieci minuti',
          'Deixar cozer dez minutos',
          ['cozinha', 'de'],
          '«Cozer» è cuocere in acqua. Cucire si dice «coser», e suona uguale.',
        ),
      ],
    ),
    lesson(
      'pt-too-much',
      {
        title: 'Tanto, troppo, così',
        body: '«Tão» va con aggettivi e avverbi: «tão bom!», così buono. «Tanto» va con i nomi e concorda: «tanta comida». Troppo è «demasiado» o «de mais»: «sal de mais», troppo sale.',
        say: 'Está tão bom! Tanta comida!',
        hint: '«Tão» non cambia mai, «tanto» sì.',
      },
      [
        gap(
          'È così buono!',
          'Está ___ bom!',
          ['tão', 'tanto', 'tanta', 'todo'],
          'Davanti a un aggettivo: «tão».',
        ),
        gap(
          'Quanto cibo! C’è così tanto cibo',
          'Há ___ comida!',
          ['tanta', 'tão', 'tanto', 'tantos'],
          '«Comida» è femminile singolare.',
        ),
      ],
    ),
    verbTable('pôr', 'mettere', 'passato', 'pus puseste pôs pusemos puseram', '«Pus» per io, «pôs» per lui.'),
    verbTable(
      'trazer',
      'portare qui',
      'passato',
      'trouxe trouxeste trouxe trouxemos trouxeram',
      'La x si legge come una s dura: «trosse».',
    ),
  ],
  words: `
a comida | il cibo | A [comida] está na mesa. | Il cibo è in tavola.
o ingrediente | l’ingrediente | Falta um [ingrediente]. | Manca un ingrediente.
a panela | la pentola | A [panela] está ao lume. | La pentola è sul fuoco.
a frigideira | la padella | Ponha o ovo na [frigideira]. | Metta l’uovo nella padella.
o tacho | il tegame | O arroz está no [tacho]. | Il riso è nel tegame.
a taça | la coppa, la ciotola | Mistura tudo numa [taça]. | Mescola tutto in una ciotola.
o lume | il fuoco (dei fornelli) | Baixa o [lume], por favor. | Abbassa il fuoco, per favore.
a colher de sopa | il cucchiaio (misura) | Junte uma [colher de sopa] de azeite. | Aggiunga un cucchiaio d’olio.
a colher de chá | il cucchiaino | Leva uma [colher de chá] de sal. | Ci vuole un cucchiaino di sale.
o vinagre | l’aceto | A salada tem muito [vinagre]. | L’insalata ha molto aceto.
os coentros | il coriandolo | Não gosto de [coentros]. | Non mi piace il coriandolo.
o louro | l’alloro | Põe uma folha de [louro]. | Metti una foglia di alloro.
a canela | la cannella | O pastel de nata leva [canela]. | Sul pastel de nata va la cannella.
o chocolate | il cioccolato | O bolo é de [chocolate]. | La torta è al cioccolato.
o mel | il miele | Ponho [mel] no chá. | Metto il miele nel tè.
a compota | la marmellata | A avó fez [compota] de morango. | La nonna ha fatto la marmellata di fragole.
as natas | la panna | O bacalhau com [natas] é ótimo. | Il baccalà con la panna è ottimo.
o grão | i ceci | Fiz uma salada de [grão]. | Ho fatto un’insalata di ceci.
as lentilhas | le lenticchie | As [lentilhas] têm ferro. | Le lenticchie contengono ferro.
a ervilha | il pisello | Falta uma [ervilha] no prato. | Manca un pisello nel piatto.
a beringela | la melanzana | A [beringela] vai ao forno. | La melanzana va in forno.
a abóbora | la zucca | Fizemos sopa de [abóbora]. | Abbiamo fatto la zuppa di zucca.
o polvo | il polpo | O [polvo] demora a cozer. | Il polpo ci mette a cuocere.
a sardinha | la sardina | A [sardinha] assada come-se com pão. | La sardina arrostita si mangia con il pane.
o borrego | l’agnello | Na Páscoa comemos [borrego]. | A Pasqua mangiamo l’agnello.
o peru | il tacchino | No Natal há [peru]. | A Natale c’è il tacchino.
o chouriço | la salsiccia affumicata | O caldo verde leva [chouriço]. | Nel caldo verde c’è il «chouriço».
o refogado | il soffritto | O [refogado] leva cebola e alho. | Il soffritto si fa con cipolla e aglio.
misturar | mescolare | É preciso [misturar] bem. | Bisogna mescolare bene.
juntar | aggiungere, unire | Agora vou [juntar] a farinha. | Adesso aggiungo la farina.
mexer | mescolare, muovere | Não pares de [mexer]. | Non smettere di mescolare.
cozer | cuocere, lessare | Deixe o arroz [cozer]. | Lasci cuocere il riso.
fritar | friggere | Vou [fritar] as batatas. | Friggo le patate.
assar | arrostire | Vamos [assar] sardinhas. | Arrostiamo le sardine.
ferver | bollire | A água está a [ferver]. | L’acqua sta bollendo.
descascar | sbucciare | Podes [descascar] as batatas? | Puoi sbucciare le patate?
aquecer | riscaldare | Vou [aquecer] a sopa. | Riscaldo la zuppa.
arrefecer | raffreddare | Deixe o bolo [arrefecer]. | Lasci raffreddare la torta.
queimar | bruciare | Cuidado para não [queimar] o alho. | Attento a non bruciare l’aglio.
servir | servire | Vou [servir] o jantar. | Servo la cena.
cheirar | odorare, profumare | A cozinha está a [cheirar] bem. | La cucina ha un buon profumo.
cru | crudo | O peixe está [cru]. | Il pesce è crudo.
assado | arrosto | O frango [assado] é o melhor. | Il pollo arrosto è il migliore.
frito | fritto | O peixe [frito] vem com arroz. | Il pesce fritto è servito con il riso.
cozido | lesso, bollito | Prefiro o ovo [cozido]. | Preferisco l’uovo sodo.
saboroso | saporito | O refogado está [saboroso]. | Il soffritto è saporito.
amargo | amaro | O café está um pouco [amargo]. | Il caffè è un po’ amaro.
`,
  readings: [
    reading(
      'pt-read-cooking',
      'Baccalà «à Brás»',
      'Corte as batatas em palitos e frite-as. Num tacho, faça um refogado com cebola, alho e azeite. Junte o bacalhau e mexa durante cinco minutos. Depois ponha as batatas e quatro ovos. Mexa depressa e apague o lume: os ovos não devem ficar secos. Sirva com salsa.',
      '«Palitos» sono bastoncini. «Salsa» è il prezzemolo, non la salsa.',
      [
        {
          prompt: 'Che cosa si aggiunge alla fine, prima di servire?',
          options: ['Il prezzemolo', 'La salsa di pomodoro', 'La panna', 'L’aceto'],
          why: '«Sirva com salsa»: «salsa» è il prezzemolo.',
        },
        {
          prompt: 'Perché si spegne subito il fuoco?',
          options: [
            'Le uova non devono seccarsi',
            'Le patate bruciano',
            'Il baccalà è crudo',
            'L’olio bolle',
          ],
          why: '«Os ovos não devem ficar secos.»',
        },
      ],
    ),
  ],
});
