import type { MixTopic } from './types';

export const health: MixTopic = {
  id: 'health',
  name: 'Salute e dati',
  color: '#a5e08a',
  ink: '#0d2208',
  art: 'pulse',
  mode: 'mix',
  concepts: [
    {
      id: 'health-base-rate',
      lesson: {
        title: 'Test accurato al 99%, positivo al 9%',
        body: 'Una malattia colpisce 1 persona su 1.000. Il test ha sensibilità e specificità del 99%. Se risulti positivo, la probabilità di essere malato è solo del 9% circa: i falsi positivi tra i tanti sani superano di molto i veri malati.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Sei positivo a un test. A parità di test, cosa rende più probabile che tu sia davvero malato?',
          options: [
            'Una malattia più diffusa tra i testati',
            'Un campione più grande',
            'Testare solo persone sane',
            'Un p-value più basso',
          ],
          why: 'Il valore predittivo positivo dipende dalla prevalenza. Per questo si testa chi ha già sintomi o fattori di rischio.',
        },
      ],
    },
    {
      id: 'health-number-needed-to-treat',
      lesson: {
        title: '«Riduce il rischio del 25%»: di quanto davvero?',
        body: 'Se il rischio passa dal 4% al 3%, la riduzione relativa è del 25%, quella assoluta di 1 punto. Bisogna quindi trattare 100 persone per evitare un caso. Quel numero si chiama NNT.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Una cura porta il rischio dal 10% all’8%. Quante persone tratti per evitare un caso (NNT)?',
          options: ['50', '20', '5', '80'],
          why: '1 / 0,02 = 50.',
        },
      ],
    },
    {
      id: 'health-censoring',
      lesson: {
        title: 'Anche chi sparisce dallo studio conta',
        body: 'In un’analisi di sopravvivenza alcuni pazienti escono prima dell’evento. Sono «censurati»: sappiamo che fino a quel giorno stavano bene. Kaplan-Meier usa questa informazione invece di buttarla.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Analisi di sopravvivenza: cosa succede se elimini i pazienti usciti prima dell’evento (censurati)?',
          options: [
            'La sopravvivenza risulta sottostimata',
            'Non cambia nulla',
            'La sopravvivenza risulta sovrastimata',
            'Aumenta la potenza statistica',
          ],
          why: 'Togli proprio persone rimaste a lungo senza eventi.',
        },
      ],
    },
    {
      id: 'health-omop',
      lesson: {
        title: 'OMOP: una lingua comune per gli ospedali',
        body: 'Ogni ospedale salva i dati a modo suo. OMOP definisce tabelle e codici comuni, così la stessa analisi può girare su database diversi senza spostare i dati dei pazienti.',
        source: 'https://www.ohdsi.org/data-standardization/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Il vantaggio principale di OMOP è…',
          options: [
            'riusare la stessa analisi su più database',
            'scambiare messaggi in tempo reale',
            'cifrare le cartelle cliniche',
            'archiviare immagini',
          ],
          why: 'Per lo scambio di dati tra sistemi si usa soprattutto FHIR.',
        },
      ],
    },
    {
      id: 'health-fhir',
      lesson: {
        title: 'FHIR: la cartella clinica come API',
        body: 'FHIR divide i dati sanitari in «risorse» leggibili via web: Patient per il paziente, Observation per misure e risultati di laboratorio, Condition per le diagnosi.',
        source: 'https://hl7.org/fhir/',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'In FHIR, in quale risorsa metti una misura di pressione?',
          options: ['Observation', 'Condition', 'Patient', 'Encounter'],
          why: 'Observation raccoglie le misure. Encounter è la visita o il ricovero.',
        },
      ],
    },
    {
      id: 'health-healthspan',
      lesson: {
        title: 'Vivere a lungo o stare bene a lungo',
        body: 'Il lifespan è quanto vivi. L’healthspan è quanto vivi in buona salute. Una terapia può allungare il primo senza toccare il secondo, e la ricerca sulla longevity punta a ridurre la distanza.',
      },
      exercises: [
        {
          type: 'choice',
          prompt: 'Una terapia aggiunge 2 anni di vita, tutti in cattiva salute. L’healthspan…',
          options: ['non cambia', 'sale di 2 anni', 'scende di 2 anni', 'raddoppia'],
          why: 'Conta solo gli anni in buona salute.',
        },
      ],
    },
    {
      id: 'health-fitness-confounding',
      lesson: {
        title: 'Più in forma, meno mortalità. Ma perché?',
        body: 'In uno studio su oltre 122.000 pazienti sottoposti a test da sforzo, chi aveva una capacità cardiorespiratoria più alta moriva meno. È uno studio osservazionale: chi è già malato spesso si allena meno, e questo confonde il legame.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Uno studio osservazionale: chi è più in forma muore meno. Quale problema impedisce di dire che è la causa?',
          options: [
            'Il confondimento',
            'Il campione troppo piccolo',
            'L’assenza di un esito',
            'L’uso di un placebo',
          ],
          why: 'Senza randomizzazione non puoi escludere che salute e allenamento abbiano una causa comune.',
        },
      ],
    },
    {
      id: 'health-simpsons-paradox',
      lesson: {
        title: 'La cura migliore che sembra la peggiore',
        body: 'In uno studio sui calcoli renali la terapia A vinceva sui calcoli piccoli (93% contro 87%) e su quelli grandi (73% contro 69%). Sommando tutto, vinceva la B: 83% contro 78%. A veniva usata più spesso nei casi difficili. È il paradosso di Simpson.',
      },
      exercises: [
        {
          type: 'choice',
          prompt:
            'Una cura vince sia nei casi lievi sia nei gravi, ma perde nel totale. Come eviti la conclusione sbagliata?',
          options: [
            'Confrontando a parità di gravità',
            'Aumentando il campione',
            'Guardando solo il totale',
            'Eliminando i casi gravi',
          ],
          why: 'La gravità influenza sia la scelta della cura sia l’esito, quindi va tenuta fissa.',
        },
      ],
    },
    {
      id: 'health-immortal-time-bias',
      exercises: [
        {
          type: 'choice',
          prompt:
            '«Chi ha ricevuto il farmaco vive di più», ma per riceverlo doveva sopravvivere sei mesi. Che errore è?',
          options: ['Immortal time bias', 'Recall bias', 'Paradosso di Simpson', 'Overfitting'],
          why: 'Quei sei mesi garantiti vengono contati a favore del farmaco.',
        },
      ],
    },
    {
      id: 'health-hazard-ratio',
      exercises: [
        {
          type: 'choice',
          prompt: 'Un hazard ratio di 0,7 vuol dire che…',
          options: [
            'in ogni momento il tasso di eventi è il 30% più basso',
            'si vive il 30% in più',
            'il 70% guarisce',
            '30 pazienti su 100 sono salvati',
          ],
          why: 'È un rapporto tra tassi istantanei. Non si traduce direttamente in anni guadagnati.',
        },
      ],
    },
    {
      id: 'health-p-value',
      exercises: [
        {
          type: 'choice',
          prompt: 'p = 0,03 significa…',
          options: [
            'dati così estremi sono rari se non c’è alcun effetto',
            'l’effetto ha il 97% di probabilità di essere vero',
            'l’effetto è grande',
            'il 3% dei pazienti risponde',
          ],
          why: 'Il p-value parla dei dati sotto l’ipotesi nulla, non della probabilità dell’ipotesi.',
        },
      ],
    },
    {
      id: 'health-heartbeats',
      exercises: [
        {
          type: 'estimate',
          prompt: 'A 70 battiti al minuto, quante volte batte il cuore in un giorno?',
          answer: 100800,
          min: 10000,
          max: 300000,
          step: 1000,
          unit: 'battiti',
          why: '70 × 60 × 24 = 100.800.',
        },
      ],
    },
  ],
};
