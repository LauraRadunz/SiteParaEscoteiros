/* Jornada no Lagamar: história longa, com rotas que realmente se separam.
   Três caminhos no primeiro dia (costa, travessia, manguezal), cada um com o seu segundo dia e os seus finais. */
(() => {
  const GRAVES = ["biaMal", "arraiaMal", "torniquete", "arvore", "juntos", "raioAgua", "escondeu", "teimou", "colisao", "deriva", "nadou",
    "acucar", "deixou", "nadaram", "esperouAgua", "semPermissao", "sumidos", "dividiuBusca", "naoAjudou", "puxou", "atolou", "culpou",
    "salobra", "sede", "separou", "maisPerdidos", "virou", "naoSinalizou", "semColete", "terral", "contraVento", "reboque"];
  const graves = s => GRAVES.filter(f => s.flags[f]).length;
  // Final bom só sem nenhum erro grave e com a patrulha inteira; um único erro já tira o final bom
  const nivel = s => { const g = graves(s); return g === 0 && s.saude >= 60 ? "bom" : g <= 1 && s.saude >= 30 ? "medio" : "ruim"; };
  const radio = s => s.flags.semCarga;

  window.HISTORIAS = window.HISTORIAS || {};
  window.HISTORIAS.lagamar = {
    id: "lagamar", titulo: "Jornada no Lagamar", inicio: "rampa", embaralhar: true,
    nos: {
      /* ================= PRÓLOGO ================= */
      rampa: { nome: "A rampa, 5h40",
        texto: `Jornada Sênior: três dias de caiaque pelas baías de Guaraqueçaba até a Vila da Barra do Superagui, com dois acampamentos no caminho. É a sua primeira jornada como monitor e, pela regra, a patrulha vai sozinha. Os chefes Casara e Andrei ficam em terra com uma voadeira, e o contato é pelo rádio VHF às 8h, às 12h e às 17h.

        A patrulha: você e a Bia (15, primeira jornada) no caiaque vermelho; a Akemi (17, a mais experiente em canoagem) e o Henrique (16, bom de mapa) no amarelo; o Chico (16, forte e apressado) e a Heloísa (17) no azul. E no caiaque verde vão a Laura (17), a navegadora da patrulha, com a carta náutica, a tábua de marés e a bússola sob responsabilidade dela, e o Arthur (16), o remador mais forte da tropa, que leva o kit de primeiros socorros.

        Rampa de Guaraqueçaba, 5h40. Previsão: 33 °C, vento fraco de manhã, rajadas e temporais isolados à tarde. Maré baixa ao meio-dia, cheia às 18h. Na conferência rápida, você e a Laura notam três coisas: o Chico amarrou o colete no deck do caiaque "porque esquenta"; a Bia trouxe só uma garrafa de 1,5 litro; e o rádio está com metade da bateria, porque o carregador ficou no carro dos chefes, que já foram embora.`,
        licao: "Na água, colete é vestido e afivelado, não carregado: ninguém consegue vestir um colete depois de cair. Num dia de calor remando, cada pessoa precisa de pelo menos 3 litros de água. E o rádio é a única linha da patrulha com o resto do mundo. Meia hora de checklist na rampa evita horas de problema na água.",
        escolhas: [
          { t: "Parar tudo e fazer o checklist: colete vestido e afivelado em todos, completar a água de todo mundo na venda da rampa e deixar o rádio carregando no power bank até a saída.", pts: 10, ef: { tempo: -5 }, vai: "rota",
            fb: "A venda abre às 6h. Vocês saem às 6h25, com 4 litros por pessoa e o rádio quase cheio. O Chico veste o colete resmungando." },
          { t: "Mandar o Chico vestir o colete e sair. Água dá para dividir, e o rádio só é usado três vezes por dia.", pts: 5, flag: ["poucaAgua", "semCarga"], vai: "rota",
            fb: "Vocês saem às 5h55, aproveitando o fresco da manhã. A Bia coloca a garrafa entre os pés." },
          { t: "Sair logo para aproveitar o fresco. São todos experientes, e cada um cuida do próprio equipamento.", pts: 1, flag: ["poucaAgua", "semCarga", "semColete"], vai: "rota",
            fb: "Vocês saem às 5h50. A água está lisa como um espelho. O colete do Chico continua amarrado no deck." },
        ] },

      rota: { nome: "Três caminhos",
        texto: `Primeira parada, 7h. A Laura abre a carta náutica dentro de um saco estanque. O acampamento do primeiro dia é numa praia da Ilha das Peças, e ela mostra os três jeitos de chegar lá:

        Pela costa, contornando as margens: uns 18 km, sempre a menos de 300 metros de terra. Chegada por volta das 13h, antes do horário dos temporais.

        Atravessando a baía em linha reta: uns 11 km, mas com 4 km de água aberta, longe de qualquer margem. Chegada por volta das 10h30.

        Pelos canais do manguezal: protegido do vento e com sombra, mais ou menos a mesma distância da costa. Mas muitos canais ficam rasos na maré baixa do meio-dia.

        O Chico quer a travessia: "Em duas horas e meia a gente está deitado na praia." O Henrique prefere o mangue: "Sombra o dia todo." A Laura lembra: "A previsão fala em temporal à tarde. Isso tem que entrar na conta." A Akemi olha para você.`,
        licao: "Numa travessia, o risco cresce com a distância da margem: longe da terra, qualquer vento vira onda e qualquer problema vira emergência. Planeje a rota com a maré e com a previsão, e tenha sempre uma 'rota de fuga', um lugar perto onde dá para sair da água. O caminho mais curto quase nunca é o mais seguro.",
        escolhas: [
          { t: "Pela costa: mais longe, mas com terra sempre por perto e chegada antes dos temporais.", pts: 10, vai: "c_calor",
            fb: "O Chico revira os olhos. Vocês seguem a linha da margem, com praias, pedras e mangue sempre por perto." },
          { t: "A travessia pela baía: menos horas no sol e chegada bem antes da tarde.", pts: 3, vai: "b_travessia",
            fb: "Vocês apontam os caiaques para a ilha, uma mancha verde lá longe. Em quarenta minutos, a margem atrás de vocês vira um risco fino." },
          { t: "Pelos canais do manguezal: sombra e água protegida do vento.", pts: 5, vai: "m_canais",
            fb: "Vocês entram num canal escuro e fresco. O barulho do vento some e aparece o zumbido dos mosquitos." },
        ] },

      /* ================= ROTA 1: A COSTA ================= */
      c_calor: { nome: "O sol do meio da manhã",
        texto: s => `10h20. Não tem uma nuvem no céu, e o sol bate na água e volta na cara. Vocês pararam de conversar faz tempo. A Bia para de remar e diz que está com uma dor de cabeça muito forte e enjoada.

        ${s.flags.poucaAgua ? "A garrafa dela está vazia desde as 9h. A pele dela está vermelha, seca e quente: com todo esse sol, ela parou de suar. Você pergunta onde vocês estão e ela demora para responder." : "Ela está vermelha e suando muito. Tem água sobrando, mas ela bebeu pouco."}

        Tem uma pequena praia com árvores a uns 400 metros. A Ilha das Peças ainda está a 9 km.`,
        licao: "Calor, esforço e pouca água levam à exaustão pelo calor (dor de cabeça, enjoo, suor, fraqueza), que pode virar insolação, uma emergência: pele quente e seca, confusão, fala estranha. Pare na sombra, resfrie (água no corpo, pano molhado no pescoço, nas axilas e na virilha) e hidrate aos poucos, com sais.",
        escolhas: [
          { t: "Ir até a praia com sombra, molhar a Bia, pôr panos molhados no pescoço e nas axilas, dar soro em goles e só sair quando ela estiver bem de verdade.", pts: 10, ef: { tempo: -15 },
            vai: s => s.flags.poucaAgua ? "c_insolacao" : "c_arraia",
            fb: s => s.flags.poucaAgua ? "Na sombra, a Bia senta e fica olhando para o nada. Ela não responde direito quando você pergunta o nome dela." : "Quarenta minutos depois, a Bia já está conversando, e a dor de cabeça virou um incômodo. Ela promete beber de 15 em 15 minutos." },
          { t: "Dividir a sua água com ela e seguir devagar: na praia ela ficaria parada no sol do mesmo jeito.", pts: 4, flag: "biaMal",
            vai: s => s.flags.poucaAgua ? "c_insolacao" : "c_arraia",
            fb: s => s.flags.poucaAgua ? "Ela bebe dois goles e não quer mais. Vinte minutos depois, ela larga o remo e começa a falar coisas sem sentido." : "Ela bebe e volta a remar, devagar. Meia hora depois, ainda reclama da cabeça." },
          { t: "Ela para de remar e descansa deitada no caiaque, e você rema pelos dois até a ilha.", pts: 2, flag: "biaMal", ef: { saude: -10 },
            vai: s => s.flags.poucaAgua ? "c_insolacao" : "c_arraia",
            fb: s => s.flags.poucaAgua ? "Deitada no sol, sem nenhuma sombra, a Bia para de responder." : "Você chega exausto ao lanche do meio-dia. A Bia continua com dor de cabeça e quase não come." },
        ] },

      c_insolacao: { nome: "Isso não é mais cansaço",
        texto: s => `A Bia está confusa. Ela fala coisas sem sentido, a pele está quente e seca, e ela tenta tirar o colete dizendo que está "pegando fogo". Isso não é mais cansaço: é insolação. E insolação mata.

        ${radio(s) ? "Você liga o rádio: a tela pisca e apaga. Sem bateria. O celular da Akemi tem um tracinho de sinal." : "O rádio está funcionando."} A praia rasa está a poucos metros.`,
        licao: "Insolação com confusão mental é emergência: o corpo perdeu a capacidade de se resfriar. O tratamento é resfriar o mais rápido possível (imersão em água até o pescoço, segurando a pessoa, ou molhar e abanar sem parar) e pedir resgate ao mesmo tempo. Não force água em quem está confuso: pode engasgar. Não espere a pessoa 'voltar a si' sozinha.",
        escolhas: [
          { t: "Colocar a Bia sentada na água rasa até o pescoço, com a Laura segurando a cabeça dela fora d'água, enquanto você pede resgate (canal 16 do rádio, os chefes e o 193).", pts: 10, vai: "fim_insolacao_bom",
            fb: s => radio(s) ? "A ligação cai duas vezes, mas na terceira o chefe Casara entende onde vocês estão. A voadeira chega em 35 minutos. A Bia já sabe o próprio nome de novo." : "O chefe Casara chega em 25 minutos com a voadeira. Na água, a Bia já sabe o próprio nome de novo." },
          { t: "Deitar a Bia na sombra, dar bastante água e esperar ela melhorar antes de chamar alguém.", pts: 3, ef: { saude: -30 }, vai: "fim_insolacao_ruim",
            fb: "Ela engasga com a água e vomita. Meia hora depois, está pior, e só então vocês pedem ajuda." },
          { t: "Remar o mais rápido possível até a Ilha das Peças, onde os chefes podem buscar vocês.", pts: 1, ef: { saude: -30 }, vai: "fim_insolacao_ruim",
            fb: "Mais uma hora no sol, sem resfriamento. Quando vocês param, a Bia não responde mais." },
        ] },

      c_arraia: { nome: "A arraia",
        texto: `Meio-dia, maré baixa. Vocês param para almoçar numa praia com uma faixa larga de água rasa e areia lodosa. O Chico desce do caiaque dando passos largos, com água até o joelho, para puxar o barco. De repente ele grita e cai sentado. Uma arraia sai deslizando.

        O calcanhar tem um furo pequeno, sangrando pouco. Mas a dor, ele diz, é "a pior da vida", e está subindo pela perna. Ele está pálido e suando frio.`,
        licao: "Na água rasa, ande arrastando os pés: a arraia foge antes de você pisar. Se ela ferroar, tire a pessoa da água, lave o ferimento e mergulhe o pé em água o mais quente que ela aguente sem se queimar (teste na sua mão) por 30 a 90 minutos. O calor quebra o veneno e alivia a dor. Nada de torniquete, corte, sucção ou gelo. E procure um médico: pedaços do ferrão infeccionam.",
        escolhas: [
          { t: "Tirar o Chico da água, lavar, esquentar água no fogareiro e manter o pé dele em água bem quente (testada na sua mão) por uma hora. Avisar os chefes no contato do meio-dia.", pts: 10, ef: { tempo: -20 }, flag: "arraia", vai: "c_temporal",
            fb: s => `A Laura acende o fogareiro e testa a temperatura na própria mão a cada minuto. Em vinte minutos de água quente, a dor cai pela metade. ${radio(s) ? "O rádio chia: 'Entendido, avaliamos à tarde.' A bateria já está num tracinho." : "O chefe Casara pede para vocês avisarem qualquer febre ou inchaço."}` },
          { t: "Colocar gelo do isotérmico, enrolado num pano, para diminuir a dor e o inchaço.", pts: 3, flag: ["arraia", "arraiaMal"], vai: "c_temporal",
            fb: "O gelo alivia por um minuto, e depois a dor volta com tudo. O Chico passa a hora seguinte gemendo." },
          { t: "Amarrar um torniquete acima do tornozelo para o veneno não subir pela perna.", pts: 0, flag: ["arraia", "torniquete"], ef: { saude: -10 }, vai: "c_temporal",
            fb: "O pé fica roxo e a dor só piora. Quarenta minutos depois, a Akemi lembra do curso de primeiros socorros e solta o torniquete." },
        ] },

      c_temporal: { nome: "A nuvem couve-flor",
        texto: s => `${s.tempo < 60 ? "Já são quase 15h" : "13h40"}. Faltam uns 3 km para a Ilha das Peças. ${s.flags.arraia ? "O Chico rema com o pé esticado, sem conseguir fazer força. " : ""}${s.flags.cansados ? "Os braços de todos estão moídos depois da manhã inteira contra o vento. " : ""}

        A sudoeste, uma nuvem enorme cresce como uma couve-flor branca, com a base escura e chata. A Laura conta os segundos entre o clarão e o trovão: doze. "Uns quatro quilômetros. E está vindo para cá." O vento muda de direção de repente e esfria.

        Do lado esquerdo, a uns 200 metros, tem uma praia de areia com mato atrás. A ilha está bem na frente: dá até para ver as barracas de outro grupo.`,
        licao: "Ouviu trovão, você está ao alcance de um raio. Na água, você é o ponto mais alto. Saia da água imediatamente pela margem mais próxima e só volte 30 minutos depois do último trovão. Ficar parado no meio da água esperando o temporal passar é o pior lugar possível.",
        escolhas: [
          { t: "Sair da água agora pela praia mais próxima e esperar o temporal passar lá.", pts: 10, vai: "c_abrigo",
            fb: "Vocês puxam os caiaques para a areia no momento em que caem as primeiras gotas grossas." },
          { t: "Acelerar: em 25 minutos de remada forte vocês chegam ao acampamento.", pts: 2, flag: "raioAgua", ef: { moral: -10 }, vai: "c_raio",
            fb: "Vocês remam forte. Na metade do caminho, o céu fica preto e a chuva vem de lado." },
          { t: "Juntar todos os caiaques lado a lado no meio da água e esperar o temporal passar.", pts: 1, flag: "raioAgua", ef: { moral: -10 }, vai: "c_raio",
            fb: "Vocês seguram os caiaques uns nos outros. A chuva chega como uma parede." },
        ] },

      c_raio: { nome: "Cabelo arrepiado",
        texto: `Um clarão branco e um estrondo ao mesmo tempo, como uma explosão. O raio caiu na água a menos de 200 metros. Os pelos do seu braço estão arrepiados e a nuca formiga. Ninguém consegue falar. A chuva é tão forte que mal dá para ver o caiaque do lado.

        A margem mais próxima é um paredão de mangue a uns 150 metros. O acampamento está a mais de um quilômetro.`,
        licao: "Pelo arrepiado ou formigamento significam que um raio pode cair muito perto. Na água, a única saída é chegar à terra o mais rápido possível. Separem os barcos (uns 15 metros) para que um raio não atinja todo mundo e sempre sobre alguém para socorrer. Vítima de raio não fica 'eletrizada': pode ser tocada e precisa de RCP imediata se não estiver respirando.",
        escolhas: [
          { t: "Ir para o mangue agora, com os caiaques espalhados uns 15 metros entre si, e se abrigar na margem até 30 minutos depois do último trovão.", pts: 10, vai: "c_abrigo",
            fb: "Vocês remam como nunca. Dois minutos depois, outro raio cai bem onde vocês estavam." },
          { t: "Continuar até o acampamento: lá tem abrigo de verdade.", pts: 0, vai: "fim_raio",
            fb: "Mais um minuto de remada. Depois, só branco." },
          { t: "Deitar dentro dos caiaques, para ficar mais baixo que as ondas, e esperar.", pts: 1, vai: "fim_raio",
            fb: "Vocês se encolhem nos barcos, juntos, no meio da baía. O próximo raio cai a poucos metros." },
        ] },

      c_abrigo: { nome: "Onde se esconder",
        texto: s => `${s.flags.raioAgua ? "Vocês sobem num barranco de areia na borda do mangue, encharcados e tremendo de susto." : "Na praia, o vento derruba galhos e a chuva bate de lado."} Os trovões vêm um atrás do outro, com menos de cinco segundos entre o clarão e o barulho.

        Você olha em volta: uma figueira enorme e isolada na ponta da areia, com uma copa que parece um guarda-chuva. Um trecho de mato baixo e fechado mais para trás. E a lona grande, que dá para todo mundo se esconder junto embaixo.`,
        licao: "Na tempestade em terra: longe de árvores isoladas, de topos e da água. Agachado, pés juntos, em cima de algo isolante (colete, isolante térmico), cabeça baixa. O grupo fica espalhado, com uns 5 metros entre as pessoas, para que um raio não atinja todo mundo. Mato baixo e uniforme é melhor do que uma árvore alta sozinha.",
        escolhas: [
          { t: "Espalhar o grupo no mato baixo, cada um agachado em cima do colete, pés juntos, uns 5 metros entre as pessoas.", pts: 10, vai: "c_noite",
            fb: "Quarenta minutos de agonia. Um raio cai na figueira da ponta e arranca um galho do tamanho de um carro. Ninguém se machuca." },
          { t: "Todo mundo embaixo da figueira, que protege da chuva.", pts: 0, flag: "arvore", ef: { saude: -30, moral: -20 }, vai: "c_noite",
            fb: "Um estalo ensurdecedor. O raio cai na figueira, a corrente corre pelo chão molhado e derruba os oito. A Akemi fica com as pernas dormentes por vinte minutos, e o Henrique tem uma queimadura no ombro, onde estava encostado no tronco." },
          { t: "Todos juntos embaixo da lona, abraçados para se esquentar.", pts: 4, flag: "juntos", ef: { saude: -5 }, vai: "c_noite",
            fb: "Um raio cai na água a uns 50 metros. Vocês sentem um formigamento nos pés. Se tivesse sido mais perto, teria atingido os oito de uma vez." },
        ] },

      c_noite: { nome: "O relatório",
        texto: s => {
          const f = s.flags;
          const incid = [f.biaMal && "a dor de cabeça da Bia no calor", f.arraia && "a arraia do Chico", f.emborcou && "o caiaque virado no meio da baía",
            (f.raioAgua || f.arvore || f.juntos) && "o raio", (f.puxou || f.atolou) && "a lama", f.salobra && "a água do canal que fez gente vomitar",
            (f.separou || f.maisPerdidos) && "o pessoal que se perdeu no mangue", f.chegouNoite && "a navegação no escuro"].filter(Boolean);
          const chegada = f.chegouNoite ? "21h. Depois de duas horas no escuro, a lanterna ilumina a areia da Ilha das Peças. Na praia, uma voadeira com holofote: os chefes estavam procurando vocês."
            : f.viaDireita ? "16h30. A maré sobe o suficiente e vocês finalmente atravessam até a Ilha das Peças, enlameados até a cintura."
            : "17h. O temporal passou e vocês chegam à Ilha das Peças com o céu limpando.";
          return `${chegada} As barracas sobem, a janta vai para o fogareiro.

          ${incid.length ? `O dia teve de tudo: ${incid.join(", ")}.` : "Foi um dia longo e quente, mas sem sustos."} ${f.chegouNoite ? "O chefe Casara, ali na sua frente, pergunta: \"O que aconteceu hoje?\"" : `Hora do contato. ${radio(s) ? "A bateria do rádio está no fim: dá para uma última conversa. " : ""}O chefe Casara chama: "Patrulha, como foi o dia?"`}

          ${incid.length ? "O Chico sussurra do seu lado: \"Se você contar tudo, eles cancelam a jornada.\"" : ""}`;
        },
        licao: "O relatório para os chefes tem que ser completo e honesto, principalmente sobre saúde. Ferimento de arraia infecciona, quem levou choque de raio precisa ser avaliado (o coração pode ser afetado), e quem passou mal no calor pode piorar. Esconder problemas para 'não perder a jornada' tira dos chefes a chance de proteger a patrulha.",
        escolhas: [
          { t: "Contar tudo, em ordem, e pedir que os chefes avaliem quem precisa de atendimento.", pts: 10, se: s => s.flags.biaMal || s.flags.arraia || s.flags.emborcou || s.flags.raioAgua || s.flags.arvore || s.flags.juntos || s.flags.puxou || s.flags.atolou || s.flags.salobra || s.flags.separou || s.flags.maisPerdidos || s.flags.chegouNoite,
            vai: s => s.flags.arraiaMal || s.flags.torniquete || s.flags.arvore ? "c_avaliacao" : "p_manha",
            fb: s => s.flags.arraiaMal || s.flags.torniquete || s.flags.arvore ? "Silêncio do outro lado. Depois: \"Obrigado pela sinceridade. Estamos indo aí agora.\"" : "\"Fizeram bem em contar. Descansem. Amanhã, contato às 8h.\"" },
          { t: "Dizer que está tudo bem: os problemas já passaram e ninguém quer perder a jornada.", pts: 0, flag: "escondeu", se: s => s.flags.biaMal || s.flags.arraia || s.flags.emborcou || s.flags.raioAgua || s.flags.arvore || s.flags.juntos || s.flags.puxou || s.flags.atolou || s.flags.salobra || s.flags.separou || s.flags.maisPerdidos || s.flags.chegouNoite,
            vai: "p_manha", fb: "\"Ótimo! Amanhã às 8h, câmbio.\" O Chico te dá um tapinha nas costas." },
          { t: "Contar de forma resumida: \"Tivemos uns imprevistos, mas já está tudo bem.\"", pts: 3, flag: "escondeu", se: s => s.flags.biaMal || s.flags.arraia || s.flags.emborcou || s.flags.raioAgua || s.flags.arvore || s.flags.juntos || s.flags.puxou || s.flags.atolou || s.flags.salobra || s.flags.separou || s.flags.maisPerdidos || s.flags.chegouNoite,
            vai: "p_manha", fb: "\"Que imprevistos?\" \"Nada demais, chefe.\" \"Ok. Amanhã às 8h.\"" },
          { t: "Fazer o relatório completo: rota, horários, como está cada um e o plano para amanhã.", pts: 10, se: s => !(s.flags.biaMal || s.flags.arraia || s.flags.emborcou || s.flags.raioAgua || s.flags.arvore || s.flags.juntos || s.flags.puxou || s.flags.atolou || s.flags.salobra || s.flags.separou || s.flags.maisPerdidos || s.flags.chegouNoite),
            vai: "p_manha", fb: "\"Relatório de monitor de verdade. Amanhã às 8h, câmbio.\"" },
          { t: "Curto e grosso: \"Tudo certo, amanhã às 8h, câmbio.\"", pts: 6, se: s => !(s.flags.biaMal || s.flags.arraia || s.flags.emborcou || s.flags.raioAgua || s.flags.arvore || s.flags.juntos || s.flags.puxou || s.flags.atolou || s.flags.salobra || s.flags.separou || s.flags.maisPerdidos || s.flags.chegouNoite),
            vai: "p_manha", fb: "\"Câmbio.\" Os chefes não sabem nem a que horas vocês chegaram." },
        ] },

      c_avaliacao: { nome: "A jornada é da patrulha",
        texto: s => `18h30. A voadeira chega e o chefe Andrei examina todo mundo. ${s.flags.arvore ? "Ele é direto: \"Quem levou choque de raio precisa de eletrocardiograma hoje. A Akemi e o Henrique vão para o hospital.\" " : ""}${s.flags.arraiaMal || s.flags.torniquete ? "O pé do Chico está inchado e arroxeado. \"Ferimento de arraia infecciona fácil, e pode ter pedaço de ferrão aí dentro. Ele vai para o hospital.\" " : ""}

        Então ele olha para você: "Monitor, a jornada é da patrulha. O que vocês decidem?"`,
        licao: "Quem precisa de avaliação médica vai, sem negociação. Depois, a decisão de continuar depende de sobrar um grupo seguro: duplas completas, equipamento e ânimo. Insistir para que machucados continuem 'porque estão dizendo que estão bem' é colocar o objetivo acima das pessoas.",
        escolhas: [
          { t: "Quem se machucou vai com os chefes. A jornada só continua se sobrarem duplas completas e gente em condições.", pts: 10, flag: "desfalque", ef: { moral: -15 },
            vai: s => s.flags.arvore ? "fim_encerrou" : "p_manha",
            fb: s => s.flags.arvore ? "Sem a Akemi e o Henrique, e com todo mundo abalado pelo raio, não sobra patrulha. A jornada termina aqui." : "O Chico vai para Paranaguá. Os chefes deixam um caiaque individual para a Heloísa. A jornada continua com sete." },
          { t: "Pedir para todos continuarem: os feridos dizem que estão bem, e é a jornada da vida deles.", pts: 1, flag: "teimou", vai: "p_manha",
            fb: "O chefe Andrei respira fundo. \"Tá. Mas qualquer coisa, vocês me chamam.\" Ele não parece convencido." },
          { t: "Encerrar a jornada para todos: uma patrulha sai junta e volta junta.", pts: 7, vai: "fim_encerrou",
            fb: "Os chefes concordam. Amanhã cedo, todos voltam de barco." },
        ] },

      p_manha: { nome: "Segundo dia", rota: s => s.flags.escondeu && (s.flags.arraiaMal || s.flags.torniquete) ? "p_febre" : "p_dia2" },

      p_febre: { nome: "O pé do Chico",
        texto: `5h. O Chico te acorda. O pé está inchado até o tornozelo, vermelho, quente e latejando. Ele está com calafrios e a testa pegando fogo.

        "Não conta pra ninguém. Se contar agora, vão saber que a gente escondeu ontem. No Superagui tem posto de saúde."`,
        licao: "Vermelhidão que se espalha, calor, inchaço, pus e febre depois de um ferimento são sinais de infecção, e ferimento de arraia infecciona muito, às vezes com pedaços do ferrão dentro. Isso precisa de médico no mesmo dia. Um erro escondido ontem não se conserta escondendo de novo hoje: conte tudo, inclusive que esconderam.",
        escolhas: [
          { t: "Chamar os chefes agora e contar tudo, inclusive que vocês esconderam ontem.", pts: 10, flag: "desfalque", ef: { moral: -15 }, vai: "p_dia2",
            fb: "O chefe Casara chega às 6h com a voadeira. Ele não grita. Só diz: \"Obrigado por contar agora.\" O Chico vai para Paranaguá, e a Heloísa segue num caiaque individual que os chefes trouxeram." },
          { t: "Dar um antitérmico, enfaixar o pé e seguir: no Superagui tem posto de saúde.", pts: 1, flag: "febre", vai: "p_dia2",
            fb: "O remédio baixa a febre por algumas horas. O Chico rema calado e pálido." },
        ] },

      p_dia2: { nome: "O canal na neblina",
        texto: s => `Segundo dia. ${s.flags.desfalque ? "Sem o Chico, a patrulha está menor e mais quieta. " : ""}Para chegar ao Superagui, vocês precisam atravessar o canal entre as ilhas: 1,2 km de água por onde passa toda a maré da baía e todos os barcos de pesca.

        A Laura confere a tábua: maré cheia às 6h50. Perto desse horário a água fica quase parada (o "estofo"). Depois, a vazante começa a correr forte para o mar.

        O problema: uma cerração branca e grossa cobre o canal. Não dá para ver a outra margem. Os pescadores da praia dizem que ela levanta lá pelas 8h30. E dá para ouvir motores de barco lá no meio, sem ver de onde vêm.`,
        licao: "Em canal com barcos, a neblina é mais perigosa que a correnteza: um caiaque é quase invisível e o barulho do motor engana a direção. Espere a visibilidade. Para atravessar correnteza, aponte o barco em ângulo contra ela e mire um ponto mais acima na outra margem: a correnteza faz o resto.",
        escolhas: [
          { t: "Atravessar agora, no estofo, mesmo com neblina: caiaques colados, bússola, apito e lanterna.", pts: 4, vai: "p_cerracao",
            fb: "Vocês entram na neblina. Em dois minutos, a praia atrás some." },
          { t: "Esperar a neblina levantar e atravessar com a vazante, em ângulo contra a correnteza, mirando um ponto bem acima na outra margem.", pts: 10, ef: { tempo: -10 }, vai: "p_correnteza",
            fb: "Às 8h40, o sol rasga a neblina e o canal aparece inteiro, com a água correndo forte para o mar." },
          { t: "Esperar o próximo estofo, na maré baixa da tarde, quando não haverá neblina nem correnteza.", pts: 5, ef: { tempo: -35 }, vai: "p_tarde",
            fb: "Vão ser seis horas de espera na praia. A patrulha não está feliz." },
        ] },

      p_cerracao: { nome: "O motor na neblina",
        texto: `No meio do canal, vocês só enxergam uns 20 metros de água cinzenta. A bússola aponta o rumo, mas a outra margem não aparece.

        De repente, um ronco de motor. Vem de algum lugar à esquerda... ou da frente? O som cresce rápido. É um barco de pesca vindo na direção de vocês, sem ver ninguém.`,
        licao: "Em neblina, faça barulho e fique junto: apito em sopros curtos e repetidos, luz forte, caiaques colados formando um alvo maior. Remar no desespero numa direção que você não tem certeza pode jogar você na frente do barco. Melhor ainda: não entrar no canal com neblina.",
        escolhas: [
          { t: "Juntar os caiaques, todos apitando sem parar e balançando lanternas e remos para o alto.", pts: 10, vai: "p_dirceu",
            fb: "O motor diminui. Um barco de madeira surge da neblina a uns dez metros, desviando. O pescador grita alguma coisa nada simpática. Vocês chegam à outra margem tremendo." },
          { t: "Remar o mais rápido possível para a frente, para sair do caminho.", pts: 2, flag: "colisao", ef: { saude: -20, moral: -15 }, vai: "p_dirceu",
            fb: "O barco aparece do lado e bate de raspão na proa do caiaque amarelo. A Akemi cai na água e corta o braço no casco. O pescador para, ajuda a tirar ela da água e reboca vocês até a margem." },
          { t: "Dar meia-volta e remar de volta para a praia de onde saíram.", pts: 5, ef: { tempo: -15 }, vai: "p_correnteza",
            fb: "O barco passa a uns 30 metros, sem ver vocês. Vocês voltam à praia e esperam a neblina levantar." },
        ] },

      p_correnteza: { nome: "A vazante",
        texto: s => `9h. A neblina sumiu. A vazante corre forte, formando redemoinhos perto das pedras da ponta. Você explica o plano: caiaque apontado contra a correnteza, em ângulo, mirando a ponta da praia lá em cima.

        No meio do canal, o caiaque azul (${s.flags.desfalque ? "a Heloísa, sozinha" : "o Chico e a Heloísa"}) aponta reto para a outra margem e começa a ser arrastado para baixo, em direção à boca do canal, onde a água encontra as ondas do mar aberto. A distância aumenta rápido.`,
        licao: "Quem está sendo levado pela correnteza não deve lutar contra ela de frente: é melhor remar na diagonal até uma margem mais abaixo, aceitando chegar em outro lugar. Quem ajuda não pode entrar na mesma armadilha: um resgate com dois barcos em perigo vira dois problemas. Grite instruções curtas e claras.",
        escolhas: [
          { t: "Gritar para o caiaque azul virar para a margem mais próxima abaixo e remar na diagonal, e ir acompanhando por fora da correnteza mais forte.", pts: 10, vai: "p_dirceu",
            fb: "O caiaque azul para de brigar com a água e sai numa praia 400 metros abaixo. Uma caminhada pela areia e todos estão juntos de novo." },
          { t: "Ir até o caiaque azul e rebocá-lo de volta, contra a correnteza.", pts: 3, flag: "deriva", ef: { saude: -15 }, vai: "p_dirceu",
            fb: "Os dois caiaques são arrastados juntos até as primeiras ondas da barra. Uma onda quebra de lado e quase vira vocês. Só depois de vinte minutos de remada desesperada vocês conseguem sair na praia." },
          { t: "Mandar remarem com toda a força direto contra a correnteza, de volta para o grupo.", pts: 1, flag: "deriva", ef: { saude: -20, moral: -10 }, vai: "p_dirceu",
            fb: s => s.flags.desfalque ? "A Heloísa rema até não aguentar e mesmo assim é levada até a boca do canal. Uma onda vira o caiaque. Ela fica agarrada ao casco, com o colete, até um pescador tirá-la da água."
              : s.flags.semColete ? "Eles remam até não aguentar e são levados até a boca do canal. Uma onda vira o caiaque, e o colete do Chico, ainda amarrado no deck, fica preso no barco. Ele afunda duas vezes antes de a Heloísa conseguir puxar ele pelo braço. Um pescador tira os dois da água."
              : "Eles remam até não aguentar e são levados até a boca do canal. Uma onda vira o caiaque. Os dois ficam agarrados ao casco, com os coletes, até um pescador tirá-los da água." },
        ] },

      p_tarde: { nome: "Seis horas de espera",
        texto: `10h. A neblina já foi embora, mas vocês decidiram esperar o estofo da tarde. A praia está quente e não tem muito o que fazer.

        O Henrique e o Arthur aparecem de sunga: "A gente vai nadar até aquele banco de areia no meio do canal. Tá pertinho, e a gente vai de colete." A vazante está correndo forte.`,
        licao: "Canal de maré não é piscina: a correnteza pode passar de 1 metro por segundo, mais rápido do que qualquer pessoa nada. Banco de areia no meio do canal some quando a maré muda. Numa jornada, ninguém entra na água fora do planejado, e o tempo de espera também é tempo de patrulha: descanso, sombra, comida, revisão da rota.",
        escolhas: [
          { t: "Não: ninguém entra no canal. Vocês fazem um lanche na sombra e revisam juntos a rota da tarde.", pts: 10, vai: "p_dirceu",
            fb: "Os dois reclamam, mas ficam. Meia hora depois, o banco de areia está completamente coberto pela água." },
          { t: "Deixar, já que vão de colete e o banco é perto.", pts: 2, flag: "nadou", ef: { saude: -15 }, vai: "p_dirceu",
            fb: "Na metade do caminho, a correnteza leva os dois. Eles passam pelo banco sem conseguir parar e só saem na areia 300 metros abaixo, exaustos e arranhados nas ostras das pedras." },
        ] },

      p_dirceu: { nome: "A canoa à deriva",
        texto: s => `${s.tempo < 45 ? "15h" : "10h30"}. Já do lado do Superagui, perto de um mangue, vocês veem uma canoa de pesca à deriva, girando devagar. Dentro dela, um senhor caído de lado, de chapéu de palha.

        Ele está consciente, mas confuso. Quando você pergunta o nome, ele responde algo enrolado, que parece "Dirceu". O lado direito da boca está caído, e ele não consegue levantar o braço direito. Tenta se sentar e escorrega de novo. A Laura se ajoelha na beira do caiaque: "Seu Dirceu, sorri pra mim. Agora levanta os dois braços." Só o lado esquerdo responde.

        ${radio(s) ? "O rádio está sem bateria desde ontem. O celular do Henrique tem sinal fraco." : "O rádio tem bateria."} A Vila da Barra do Superagui fica a uns 2 km, e lá tem posto de saúde e voadeiras.`,
        licao: "AVC: lembre do SAMU. Sorria (a boca fica torta?), Abrace (consegue levantar os dois braços?), Música (consegue repetir uma frase simples?), Urgente (ligue 192). Anote a hora em que os sintomas começaram: o tratamento só funciona nas primeiras horas. Não dê nada pela boca (a pessoa pode engasgar) e nunca deixe a pessoa sozinha.",
        escolhas: [
          { t: "É um AVC: anotar a hora, pedir socorro (rádio no canal 16 ou celular para o 192 e para os chefes) e rebocar a canoa até a vila, com alguém dentro dela segurando ele deitado de lado.", pts: 10, vai: "p_vila",
            fb: s => `${radio(s) ? "A ligação cai duas vezes, mas o SAMU entende o recado." : "O rádio do posto responde no canal 16."} A Laura entra na canoa, segura o Seu Dirceu deitado de lado e escreve na mão, de caneta, a hora em que vocês o encontraram. Quando vocês chegam à vila, uma voadeira já está esperando com o motor ligado.` },
          { t: "Dar água com açúcar: deve ser pressão baixa ou hipoglicemia por causa do sol.", pts: 2, flag: "acucar", ef: { moral: -10 }, vai: "p_vila",
            fb: "Ele engasga e tosse por um minuto inteiro, ficando roxo. A Laura o coloca de lado até ele voltar a respirar direito. Vocês perdem um tempo precioso e só então decidem rebocar a canoa até a vila." },
          { t: "Prender a canoa na sombra do mangue e remar rápido até a vila para buscar ajuda.", pts: 2, flag: "deixou", ef: { moral: -10 }, vai: "p_vila",
            fb: "Vocês chegam na vila em 20 minutos. A voadeira do posto volta com vocês, mas a canoa não está mais na sombra: a maré a soltou, e ela está encalhada no sol, com ele caído dentro." },
        ] },

      p_vila: { nome: "Barra do Superagui", rota: s => s.flags.febre ? "fim_febre" : "p_vila2" },

      p_vila2: { nome: "O convite dos pescadores",
        texto: s => `Barra do Superagui. O Seu Dirceu é levado de voadeira para o hospital em Paranaguá. ${s.flags.acucar || s.flags.deixou ? "O enfermeiro do posto diz que cada minuto conta em AVC, e que ele chegou mais tarde do que poderia." : "O enfermeiro do posto diz que vocês ganharam um tempo precioso para ele."} Os chefes chegam de barco no fim da tarde.

        Amanhã é o último dia: 14 km pela baía protegida até a chegada. Mas um grupo de pescadores amigos do Seu Dirceu, agradecidos, oferece: "Amanhã cedo a gente vai pro lado da Ilha do Mel, por fora, pelo mar. Vocês vão junto, remando do lado dos barcos. É muito mais bonito que a baía." Metade da patrulha se anima na hora.

        ${s.moral < 50 ? "Mas você olha para a patrulha e vê gente esgotada: a Bia mal fala, e o Henrique dormiu sentado no banco do posto." : "A patrulha está cansada, mas inteira e animada."}`,
        licao: "Mar aberto é outro esporte: ondas, arrebentação na barra e nenhuma margem para sair da água. Uma patrulha cansada, com o plano feito para baía protegida, não troca de rota no último dia por empolgação. E saber encerrar quando o grupo está no limite também é liderança.",
        escolhas: [
          { t: "Agradecer o convite e manter o plano: último dia pela baía protegida, saindo cedo para fugir do calor.", pts: 10, se: s => s.moral >= 50, vai: "p_terral",
            fb: "Os pescadores entendem. \"Baía é mais tranquila mesmo.\" Vocês dormem cedo." },
          { t: "Encerrar a jornada aqui: já foi coisa demais para três dias.", pts: 6, se: s => s.moral >= 50, flag: "encerrouVila", vai: "fim_encerrou" },
          { t: "Conversar com a patrulha e os chefes e encerrar a jornada aqui: o grupo está no limite.", pts: 10, se: s => s.moral < 50, flag: "encerrouVila", vai: "fim_encerrou" },
          { t: "Manter o plano pela baía: falta só um dia.", pts: 5, se: s => s.moral < 50, vai: "p_terral",
            fb: "O último dia é um arrastar de remos em silêncio. Vocês chegam, mas ninguém comemora." },
          { t: "Aceitar o convite: com os barcos dos pescadores do lado, o mar aberto fica seguro.", pts: 1, vai: "p_barra" },
        ] },

      p_barra: { nome: "A barra",
        texto: `Terceiro dia, 7h. Os barcos dos pescadores saem pela barra, a boca entre as ilhas onde a baía encontra o mar. Eles passam fácil pelas ondas. Vocês não.

        Na barra, as ondas quebram em séries de três ou quatro, com quase 1,5 metro, em vários pontos ao mesmo tempo. Lá na frente, os pescadores acenam: "Vem pelo meio, rápido, entre uma série e outra!" O seu caiaque, com a Bia, é o último da fila.`,
        licao: "Arrebentação é o lugar mais perigoso para um caiaque: a onda que quebra vira o barco e arrasta tudo, pessoas, remos e cascos batendo uns nos outros. Sem treino específico, não se entra. Voltar atrás numa decisão errada é melhor do que insistir nela.",
        escolhas: [
          { t: "Parar antes da arrebentação, reunir a patrulha e voltar para a baía, avisando os pescadores por sinais.", pts: 10, vai: "p_terral",
            fb: "Os pescadores dão de ombros e seguem. Vocês voltam para a baía e retomam o plano original." },
          { t: "Esperar a série passar e irem todos os caiaques juntos, remando forte pelo meio.", pts: 1, vai: "fim_barra",
            fb: "A série acaba. Vocês remam com tudo. Na metade, a primeira onda da série seguinte levanta à frente, maior que as outras." },
          { t: "Ir um caiaque de cada vez, com os outros esperando atrás da arrebentação para socorrer.", pts: 2, vai: "fim_barra",
            fb: "O amarelo passa. O verde, da Laura e do Arthur, passa. O azul passa por pouco. Quando chega a sua vez, a onda vem de lado." },
        ] },

      p_terral: { nome: "A água lisa",
        texto: s => `Terceiro dia, 9h. Faltam uns 7 km para a chegada${s.flags.naVila ? ", e os pescadores da vila já voltaram para casa" : ""}. Durante a noite o vento virou: agora sopra firme da terra para a baía, vindo das matas da serra. Perto da margem, a água está lisa como um espelho, sem nenhuma onda. Parece o dia mais calmo da jornada.

        À frente, uma enseada larga. Contornando pela margem são uns 5 km a mais, com o sol subindo. Cortando em linha reta, são 2 km, e com o vento soprando nas costas vocês chegariam voando. O Arthur já está rindo: "Com esse vento a gente nem precisa remar."

        Você olha para o meio da enseada: lá longe, a água começa a ficar riscada de branco.`,
        licao: "Vento terral (da terra para a água) engana: perto da margem a água fica lisa, porque a terra 'protege', mas quanto mais longe você vai, maiores ficam as ondas. E o vento leva para longe da terra: quem cansa, vira ou quer voltar precisa remar contra ele. Com terral, fique colado na margem, mesmo que seja mais longe.",
        escolhas: [
          { t: "Contornar a enseada colado na margem, com uma parada a cada hora.", pts: 10, ef: { tempo: -15 }, vai: s => s.flags.naVila ? "b_fim" : "fim_costa",
            fb: "O Arthur reclama dos 5 km a mais. Na metade da enseada, vocês veem um barco de pesca pequeno lá no meio, batendo nas ondas, voltando com dificuldade." },
          { t: "Cortar a enseada: a água está lisa e o vento empurra vocês na direção certa.", pts: 2, flag: "terral", vai: "p_terral2",
            fb: "Os primeiros 500 metros são uma delícia. Depois, as ondas começam a crescer atrás de vocês, e a ponta do outro lado não parece chegar mais perto." },
          { t: "Pedir aos chefes que rebocassem os caiaques com a voadeira até a chegada: o grupo está cansado e a água parece boa para isso.", pts: 4, flag: "reboque", vai: s => s.flags.naVila ? "b_fim" : "fim_costa",
            fb: "Os chefes rebocam vocês, mas a jornada termina num barco a motor. Na avaliação, o chefe Casara pergunta por que a patrulha não parou numa praia para descansar." },
        ] },

      p_terral2: { nome: "Empurrados para fora",
        texto: `No meio da enseada, o vento ficou forte, e as ondas, que vêm de trás, fazem os caiaques surfarem de lado. Você percebe uma coisa ruim: o vento não está empurrando vocês para a ponta do outro lado. Está empurrando para a boca da baía, onde ela se abre para o mar.

        O caiaque vermelho, o seu, está pesado: a Bia está com bolhas nas mãos e rema fraco. A margem de onde vocês saíram está a 1 km, contra o vento. A ponta do outro lado está a 1 km, mas de lado para o vento.`,
        licao: "Se o vento estiver levando você para longe, não lute de frente contra ele: reme na diagonal para a terra mais próxima que fique de lado para o vento, mesmo que seja longe do seu destino. Juntar os barcos e pedir ajuda cedo, enquanto todos ainda têm força, é muito melhor do que esperar alguém virar.",
        escolhas: [
          { t: "Juntar o grupo, avisar os chefes e remar todos na diagonal para a ponta mais próxima, de lado para o vento, aceitando sair longe da rota.", pts: 10, vai: s => s.flags.naVila ? "b_fim" : "fim_costa",
            fb: "Quarenta minutos de remada dura, de lado para as ondas. Vocês saem numa praia de pedras, 1,5 km fora da rota, com os braços tremendo. Mas na terra." },
          { t: "Dar meia-volta e remar de volta para a margem de onde saíram: é a única terra que vocês conhecem.", pts: 3, flag: "contraVento", ef: { saude: -25, moral: -15 }, vai: s => s.flags.naVila ? "b_fim" : "fim_costa",
            fb: "Contra o vento, cada remada rende um palmo. Depois de uma hora, a Bia larga o remo e chora de dor nas mãos. É a voadeira dos chefes que finalmente leva vocês de volta." },
          { t: "Continuar no rumo da chegada: já foi metade do caminho, e voltar agora seria perder o esforço.", pts: 0, flag: "contraVento", ef: { saude: -30, moral: -20 }, vai: s => s.flags.naVila ? "b_fim" : "fim_costa",
            fb: s => `A ponta passa longe, à direita. Na boca da baía, as ondas viram o caiaque azul. Um barco de pesca que voltava do mar tira ${s.flags.desfalque ? "a Heloísa" : "o Chico e a Heloísa"} da água, já do lado de fora da barra.` },
        ] },

      fim_costa: { nome: "Fim", rota: s => "fim_costa_" + nivel(s) },

      /* ================= ROTA 2: A TRAVESSIA ================= */
      b_travessia: { nome: "No meio da baía",
        texto: `8h40. Vocês estão bem no meio da baía, a 2 km de qualquer margem. O vento, que de manhã era fraco, agora sopra forte de lado, e a água lisa virou um mar de ondinhas com espuma branca. As ondas batem no costado e entram nos caiaques.

        O caiaque azul, do Chico e da Heloísa, está 100 metros atrás, zigue-zagueando. A Heloísa grita que tem muita água dentro do barco. A Ilha das Peças ainda está a uns 2,5 km. A Laura grita, apontando a carta: uma ilha menor, fora da rota, a 1 km, a favor do vento.`,
        licao: "Quando o tempo muda numa travessia, o objetivo deixa de ser o destino e passa a ser a margem mais segura. Junte o grupo (caiaques lado a lado ficam muito mais estáveis) e vá para a terra mais fácil de alcançar, mesmo fora da rota. Remar contra o vento esgota rápido.",
        escolhas: [
          { t: "Esperar o azul, juntar todos os caiaques e ir a favor do vento até a ilha menor, fora da rota.", pts: 10, vai: "b_ilha",
            fb: "Lado a lado, os caiaques param de balançar. Vocês surfam as ondinhas até uma praia estreita com casas de madeira." },
          { t: "Seguir em frente para a Ilha das Peças: são só 2,5 km, e o azul alcança.", pts: 3, vai: "b_emborcou",
            fb: "Você olha para trás de novo, cinco minutos depois. O caiaque azul não está mais lá. Só um casco virado." },
          { t: "Dar meia-volta e remar de volta para Guaraqueçaba, de onde vocês saíram.", pts: 4, flag: "cansados", ef: { saude: -15, tempo: -30, moral: -15 }, vai: "b_volta",
            fb: "Contra o vento, cada remada rende metade. A volta leva quase três horas." },
        ] },

      b_volta: { nome: "De volta à rampa",
        texto: `11h40. Vocês chegam à rampa de Guaraqueçaba esgotados. A Heloísa tem cãibra nos dois braços, a Bia está com bolhas nas mãos e o Chico não fala com ninguém. O primeiro dia da jornada foi uma volta em círculo.

        O chefe Casara atende o rádio: "A decisão é de vocês. Querem tentar de novo, ou paramos por aqui?"`,
        licao: "Voltar quando o plano deu errado não é fracasso: é exatamente o que um bom líder faz. Mas sair de novo, esgotado e mais tarde, no horário dos temporais, é repetir o erro com menos margem. Cansaço tira força, atenção e capacidade de reagir.",
        escolhas: [
          { t: "Remarcar: descansar hoje, avaliar com os chefes o que deu errado e sair amanhã cedo pela costa.", pts: 10, flag: "remarcou", vai: "fim_volta",
            fb: "O chefe Casara concorda na hora. \"Melhor decisão do dia.\"" },
          { t: "Encerrar a jornada: o grupo está abalado.", pts: 7, vai: "fim_volta",
            fb: "Ninguém discute. Todo mundo só quer um banho." },
          { t: "Comer, descansar uma hora e sair de novo, agora pela costa.", pts: 2, ef: { tempo: -15 }, vai: "c_temporal",
            fb: "Vocês saem às 13h, com o sol a pino. Duas horas depois, quase sem força, ainda estão longe da ilha." },
        ] },

      b_emborcou: { nome: "O caiaque virado",
        texto: s => `O caiaque azul virou. A Heloísa está agarrada ao casco, com o colete. ${s.flags.semColete ? "O Chico está sem colete: o dele soltou do deck e está boiando a uns dez metros. Ele nada atrás do colete, contra as ondas, e já está engolindo água." : "O Chico está do outro lado do casco, segurando o remo, gritando que está bem."}

        Vocês voltam. As ondas balançam tudo, e o caiaque virado gira toda vez que alguém tenta se apoiar nele.`,
        licao: "Depois de virar, a pessoa fica junto do barco: ele flutua e é bem mais fácil de ver que uma cabeça na água. Primeiro as pessoas, depois o equipamento. No resgate em T, o caiaque virado é apoiado atravessado sobre o do socorrista para esvaziar, é desvirado, e a pessoa reembarca com o socorrista segurando o barco. Ninguém deve nadar longas distâncias numa baía com vento.",
        escolhas: [
          { t: "Fazer o resgate em T: a Laura e o Arthur, no caiaque verde, garantem o Chico, e você esvazia o caiaque azul sobre o seu, desvira e segura firme enquanto os dois reembarcam, um de cada vez.", pts: 10, flag: "emborcou", ef: { tempo: -10 }, vai: "b_temporal_agua",
            fb: s => s.flags.semColete ? "O Arthur rema forte enquanto a Laura estica o braço, pega o colete e leva até o Chico, que se agarra a ele tossindo. Dez minutos depois, os dois estão de volta no caiaque, encharcados e assustados." : "Dez minutos depois, os dois estão de volta no caiaque, encharcados e assustados." },
          { t: "Mandar os dois nadarem empurrando o caiaque até a terra, enquanto vocês vão ao lado.", pts: 1, flag: ["emborcou", "nadaram"], ef: { saude: -25, moral: -10 }, vai: "b_temporal_agua",
            fb: "A terra parece perto, mas não chega nunca. Depois de meia hora, nem o Chico consegue mais bater as pernas." },
          { t: "Todos se seguram nos caiaques, parados, enquanto você chama socorro pelo rádio.", pts: 5, flag: ["emborcou", "esperouAgua"], ef: { tempo: -20 }, vai: "b_temporal_agua",
            fb: s => radio(s) ? "O rádio liga, pisca e apaga. Sem bateria. Vocês ficam 20 minutos boiando e gelando, até a Laura decidir fazer o resgate em T assim mesmo." : "O chefe Casara responde, mas a voadeira está a 40 minutos. Vocês ficam boiando e gelando até a Laura decidir fazer o resgate em T assim mesmo." },
        ] },

      b_temporal_agua: { nome: "Trovão na água",
        texto: s => `${s.flags.nadaram ? "Depois de meia hora nadando, o Chico e a Heloísa estão roxos de frio e mal conseguem subir no caiaque." : "Todos de volta aos barcos, encharcados."} Mas o céu a sudoeste ficou cinza-chumbo, e um trovão rola ao longe.

        Vocês ainda estão a 1,5 km da Ilha das Peças. A margem mais próxima é um paredão de mangue a 400 metros, sem praia nenhuma.`,
        licao: "Ouviu trovão, saia da água pela margem mais próxima, mesmo que seja ruim de desembarcar. Um mangue sem praia é desconfortável. Um raio na água é fatal.",
        escolhas: [
          { t: "Ir para o mangue agora, mesmo sem praia, e esperar o temporal passar lá.", pts: 10, flag: "viaBaia", vai: "m_espera",
            fb: "Vocês se enfiam entre as raízes no momento em que o temporal desaba." },
          { t: "Remar forte para a Ilha das Peças: são uns 15 minutos.", pts: 2, flag: "raioAgua", ef: { moral: -10 }, vai: "c_raio",
            fb: "Cinco minutos de remada e o céu desaba sobre vocês." },
        ] },

      b_ilha: { nome: "A vila caiçara",
        texto: s => `10h. A ilha tem uma vila caiçara pequena: umas vinte casas de madeira, um campo de futebol de areia, uma escola e canoas na praia. Uma senhora, a Dona Cida, vem ver quem chegou. Ela olha o céu e diz: "De tarde vai vir água. Vocês não saem daqui hoje, não."

        Vocês estão fora da rota. Os chefes acham que vocês estão chegando à Ilha das Peças. ${radio(s) ? "Você tenta o rádio: a bateria acabou. Os celulares estão sem sinal. A Dona Cida diz que só pega sinal no alto do morro, por uma trilha de 40 minutos." : "O rádio funciona, mas o próximo contato combinado é só ao meio-dia."}`,
        licao: "Mudou o plano, avise na hora, pelo meio que tiver. Os chefes só sabem procurar onde vocês disseram que estariam. E numa comunidade vocês são visitantes: peçam licença para acampar, respeitem as regras do lugar e ofereçam ajuda.",
        escolhas: [
          { t: s => radio(s) ? "Pedir licença à Dona Cida para ficar e mandar a Laura e o Arthur subirem o morro agora mesmo para avisar os chefes da nova posição." : "Chamar os chefes pelo rádio agora, avisar a nova posição e pedir licença à Dona Cida para ficar.", pts: 10, vai: "b_vila",
            fb: "\"Fizeram muito bem\", diz o chefe Casara. \"Ficam aí hoje. Amanhã a gente vê o resto.\"" },
          { t: "Montar as barracas na praia logo, antes da chuva, e avisar os chefes no contato do meio-dia.", pts: 4, flag: s => radio(s) ? ["semPermissao", "sumidos"] : "semPermissao", vai: "b_vila",
            fb: s => radio(s) ? "As barracas sobem rápido. Ao meio-dia, o rádio continua morto, e ninguém sobe o morro." : "As barracas sobem rápido. Ao meio-dia, você avisa os chefes." },
          { t: "Esperar o temporal passar e seguir para a Ilha das Peças no fim da tarde, avisando os chefes de lá.", pts: 3, flag: "sumidos", vai: "m_noite",
            fb: "Vocês saem às 16h30, depois do temporal. Mas a maré está vazando contra vocês, e a viagem rende pouco." },
        ] },

      b_vila: { nome: "O menino do caranguejo",
        texto: s => `${s.flags.viaLuz ? "As luzes eram de uma vila caiçara, não do acampamento. São 20h e vocês chegam exaustos e enlameados. A Dona Cida, a primeira a ver vocês, oferece o pátio coberto da escola." : `${s.flags.semPermissao ? "Um senhor vem falar com vocês, sério: aquela praia é onde a comunidade conserta as redes, e ninguém pediu licença. A Dona Cida resolve a situação e oferece o pátio da escola." : "A Dona Cida arruma o pátio coberto da escola para vocês."} O temporal da tarde passa. No fim do dia, as crianças da vila jogam futebol de areia com o Chico e o Henrique.`}

        ${s.flags.viaLuz ? "Pouco depois" : "19h"}, uma mulher chega correndo: o Joaquim, de 9 anos, foi pegar caranguejo no mangue com um primo à tarde e não voltou. O primo voltou sozinho e diz que eles se perderam um do outro "lá pro lado do canal fundo". A maré está enchendo e de noite sobe quase dois metros. Os pescadores estão se juntando na praia com lanternas e canoas.`,
        licao: "Numa emergência em lugar desconhecido, quem conhece o terreno coordena. Ofereça o que você tem (gente, luz, apito, primeiros socorros) e trabalhe sob a coordenação de quem conhece a área. Busca sem coordenação gera mais perdidos. Um ponto fixo com luz e apito na praia ajuda quem está perdido a achar o caminho de volta.",
        escolhas: [
          { t: "Oferecer a patrulha aos pescadores que estão coordenando: vocês fazem um ponto de luz e apito na praia, e uma dupla vai numa canoa com um pescador.", pts: 10, vai: "b_joaquim",
            fb: "O pescador mais velho aceita na hora. Você e a Laura entram na canoa dele. Na praia, quatro lanternas e um apito marcam o caminho de volta." },
          { t: "Dividir a patrulha nos caiaques e entrar no mangue procurando pelo lado do canal fundo.", pts: 2, flag: "dividiuBusca", vai: "b_joaquim",
            fb: "Quatro luzes entram no mangue, cada uma para um lado." },
          { t: "Ficar na escola: vocês não conhecem o lugar e só iam atrapalhar.", pts: 4, flag: "naoAjudou", ef: { moral: -10 }, vai: "b_joaquim",
            fb: "Vocês ficam no pátio, ouvindo os gritos de \"Joaquiiim!\" ecoando pelo mangue." },
        ] },

      b_joaquim: { nome: "Atolado",
        texto: s => `${s.flags.dividiuBusca ? "No escuro do mangue, os caiaques se separam. Depois de meia hora, o caiaque azul não responde mais ao apito. " : ""}${s.flags.naoAjudou ? "Da escola, vocês ouvem gritos na praia: acharam o Joaquim, mas não conseguem tirar ele. Os pescadores pedem alguém leve. Você e a Laura correm até lá." : "Às 21h, uma luz na beira do mangue: o Joaquim! Você e a Laura estão mais perto."}

        Ele está atolado no lodo até as coxas, a uns oito metros da margem firme, chorando. A maré está subindo: a água já passa da cintura dele. Cada vez que tenta puxar uma perna, afunda mais.`,
        licao: "Atolado no lodo: não puxe a pessoa com força (a sucção não solta e machuca joelhos e ombros) e não entre na lama. Distribua o peso usando o caiaque, uma tábua ou o remo como ponte e deite em cima. Peça para a pessoa se inclinar para trás e mexer as pernas devagar, em círculos, para entrar água e soltar a sucção. Cave em volta das pernas com as mãos.",
        escolhas: [
          { t: "Empurrar o caiaque pelo lodo até ele como uma ponte, deitar em cima, pedir para ele se inclinar para trás e mexer as pernas devagar enquanto você cava em volta.", pts: 10, vai: "b_dia3",
            fb: "A Laura segura os seus tornozelos para você não escorregar do caiaque. Cinco minutos que parecem uma hora. Primeiro sai uma perna, depois a outra. O Joaquim se agarra no seu pescoço e não solta mais." },
          { t: "Você e a Laura puxam o Joaquim pelos braços, com toda a força, juntos.", pts: 2, flag: "puxou", vai: "b_dia3",
            fb: "Ele grita. Na terceira puxada, uma perna sai, mas o ombro dele estala. Só com a ajuda de um pescador e uma tábua a outra perna sai." },
          { t: "Ir pelo lodo até ele para ajudar a cavar.", pts: 1, flag: "atolou", ef: { saude: -20 }, vai: "b_dia3",
            fb: "Dois passos e você afunda até os joelhos. Agora são dois atolados, e a água continua subindo. Os pescadores trazem tábuas e tiram vocês dois quinze minutos depois, com a água já no peito do Joaquim." },
        ] },

      b_dia3: { nome: "A conversa na praia",
        texto: s => `${s.flags.dividiuBusca ? "O caiaque azul só aparece às 23h, guiado pelo apito dos pescadores: o Chico e a Heloísa entraram num canal sem saída e ficaram sem lanterna. " : ""}${s.flags.sumidos ? "Meia-noite. Uma voadeira com holofote encosta na vila: os chefes Casara e Andrei, junto com a Polícia Ambiental. Vocês não apareceram na Ilha das Peças, não responderam ao rádio, e há horas os chefes procuram por vocês em todas as ilhas. O chefe Casara está pálido." : "De manhã, os chefes chegam de barco."}

        Antes de seguir para o último dia, os chefes reúnem a patrulha na praia. O chefe Andrei olha para você: "Monitor, me explica como foi o dia de ontem."`,
        licao: "Uma boa avaliação começa assumindo as próprias decisões: o que eu decidi, por quê, o que aconteceu e o que faria diferente. Culpar o vento, a sorte ou um colega impede a patrulha de aprender. É assim que o Sistema de Patrulhas transforma erro em experiência.",
        escolhas: [
          { t: "Contar tudo na ordem, assumir a escolha da rota como sua e dizer o que faria diferente.", pts: 10, vai: "b_ultimo",
            fb: "O chefe Andrei escuta até o fim. \"É isso que eu queria ouvir. Agora vamos terminar essa jornada.\"" },
          { t: s => s.flags.viaLuz ? "Explicar que o mangue e a maré enganaram vocês, e que vocês fizeram o possível." : "Explicar que o vento mudou de repente, sem aviso, e que vocês fizeram o possível.", pts: 3, vai: "b_ultimo",
            fb: s => s.flags.viaLuz ? "\"A tábua de marés estava no seu saco estanque\", diz o chefe Andrei. Silêncio." : "\"O vento estava na previsão\", diz o chefe Andrei, mostrando o celular. \"Rajadas à tarde.\" Silêncio." },
          { t: s => `Dizer que a ideia da rota foi do ${s.flags.viaLuz ? "Henrique" : "Chico"}.`, pts: 0, flag: "culpou", ef: { moral: -20 }, vai: "b_ultimo",
            fb: s => `O ${s.flags.viaLuz ? "Henrique" : "Chico"} olha para você sem acreditar. Ele passa o resto da jornada sem falar com você.` },
        ] },

      b_ultimo: { nome: "Último dia", rota: s => { s.flags.naVila = true; return "p_terral"; } },

      b_fim: { nome: "Fim", rota: s => "fim_vila_" + nivel(s) },

      /* ================= ROTA 3: O MANGUEZAL ================= */
      m_canais: { nome: "A bifurcação",
        texto: `8h. Os canais do manguezal são um labirinto de água escura entre raízes. É fresco e silencioso, só com o estalo dos caranguejos e o zumbido dos mosquitos. O Henrique vai na frente, com o GPS do celular.

        9h20. Uma bifurcação. O GPS mostra que o canal da esquerda é o caminho mais curto até a baía, uns 3 km a menos. Mas na saída, um pescador que limpava rede na rampa tinha dito: "Se forem pelo mangue, peguem sempre o canal da direita. O da esquerda seca na maré baixa."

        A maré está vazando: você já vê a marca molhada nas raízes, meio metro acima da água. A Laura mostra a tábua: "Maré baixa ao meio-dia. Se esse canal secar, a gente fica preso até o fim da tarde."`,
        licao: "O conhecimento de quem vive no lugar vale mais do que o mapa do celular. No manguezal, os canais mudam com a maré: um canal navegável às 8h pode virar lama às 11h. Planeje para estar fora dos canais rasos na maré baixa e confira a tábua de marés antes de entrar.",
        escolhas: [
          { t: "Canal da direita, como o pescador disse.", pts: 10, vai: "m_direita",
            fb: "O canal da direita serpenteia e parece não acabar nunca, mas sempre tem água embaixo do casco." },
          { t: "Canal da esquerda: são 3 km a menos e ainda tem bastante água.", pts: 3, vai: "m_seco",
            fb: "Vocês entram no canal da esquerda. Ele é mais estreito, e as raízes vão fechando por cima." },
          { t: "Voltar para a baía e seguir pela costa: mangue com maré vazando é armadilha.", pts: 6, ef: { tempo: -20 }, vai: "c_calor",
            fb: "Vocês voltam uma hora de canal e saem para a baía, já com o sol forte." },
        ] },

      m_direita: { nome: "O baixio",
        texto: `11h50. Vocês saem do mangue para a baía... e param. A maré baixou tanto que, entre a boca do canal e a água funda, apareceu um baixio: uns 500 metros de lama brilhante, com poças e caranguejos. A Ilha das Peças está ali, do outro lado. A maré só vai subir o suficiente lá pelas 15h.

        Ao sul, o céu começa a escurecer.`,
        licao: "Lama de baixio pode engolir uma pessoa até a cintura. Arrastar caiaques por centenas de metros de lodo esgota o grupo e pode prender alguém. Quando a natureza diz 'espere', espere num lugar seguro, aproveitando para comer, hidratar e descansar. A maré sempre volta.",
        escolhas: [
          { t: "Esperar a maré na boca do canal, em terra firme, abrigados no mangue baixo, aproveitando para comer e hidratar.", pts: 10, flag: "viaDireita", ef: { tempo: -25 }, vai: "m_espera",
            fb: "Vocês puxam os caiaques para um barranco firme e esticam a lona entre as raízes." },
          { t: "Arrastar os caiaques pela lama até a água: são só 500 metros.", pts: 2, flag: "viaDireita", ef: { saude: -15, tempo: -10 }, vai: "m_atolado",
            fb: "Vocês descem dos caiaques. A lama engole o pé até o tornozelo no primeiro passo." },
          { t: "Voltar pelo canal e procurar outra saída antes que o temporal chegue.", pts: 3, ef: { tempo: -35 }, vai: "m_seco",
            fb: "Vocês voltam e entram num canal lateral que parece ir para o lado certo." },
        ] },

      m_seco: { nome: "Presos na maré",
        texto: s => `${s.tempo < 50 ? "13h" : "11h"}. O canal vai ficando raso. As raízes aparecem, depois a lama dos dois lados, depois o fundo. O caiaque da frente encalha. Atrás de vocês, o caminho de volta também virou um filete de água. Vocês estão presos no meio do manguezal, numa poça que diminui a cada minuto. Pela tábua de marés, o canal só volta a encher lá pelas 17h.

        Faz 34 °C. Os mosquitos atacam.`,
        licao: "Encalhou no mangue com maré vazando: aceite a espera. Fique com os barcos (eles são o abrigo e a forma de sair), avise a posição e o novo horário, proteja-se do sol e economize água e energia. Tentar sair a pé pela lama ou pelo mato fechado do mangue é como as pessoas se machucam e se perdem.",
        escolhas: [
          { t: "Aceitar a espera: puxar os caiaques para o ponto mais firme, avisar os chefes da posição e do novo horário, montar sombra com a lona e economizar água.", pts: 10, vai: "m_espera",
            fb: s => radio(s) ? "O rádio dá um último suspiro: você consegue passar a posição antes de ele apagar de vez." : "O chefe Casara anota a posição. \"Fiquem aí. Contato a cada hora.\"" },
          { t: "Arrastar os caiaques de volta pela lama até o canal principal.", pts: 2, vai: "m_atolado",
            fb: "Vocês descem dos caiaques. A lama engole o pé até o tornozelo no primeiro passo." },
          { t: "O Chico e o Henrique sobem a margem e procuram um caminho por terra até a praia, para pedir ajuda.", pts: 1, flag: "separou", vai: "m_separados",
            fb: "Os dois somem entre as raízes, pulando de galho em galho." },
        ] },

      m_atolado: { nome: "A lama",
        texto: `A lama é muito pior do que parecia. O Chico, apressado, vai na frente puxando o caiaque. No terceiro passo, afunda até a metade da coxa. Tenta puxar uma perna e afunda a outra. Grita e começa a se debater, cada vez mais presa.`,
        licao: "Atolado: não se debata e não puxe com força. Incline o corpo para trás para espalhar o peso e mexa as pernas devagar, em círculos, para entrar água e soltar a sucção. Quem ajuda fica em cima de algo que distribui o peso (caiaque, remo, tábua) e nunca entra na lama.",
        escolhas: [
          { t: "Pedir calma, que ele se incline para trás e mexa as pernas devagar, e chegar até ele deitado em cima do caiaque, oferecendo o remo.", pts: 10, ef: { tempo: -15 }, vai: "m_espera",
            fb: "Dez minutos de paciência e ele sai, deitado sobre o remo. Todos desistem de arrastar os caiaques: vão esperar a maré." },
          { t: "A Akemi e o Arthur puxam o Chico pelos braços com toda a força.", pts: 2, flag: "puxou", ef: { saude: -15 }, vai: "m_espera",
            fb: "Ele sai, mas o joelho torce, e ele não consegue mais apoiar a perna direito. O tênis ficou para sempre na lama." },
          { t: "Ir até ele pela lama, rápido, antes que afunde mais.", pts: 1, flag: "atolou", ef: { saude: -20, tempo: -20 }, vai: "m_espera",
            fb: "Agora são dois atolados. Uma hora de luta, gritos e lama até o peito até os dois saírem, sem força e com cortes de concha nas pernas." },
        ] },

      m_separados: { nome: "Três apitos",
        texto: `Em cinco minutos, você não vê mais o Chico e o Henrique. Em vinte, não ouve mais. Depois de quarenta minutos, você apita três vezes. Nada.`,
        licao: "Quando alguém se perde, o grupo que ficou não sai procurando: vira o ponto fixo. Três sinais (apitos ou luzes) são o pedido internacional de socorro. Apitar em intervalos regulares ajuda quem está perdido a voltar pelo som. Mais gente procurando sem plano é mais gente perdida.",
        escolhas: [
          { t: "Ficar no lugar com o resto do grupo, apitar três vezes a cada cinco minutos e avisar os chefes.", pts: 10, vai: "m_espera",
            fb: "Uma hora depois, arranhados, enlameados e picados de mosquito, os dois aparecem seguindo o apito. Não acharam caminho nenhum." },
          { t: "Você e a Akemi vão atrás deles, seguindo as raízes quebradas.", pts: 2, flag: "maisPerdidos", ef: { tempo: -20, moral: -15 }, vai: "m_espera",
            fb: "Em quinze minutos, vocês também não sabem mais voltar. Só às 15h, guiados pelo apito da Bia, os quatro se reencontram no caiaque, destruídos." },
        ] },

      m_espera: { nome: "A água acabando",
        texto: s => `${s.flags.viaBaia ? "O temporal desaba enquanto vocês estão encolhidos entre as raízes. Quando passa, a maré já baixou, e um baixio de lama separa vocês da água funda. Vão ter que esperar a maré voltar." : "Às 14h, o temporal passa por cima de vocês, com chuva grossa batendo na lona."}

        ${s.flags.poucaAgua ? "O problema agora é a água: a de vocês acabou. A Bia está com a boca seca e o Chico está com dor de cabeça." : "A água está acabando: sobrou pouco mais de meio litro por pessoa para o resto do dia."} A chuva escorre pela lona em fios grossos. O Chico tem uma ideia: "A gente tem fogareiro. É só ferver a água do canal."`,
        licao: "Água salgada ou salobra não serve para beber, nem fervida: ferver mata micróbios, mas não tira o sal. Beber água salgada desidrata ainda mais e dá vômito. Água de chuva coletada numa lona limpa é uma das fontes mais seguras na natureza. Divida a água igualmente, beba em goles e economize suor ficando na sombra.",
        escolhas: [
          { t: "Esticar a lona para coletar a água da chuva nos cantis e dividir o resto igualmente, em goles.", pts: 10,
            vai: s => s.flags.viaDireita ? "c_noite" : "m_noite",
            fb: "Em vinte minutos de chuva, vocês enchem quatro garrafas. A água tem gosto de lona, mas é a melhor água da vida de todo mundo." },
          { t: "Ferver a água do canal, como o Chico sugeriu.", pts: 1, flag: "salobra", ef: { saude: -20 },
            vai: s => s.flags.viaDireita ? "c_noite" : "m_noite",
            fb: "A água fervida tem gosto de mar. A Bia e o Chico bebem com sede e, meia hora depois, estão vomitando. Ficaram com mais sede ainda." },
          { t: "Dividir o que sobrou e deixar cada um decidir quanto beber.", pts: 4, flag: "sede", ef: { saude: -10 },
            vai: s => s.flags.viaDireita ? "c_noite" : "m_noite",
            fb: "O Chico bebe tudo em dez minutos. A Bia guarda a dela. No fim da tarde, metade do grupo está com dor de cabeça." },
        ] },

      m_noite: { nome: "Luzes no escuro",
        texto: s => `${s.flags.sumidos ? "Às 18h30, o sol se põe atrás da serra" : "A maré enche e, finalmente, os caiaques flutuam. Vocês remam para fora dos canais, mas o sol se põe atrás da serra"} quando a Ilha das Peças ainda está longe. Agora é noite sem lua. A baía é uma superfície preta, e as margens são todas iguais.

        ${radio(s) ? "O rádio está mudo. " : ""}Vocês têm duas lanternas de cabeça e uma lanterna forte. Lá longe, à esquerda, aparecem umas luzes amarelas, como de casas. A Laura tinha anotado o rumo da bússola até a ilha quando ainda dava para ver: 140 graus.`,
        licao: "À noite na água, luzes enganam: distância e direção ficam impossíveis de avaliar, e qualquer casa parece o seu destino. Navegue pelo rumo de bússola anotado de dia, com os barcos juntos e uma luz branca visível de todos os lados. Se não houver como navegar com segurança, parar num lugar abrigado até o amanhecer também é uma decisão válida.",
        escolhas: [
          { t: "Remar no rumo de 140 graus pela bússola, caiaques juntos, lanterna acesa e alguém controlando o tempo.", pts: 10, flag: "chegouNoite", vai: "c_noite",
            fb: "Duas horas de remada no escuro, contando os minutos e conferindo a bússola a cada cinco." },
          { t: "Ir na direção das luzes: só pode ser o acampamento ou uma vila com gente.", pts: 3, se: s => !s.flags.sumidos, flag: "viaLuz", vai: "b_vila",
            fb: "Uma hora e meia depois, as luzes viram janelas de casas de madeira, numa ilha que não é a sua." },
          { t: "Amarrar os caiaques no mangue e passar a noite neles até clarear.", pts: 6, vai: "m_bivaque",
            fb: "Vocês entram num canal estreito e encostam no mangue." },
        ] },

      m_bivaque: { nome: "Noite nas raízes",
        texto: `A maré ainda está enchendo e vai subir mais um metro até a meia-noite. Os mosquitos são uma nuvem. As barracas estão nos sacos estanques, mas não há chão para montar.

        Você precisa decidir como passar a noite presos às raízes.`,
        licao: "Ao amarrar um barco em área de maré, deixe folga para a água subir e descer (aqui, mais de um metro). Amarração curta faz o barco ser puxado para baixo na enchente ou ficar pendurado na vazante. Faça rodízio de vigia: alguém acordado controla as amarras, a água e o grupo.",
        escolhas: [
          { t: "Amarrar com bastante folga, deixar os caiaques juntos e fazer turnos de vigia de uma hora, em dupla.", pts: 10, vai: "m_dia2",
            fb: "Ninguém dorme direito, mas às 3h, quando a maré vira, os caiaques descem junto com a água, sem drama." },
          { t: "Amarrar curto e firme nas raízes, para os caiaques não se mexerem, e todo mundo tentar dormir.", pts: 1, flag: "virou", ef: { saude: -20, moral: -15 }, vai: "m_dia2",
            fb: "Às 23h, um barulho de água: o caiaque amarelo está com a proa presa embaixo, alagando. A Akemi e o Henrique caem na água no escuro. As mochilas deles afundam no canal." },
          { t: "Subir nas raízes mais altas e passar a noite fora dos caiaques.", pts: 3, ef: { saude: -10, moral: -10 }, vai: "m_dia2",
            fb: "Ninguém dorme. Equilibrados nas raízes, picados por mosquitos, vocês contam as horas até o céu clarear." },
        ] },

      m_dia2: { nome: "Encontrados",
        texto: s => `5h30. O céu clareia. ${s.flags.virou ? "Sem as mochilas da Akemi e do Henrique, metade da comida e dois sacos de dormir estão no fundo do canal. " : ""}Vocês estão exaustos, inchados de picadas e ${radio(s) ? "sem rádio" : "com o rádio quase sem bateria"}. Ao longe, o ronco de uma voadeira indo e voltando: os chefes estão procurando vocês.

        Vocês estão num canal estreito, escondidos pelas árvores.`,
        licao: "Para ser encontrado: vá para um lugar aberto (borda do mangue, praia, água aberta), use cores vivas (colete, lona laranja), movimento e reflexo (espelho, tela do celular, papel-alumínio) e sons em séries de três. Um grupo escondido num canal pode ficar a 100 metros de quem procura e não ser visto.",
        escolhas: [
          { t: "Sair do canal para a borda do mangue, na água aberta, abrir a lona laranja, balançar os coletes e apitar em séries de três.", pts: 10, vai: "m_fim",
            fb: "A Laura usa o espelho da bússola para jogar o reflexo do sol na direção da voadeira. Dez minutos depois, ela faz uma curva e vem direto para vocês. O chefe Casara está de pé na proa." },
          { t: "Remar até a Ilha das Peças por conta própria: com luz, dá para ver o caminho.", pts: 5, flag: "naoSinalizou", ef: { tempo: -10 }, vai: "m_fim",
            fb: "Vocês chegam na ilha às 8h. A voadeira dos chefes passou três vezes a menos de 200 metros de vocês sem ver ninguém. Eles já tinham chamado os Bombeiros." },
          { t: "Ficar no canal esperando: os chefes vão acabar achando vocês.", pts: 1, flag: "naoSinalizou", ef: { tempo: -20 }, vai: "m_fim",
            fb: "A voadeira passa e volta várias vezes. Só às 11h um helicóptero dos Bombeiros vê o laranja de um colete entre as árvores." },
        ] },

      m_fim: { nome: "Fim", rota: s => "fim_mangue_" + nivel(s) },

      /* ================= FINAIS ================= */
      fim_insolacao_bom: { fim: true, tipo: "medio", titulo: "A jornada que acabou na primeira manhã",
        texto: `A Bia passa a noite em observação no hospital de Paranaguá. O médico diz que o resfriamento na água fez toda a diferença: a temperatura dela tinha passado dos 40 °C.

        A jornada acaba no primeiro dia. Na avaliação, a patrulha chega sozinha à conclusão: o problema começou às 5h40, na rampa, com uma garrafa de 1,5 litro para um dia inteiro de sol. Na água, vocês fizeram tudo certo. Na rampa, não.` },
      fim_insolacao_ruim: { fim: true, tipo: "ruim", titulo: "Insolação",
        texto: `Quando o resgate chega, a Bia está desacordada, com mais de 41 °C de temperatura. Ela passa três dias na UTI em Curitiba. Os médicos dizem que mais meia hora poderia ter deixado sequelas para sempre.

        Água não trata insolação com confusão mental: resfriar trata. E a primeira decisão errada não foi na água. Foi na rampa, às 5h40, quando faltou meia hora para um checklist.` },
      fim_raio: { fim: true, tipo: "ruim", titulo: "O raio",
        texto: s => `O raio cai na água ao lado do caiaque azul. O Chico e a Heloísa são jogados para fora. A Heloísa boia pelo colete, atordoada. O Chico não. ${s.flags.semColete ? "Sem colete, ele afunda. A Akemi mergulha e o puxa pelo cabelo." : "O colete o mantém com o rosto para cima, mas ele não respira."}

        Vocês arrastam o Chico até o mangue e fazem RCP sem parar por 25 minutos, revezando, até a voadeira dos chefes chegar com o desfibrilador do posto. O coração volta no segundo choque. Ele passa dez dias na UTI e meses fazendo fisioterapia.

        Ouviu trovão, saia da água. Não existe "só mais 25 minutos" com raio.` },
      fim_volta: { fim: true, tipo: "medio", titulo: "Voltar também é chegar",
        texto: s => s.flags.remarcou ? `No dia seguinte, às 5h, a patrulha sai de novo: pela costa, com 4 litros de água por pessoa, o rádio carregado e o colete de todo mundo afivelado. Três dias depois, vocês chegam ao Superagui sem nenhum susto.

        Na avaliação final, o chefe Casara diz que o melhor momento da jornada foi a meia-volta no meio da baía. "Qualquer um segue em frente. Monitor de verdade sabe a hora de voltar."` : `A jornada termina na rampa de onde ela começou. Ninguém se machucou, mas a patrulha volta para casa frustrada.

        Na avaliação, vocês listam: a travessia longe da margem com previsão de vento, a volta contra o vento que esgotou todo mundo. Voltar foi certo. Mas a decisão que fez a jornada acabar tinha sido tomada duas horas antes, ao escolher a rota.` },
      fim_encerrou: { fim: true, tipo: "medio", titulo: "Saber parar",
        texto: s => `${s.flags.encerrouVila ? "A jornada termina no Superagui, um dia antes do previsto." : "A jornada termina na Ilha das Peças, no primeiro dia."} ${s.flags.arvore ? "No hospital, o eletrocardiograma da Akemi mostra uma alteração que some em dois dias. O médico diz que foi bom terem vindo. " : ""}${s.flags.arraiaMal || s.flags.torniquete ? "O Chico tinha um pedaço do ferrão da arraia dentro do calcanhar, retirado num procedimento rápido. " : ""}

        Ninguém comemora uma jornada interrompida. Mas na avaliação, o chefe Casara lembra que o objetivo de uma jornada nunca é chegar: é voltar, todos, e aprender. Vocês voltaram todos.` },
      fim_febre: { fim: true, tipo: "ruim", titulo: "O pé do Chico",
        texto: `Na chegada ao Superagui, o Chico tenta descer do caiaque e desmaia na areia, com 39,8 °C de febre. O pé está roxo até o meio da canela. É uma infecção grave, com um pedaço do ferrão da arraia lá dentro.

        Ele vai de voadeira para Paranaguá e passa por uma cirurgia para limpar o ferimento. Fica uma semana internado tomando antibiótico na veia. A jornada termina ali.

        Na reunião com os pais, a pergunta que ninguém consegue responder é: "Por que ninguém contou na primeira noite?"` },
      fim_barra: { fim: true, tipo: "ruim", titulo: "A barra",
        texto: s => `A onda quebra em cima do seu caiaque e vira tudo. Você é arrastado pela espuma, batendo no fundo de areia. Quando consegue respirar, vê o caiaque vermelho rolando na onda seguinte. A Bia não está por perto.

        Um pescador a encontra trinta segundos depois, boiando de bruços, presa pelo colete à alça do caiaque. Ela engoliu muita água. ${s.flags.semColete ? "O Chico, que estava sem colete, também precisou ser puxado da água. " : ""}A Bia volta a respirar no barco, depois de você e o pescador fazerem RCP. Ela passa dois dias internada com água nos pulmões.

        Vocês tinham um plano seguro para o último dia. Trocaram por um convite bonito. Mar aberto não perdoa empolgação.` },

      fim_costa_bom: { fim: true, tipo: "bom", titulo: "Superagui, oito de oito",
        texto: s => `Terceiro dia, 15h. Os quatro caiaques encostam na areia da Barra do Superagui com a patrulha inteira${s.flags.desfalque ? ", menos o Chico, que espera vocês na praia com o pé enfaixado, gritando mais alto que todo mundo" : ""}. Os chefes aplaudem da praia.

        Uma semana depois, chega uma mensagem da filha do Seu Dirceu: ele está se recuperando, sem sequelas graves. O médico disse que a hora que a Laura anotou na mão foi o que permitiu o tratamento.

        A carta náutica da Laura, cheia de anotações de maré e horários, vira material de treinamento da tropa. No relatório da jornada, o chefe Casara escreve uma frase só: "Liderança é tomar a decisão certa quando a errada parece mais fácil."` },
      fim_costa_medio: { fim: true, tipo: "medio", titulo: "Chegaram, mas não do jeito que deveriam",
        texto: s => `Vocês chegam ao fim da jornada. ${s.flags.escondeu ? "Mas na avaliação, os chefes descobrem o que foi escondido no relatório da primeira noite, e a confiança leva tempo para voltar. " : ""}${s.flags.colisao ? "A Akemi leva oito pontos no braço. " : ""}${s.flags.deriva || s.flags.nadou ? "O susto na correnteza do canal vira assunto da tropa por meses. " : ""}${s.flags.acucar || s.flags.deixou ? "O Seu Dirceu sobrevive, mas fica com o braço direito fraco. O médico diz que cada minuto perdido contou. " : "O Seu Dirceu se recupera bem, em parte graças a vocês. "}

        ${s.flags.terral ? "No último dia, a travessia da enseada com vento terral quase levou a patrulha para fora da baía. " : ""}${s.flags.reboque ? "E a chegada foi a reboque, atrás da voadeira dos chefes. " : ""}

        Foi uma jornada concluída. Mas na lista de "o que faríamos diferente", sobram itens.` },
      fim_costa_ruim: { fim: true, tipo: "ruim", titulo: "Uma jornada de erros em cadeia",
        texto: s => `A jornada termina, mas ninguém quer lembrar dela. ${s.flags.arvore || s.flags.juntos ? "O raio da primeira tarde ainda dá pesadelo na metade da patrulha. " : ""}${s.flags.teimou ? "Os chefes deixaram os machucados continuarem porque você insistiu, e isso vai ser discutido em reunião de pais. " : ""}${s.flags.acucar || s.flags.deixou ? "O Seu Dirceu ficou com sequelas do AVC que talvez pudessem ter sido menores. " : ""}${s.flags.semColete ? "E o colete do Chico ficou no deck a jornada inteira. " : ""}${s.flags.contraVento ? "No último dia, o vento terral levou a patrulha para longe da terra e esgotou o que sobrava de força. " : ""}

        Cada decisão parecia razoável na hora. Juntas, elas transformaram uma jornada possível numa sequência de sustos. Jogue de novo: essa história tem outros caminhos.` },

      fim_vila_bom: { fim: true, tipo: "bom", titulo: "A patrulha que a ilha não esquece",
        texto: s => `No último dia, os pescadores da vila escoltam vocês de canoa até a saída da baía. O Joaquim vai na proa da canoa do avô, acenando com o chapéu. A Dona Cida manda um pote de doce de banana "para os chefes".

        A patrulha chega ao Superagui no fim da tarde${s.flags.viaLuz ? ", depois de um caminho que ninguém tinha planejado" : ""}. Saíram da rota no primeiro dia, mas cada decisão a partir dali foi a certa.

        Meses depois, a escola da vila manda uma carta para a Tropa Sênior Anhangava, com um desenho do Joaquim: quatro caiaques coloridos, oito escoteiros e um menino no meio deles.` },
      fim_vila_medio: { fim: true, tipo: "medio", titulo: "O Joaquim está bem. Vocês, mais ou menos.",
        texto: s => `O Joaquim passa a noite em casa, ${s.flags.puxou ? "com o braço numa tipoia por causa do ombro deslocado" : s.flags.atolou ? "assustado, mas inteiro, depois de ver mais gente atolada do que esperava" : "assustado, mas inteiro"}. ${s.flags.sumidos ? "Os chefes passaram horas procurando vocês no escuro, e a Polícia Ambiental foi acionada. Esse vai ser o assunto da próxima reunião de pais. " : ""}${s.flags.culpou ? "E a patrulha vai levar um tempo para voltar a confiar no monitor. " : ""}${s.flags.terral || s.flags.reboque ? "E no último dia, o vento terral mostrou que ainda faltava aprender a ler a água. " : ""}

        A jornada é concluída, mas a avaliação final é longa. Vocês ajudaram uma comunidade, e também deram trabalho a ela.` },
      fim_vila_ruim: { fim: true, tipo: "ruim", titulo: "Visitantes que deram trabalho",
        texto: s => `A noite termina com ${s.flags.dividiuBusca ? "duas buscas em vez de uma: a do Joaquim e a do caiaque azul" : "o Joaquim no posto de saúde"}. ${s.flags.sumidos ? "Os chefes, sem notícia de vocês, acionaram a Polícia Ambiental e passaram a noite rodando as ilhas. " : ""}${s.flags.atolou || s.flags.puxou ? "O resgate na lama deixou mais gente machucada do que precisava. " : ""}${s.flags.culpou ? "E na conversa da manhã, a culpa foi para um colega. " : ""}${s.flags.contraVento ? "No último dia, o vento terral quase levou a patrulha para o mar aberto. " : ""}

        A jornada é cancelada no terceiro dia. Na vila, vão lembrar dos escoteiros, mas não do jeito que vocês gostariam. Jogue de novo: essa história tem outros caminhos.` },

      fim_mangue_bom: { fim: true, tipo: "bom", titulo: "Uma noite no mangue",
        texto: `A voadeira leva os caiaques a reboque até a Ilha das Peças, onde vocês tomam o café da manhã mais feliz da vida. A jornada é encerrada ali: os chefes não querem arriscar mais nada depois de uma noite fora.

        Mas na avaliação, o chefe Andrei faz questão de dizer: uma patrulha que passa uma noite inesperada no mangue, sem ninguém machucado, sem pânico e sendo encontrada em dez minutos graças ao espelho da Laura, fez quase tudo certo. O "quase" foi a escolha do caminho.` },
      fim_mangue_medio: { fim: true, tipo: "medio", titulo: "Inteiros, mas por pouco",
        texto: s => `Os chefes levam todo mundo de volta a Guaraqueçaba. A jornada acaba no segundo dia. ${s.flags.virou ? "Duas mochilas, dois sacos de dormir e um celular ficaram no fundo do canal. " : ""}${s.flags.salobra ? "A Bia e o Chico passam a manhã tomando soro no posto, desidratados. " : ""}${s.flags.naoSinalizou ? "Os Bombeiros foram acionados por um grupo que estava escondido a poucos metros da voadeira. " : ""}

        Ninguém se machucou de verdade. Mas a lista de "por pouco" da patrulha ficou grande demais para uma jornada só.` },
      fim_mangue_ruim: { fim: true, tipo: "ruim", titulo: "Perdidos no labirinto",
        texto: s => `A jornada termina com ${s.flags.naoSinalizou ? "um helicóptero dos Bombeiros, " : ""}metade da patrulha no posto de saúde: ${[s.flags.puxou && "um joelho torcido", s.flags.atolou && "cortes de concha infeccionados", s.flags.salobra && "desidratação depois de beber água salobra", s.flags.virou && "equipamento perdido no canal", (s.flags.separou || s.flags.maisPerdidos) && "gente que se perdeu no mangue"].filter(Boolean).join(", ") || "picadas, exaustão e desidratação"}.

        O mangue não é perigoso por ser selvagem. É perigoso porque muda a cada seis horas, e quem não respeita a maré fica preso nele. Jogue de novo: essa história tem outros caminhos.` },
    },
  };
})();
