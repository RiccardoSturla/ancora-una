import { buildUnit, choice, gap, lesson, order, reading, verbTable } from './build';

export const phoneAndOnline = buildUnit({
  id: 'pt-phone-and-online',
  title: 'Al telefono e online',
  goal: 'Telefonare, scrivere messaggi e chiedere il wifi',
  lessons: [
    lesson(
      'pt-on-the-phone',
      {
        title: 'Al telefono si dice «Estou?»',
        body: 'Chi risponde dice «estou?» o «está lá?», cioè «ci sono», «c’è qualcuno?». Per chiedere di qualcuno: «posso falar com a Ana?». Se ha sbagliato numero: «é engano». Per chiudere: «com licença» o «adeus».',
        say: 'Estou? Posso falar com a Ana?',
        hint: 'Alla lettera «Estou?» è «sto?»: dice che ci sei.',
      },
      [
        choice(
          'Chiami un numero e senti «É engano». Che cosa è successo?',
          ['Hai sbagliato numero', 'La linea è occupata', 'Devi richiamare', 'È la segreteria'],
          '«Engano» è errore: numero sbagliato.',
          'É engano.',
        ),
        order(
          'Posso parlare con il signor Costa?',
          'Posso falar com o senhor Costa',
          ['ao', 'pode'],
          'Davanti a «senhor» serve l’articolo.',
        ),
      ],
    ),
    lesson(
      'pt-acabar-de',
      {
        title: 'Ho appena finito: «acabei de»',
        body: '«Acabar de» più infinito indica una cosa appena successa: «acabei de chegar», sono appena arrivato. «Começar a» è cominciare a, «voltar a» fare di nuovo: «volta a ligar», richiama.',
        say: 'Acabei de chegar. Volta a ligar mais tarde.',
        hint: 'Acabar de: un attimo fa. Voltar a: un’altra volta.',
      },
      [
        gap(
          'Sono appena arrivato',
          '___ chegar',
          ['Acabei de', 'Acabei', 'Voltei a', 'Comecei a'],
          'Serve «de»: «acabei de chegar».',
        ),
        choice(
          '«Volto a ligar às seis.» Che cosa farà?',
          ['Richiamerà alle sei', 'Tornerà a casa alle sei', 'Spegnerà alle sei', 'Ha chiamato alle sei'],
          '«Voltar a» più infinito: fare di nuovo.',
          'Volto a ligar às seis.',
        ),
        order(
          'Ho appena mandato il messaggio',
          'Acabei de enviar a mensagem',
          ['a', 'enviei'],
          'Dopo «acabei de» viene l’infinito.',
        ),
      ],
    ),
    lesson(
      'pt-writing-messages',
      {
        title: 'Da «Olá» a «Beijinhos»',
        body: 'A un amico: «Olá, Ana!» e alla fine «beijinhos», bacini, o tra uomini «um abraço». In un’email formale: «Caro senhor», «Cara senhora», e in fondo «Com os melhores cumprimentos».',
        say: 'Beijinhos e até logo!',
        hint: '«Beijinhos» si usa anche tra colleghi che si conoscono bene.',
      },
      [
        choice(
          'Come chiudi un’email a un’azienda?',
          ['Com os melhores cumprimentos', 'Beijinhos', 'Um abraço', 'Tchau'],
          'È l’equivalente di «cordiali saluti».',
          'Com os melhores cumprimentos.',
        ),
        choice(
          'Un’amica chiude il messaggio con «Beijinhos». Che cosa significa?',
          ['È un saluto normale tra amici', 'Vuole un appuntamento', 'È arrabbiata', 'Ha sbagliato persona'],
          'In Portogallo si usa tra amici, parenti e colleghi stretti.',
          'Beijinhos!',
        ),
      ],
    ),
    verbTable(
      'dizer',
      'dire',
      'passato',
      'disse disseste disse dissemos disseram',
      '«Eu» e «ele» sono uguali: «disse».',
    ),
    verbTable(
      'querer',
      'volere',
      'passato',
      'quis quiseste quis quisemos quiseram',
      '«Não quis» vuol dire non ho voluto, mi sono rifiutato.',
    ),
  ],
  words: `
o telemóvel | il cellulare | O meu [telemóvel] está sem bateria. | Il mio cellulare è scarico. | In Brasile è «celular».
o telefone | il telefono | O [telefone] está a tocar. | Il telefono sta squillando.
a chamada | la telefonata | Perdi a tua [chamada]. | Ho perso la tua telefonata.
a mensagem | il messaggio | Recebeste a minha [mensagem]? | Hai ricevuto il mio messaggio? | Femminile.
o número | il numero | Qual é o teu [número]? | Qual è il tuo numero?
o carregador | il caricabatterie | Emprestas-me o [carregador]? | Mi presti il caricabatterie?
a bateria | la batteria | A [bateria] dura um dia. | La batteria dura un giorno.
o ecrã | lo schermo | O [ecrã] está partido. | Lo schermo è rotto. | In Brasile è «tela».
a rede | la rete, il segnale | Aqui não há [rede]. | Qui non c’è campo.
a internet | la rete internet | A [internet] está muito lenta. | Internet è molto lento.
a palavra-passe | la password | Qual é a [palavra-passe] do wi-fi? | Qual è la password del wifi?
o sítio | il sito, il posto | Conheço um [sítio] ótimo para jantar. | Conosco un posto ottimo per cenare. | Il sito internet è anche «o site».
a página inicial | la pagina iniziale | Volta à [página inicial]. | Torna alla pagina iniziale.
o correio eletrónico | la posta elettronica | Vi o meu [correio eletrónico]. | Ho guardato la mia posta elettronica. | Nel parlato si dice «o e-mail».
o anexo | l’allegato | O [anexo] não abre. | L’allegato non si apre.
o ficheiro | il file | O [ficheiro] é muito grande. | Il file è molto grande. | In Brasile è «arquivo».
a pasta | la cartella | Guarda o ficheiro nesta [pasta]. | Salva il file in questa cartella. | Falso amico: la pasta da mangiare è «massa».
o teclado | la tastiera | O [teclado] não tem acentos. | La tastiera non ha gli accenti.
o rato do computador | il mouse | O [rato do computador] avariou. | Il mouse si è guastato.
a tecla | il tasto | Carrega nesta [tecla]. | Premi questo tasto.
o botão | il pulsante, il bottone | O [botão] verde liga a máquina. | Il pulsante verde accende la macchina.
a aplicação | l’applicazione | Esta [aplicação] é grátis. | Questa applicazione è gratis.
as redes sociais | i social network | Não uso [redes sociais]. | Non uso i social network.
o vídeo | il video | Vê este [vídeo]! | Guarda questo video!
a ligação | il collegamento, la connessione | A [ligação] é fraca. | La connessione è debole.
o utilizador | l’utente | O [utilizador] não existe. | L’utente non esiste.
a conta de e-mail | l’account di posta | Criei uma [conta de e-mail]. | Ho creato un account di posta.
o engano | lo sbaglio | Desculpe, foi [engano]. | Scusi, ho sbagliato numero. | Falso amico: l’inganno è più spesso «mentira» o «fraude».
descarregar | scaricare | Podes [descarregar] a aplicação. | Puoi scaricare l’applicazione.
carregar | premere, caricare | Tens de [carregar] no botão. | Devi premere il pulsante.
guardar | salvare, conservare | Não te esqueças de [guardar] o texto. | Non dimenticarti di salvare il testo. | Falso amico: guardare è «olhar».
partilhar | condividere | Vou [partilhar] as fotografias. | Condivido le foto.
imprimir | stampare | Preciso de [imprimir] o bilhete. | Devo stampare il biglietto.
desligar | spegnere, riagganciare | Vou [desligar] o computador. | Spengo il computer.
atender | rispondere (al telefono) | Ela não quis [atender]. | Lei non ha voluto rispondere. | Falso amico: attendere è «esperar».
deixar | lasciare | Quer [deixar] uma mensagem? | Vuole lasciare un messaggio?
marcar | fissare, segnare | Queria [marcar] uma consulta. | Vorrei fissare una visita.
clicar | cliccare | É só [clicar] aqui. | Basta cliccare qui.
pesquisar | fare una ricerca | Vou [pesquisar] na internet. | Faccio una ricerca su internet.
instalar | installare | Podes [instalar] o programa? | Puoi installare il programma?
o programa | il programma | O [programa] começa às nove. | Il programma comincia alle nove.
disponível para falar | libero per parlare | Estás [disponível para falar]? | Sei libero per parlare?
um momento | un momento | Só [um momento], por favor. | Solo un momento, per favore.
mais tarde | più tardi | Telefono-te [mais tarde]. | Ti telefono più tardi.
imediatamente | immediatamente | Respondi [imediatamente]. | Ho risposto immediatamente.
de novo | di nuovo | Tenta [de novo], por favor. | Prova di nuovo, per favore.
um beijinho | un bacetto | Dá [um beijinho] à avó. | Dai un bacetto alla nonna.
o sistema | il sistema | O [sistema] está em baixo. | Il sistema non funziona.
`,
  readings: [
    reading(
      'pt-read-phone',
      'Una telefonata',
      '— Estou?\n— Boa tarde. Posso falar com a doutora Lopes?\n— Ela acabou de sair. Quer deixar uma mensagem?\n— Sim. Diga-lhe que não posso ir à consulta amanhã. Queria marcar outro dia.\n— Muito bem. Pode ser sexta às dez?\n— Perfeito, obrigada!',
      '«Acabou de sair» è è appena uscita. «Diga-lhe» è le dica.',
      [
        {
          prompt: 'Perché la dottoressa non risponde?',
          options: ['È appena uscita', 'È malata', 'È in riunione', 'Il numero è sbagliato'],
          why: '«Ela acabou de sair.»',
        },
        {
          prompt: 'Che cosa ottiene chi chiama?',
          options: [
            'Una visita venerdì alle dieci',
            'Una visita domani',
            'Il numero della dottoressa',
            'Una ricetta',
          ],
          why: '«Pode ser sexta às dez?» «Perfeito.»',
        },
      ],
    ),
  ],
});
