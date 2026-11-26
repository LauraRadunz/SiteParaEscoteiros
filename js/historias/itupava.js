window.HISTORIAS = window.HISTORIAS || {};
window.HISTORIAS.itupava = {
  id: "itupava", titulo: "Caminho do Itupava", inicio: "partida",
  nos: {
    /* ================= TRONCO PRINCIPAL ================= */
    partida: { nome: "A partida",
      texto: `Sábado, 6h50, portal do Caminho do Itupava, em Quatro Barras. Você é o monitor da Patrulha Gralha-Azul: Tainá (17), Davi (16), Clara (16) e Léo (15), que acabou de subir da tropa escoteira. O plano é a travessia completa até Porto de Cima, uns 20 km de calçamento histórico de pedra descendo a Serra do Mar. O chefe Ricardo vai buscar vocês de carro às 16h.

      A previsão dava 60% de chance de chuva depois das 14h. Olhando para cima, você nota um véu branco e fino cobrindo o céu, e o Sol tem um anel claro em volta. A patrulha está empolgada e o Léo não para de falar que essa é a primeira travessia dele.`,
      licao: "Halo no Sol (cirrostratos) somado a previsão de chuva pede um plano com 'ponto de não retorno': definir antes da saída onde e a que horas o grupo decide se continua ou volta.",
      escolhas: [
        { t: "Sair agora e combinar com a patrulha um ponto de decisão: se às 11h30 não tivermos passado da Casa Ipiranga, voltamos.", pts: 10, vai: "agua",
          fb: "A patrulha topa. O Léo reclama que 'regra demais estraga a aventura', mas você anota o horário no mapa." },
        { t: "Sair agora sem horário-limite. O Itupava é calçado, sinalizado e cheio de gente: não tem como dar errado.", pts: 4, flag: "semLimite", vai: "agua",
          fb: "Vocês partem animados. Ninguém fala mais em horário." },
        { t: "Esperar duas horas no portal para ver se o tempo firma antes de decidir.", pts: 3, ef: { tempo: -30, moral: -10 }, flag: "atrasado", vai: "agua",
          fb: "Às 9h o céu está igual, um pouco mais cinza. Vocês saem com duas horas a menos de luz e a patrulha já entediada." },
        { t: "Trocar o plano: fazer só um bate-volta até o Santuário do Cadeado e voltar antes da chuva.", pts: 7, vai: "curto",
          fb: "O Léo fica decepcionado, mas a Tainá acha prudente." },
      ] },

    agua: { nome: "A água do Léo",
      texto: `Uma hora de trilha. A mata de araucária vai dando lugar à Mata Atlântica, mais úmida e fechada. Numa parada, você percebe que o Léo trouxe só uma garrafinha de 500 ml, e já está pela metade. O resto da patrulha tem 1,5 litro cada.

      Logo à frente, um riacho de água cristalina cruza a trilha, escorrendo entre pedras cobertas de musgo. A Clara tem um frasco de hipoclorito na mochila de primeiros socorros.`,
      licao: "Água de riacho, por mais cristalina que pareça, pode ter giárdia e bactérias (há casas, animais e trilheiros rio acima). Trate sempre: hipoclorito (2 gotas por litro, esperar 30 min), pastilhas ou fervura.",
      escolhas: [
        { t: "Encher as garrafas de todos no riacho e tratar com hipoclorito, esperando o tempo certo antes de beber.", pts: 10, ef: { tempo: -5 }, vai: "tombo",
          fb: "Meia hora de espera sentados nas pedras. A água tem um leve gosto de piscina, mas ninguém passa sede." },
        { t: "Redistribuir a água que vocês já têm e combinar que todos vão economizar.", pts: 5, ef: { moral: -10 }, flag: "poucaAgua", vai: "tombo",
          fb: "Funciona por enquanto, mas todos começam a beber menos do que deveriam." },
        { t: "É água de nascente da serra, gelada e correndo. Encher e beber direto, sem perder tempo.", pts: 2, flag: "diarreia", vai: "tombo",
          fb: "A água é deliciosa. Ninguém sente nada... por enquanto." },
      ] },

    tombo: { nome: "O tombo do Davi",
      texto: s => `${s.flags.diarreia ? "O Léo já foi duas vezes para o meio do mato com dor de barriga. " : ""}O calçamento de pedra do Itupava tem 400 anos e está coberto de limo. Numa descida íngreme, o Davi pisa numa pedra lisa e o pé vira para dentro. Ele cai sentado e solta um grito.

      Ele está pálido, segurando o tornozelo direito. A bota ainda está no pé. Ele diz que dá para mexer os dedos e que consegue apoiar o pé no chão, mas dói bastante. Vocês estão perto da metade do caminho${s.flags.atrasado ? ", já atrasados" : ""}.`,
      licao: "Entorse com a bota no pé: NÃO tire a bota (o inchaço impede de calçar de novo). Imobilize por cima dela com bandagem em oito, alivie o peso da mochila e avalie se ele consegue andar. A bota funciona como tala.",
      escolhas: [
        { t: "Deixar a bota, imobilizar o tornozelo com uma bandagem em oito por cima dela e dividir o peso da mochila dele entre os outros.", pts: 10, ef: { tempo: -10 }, vai: "meio",
          fb: "Com a bandagem firme e sem peso nas costas, o Davi consegue andar, mancando, num ritmo mais lento." },
        { t: "Tirar a bota para ver o tamanho do inchaço e passar gelo (água gelada do riacho).", pts: 3, ef: { tempo: -15, saude: -15 }, flag: "semBota", vai: "meio",
          fb: "O tornozelo incha como uma laranja. Quando vocês tentam calçar a bota de novo, não entra. O Davi vai ter que andar de meia e sandália." },
        { t: "Dar um analgésico, esperar dez minutos e seguir no ritmo normal para não perder tempo.", pts: 4, ef: { saude: -10 }, flag: "piora", vai: "meio",
          fb: "O remédio mascara a dor. Ele anda quase normal, apoiando o pé com força. O inchaço vai aumentando dentro da bota." },
        { t: "Voltar imediatamente para Quatro Barras, todos juntos.", pts: 6, ef: { moral: -15 }, vai: "volta",
          fb: "Vocês dão meia-volta. O problema: o caminho de volta é todo de subida." },
      ] },

    meio: { nome: "O meio do caminho",
      texto: s => `${s.flags.semLimite || s.flags.atrasado ? "São 13h10" : "São 11h20"}. Vocês chegam às ruínas da Casa Ipiranga, mais ou menos na metade da travessia. ${s.flags.semLimite ? "Sem um horário combinado, ninguém tinha olhado o relógio." : s.flags.atrasado ? "O ponto de decisão já passou faz tempo." : "Vocês estão dentro do horário combinado, mas por pouco."}

      Pelas aberturas na mata, dá para ver cúmulos enormes crescendo para cima, com a base escura, vindos do litoral. Um trovão distante rola pela serra. O celular tem um risquinho de sinal.

      Daqui até Porto de Cima é mais perto e quase tudo descida. Voltar para Quatro Barras é mais longe e quase tudo subida. ${s.flags.semBota ? "O Davi está de sandália, " : "O Davi está "}${s.flags.piora ? "mancando cada vez mais." : "lento, mas andando."}`,
      licao: "No meio da travessia, com tempestade chegando e um ferido que consegue andar, o melhor é ir para o lado mais próximo, AVISAR alguém com localização e horário previstos (o sinal pode sumir), e nunca dividir o grupo sem necessidade.",
      escolhas: [
        { t: "Aproveitar o sinal para mandar a localização e o horário previsto ao chefe Ricardo e seguir para Porto de Cima no ritmo do Davi.", pts: 10, flag: "avisou", vai: "tempestade",
          fb: "A mensagem sai com dois tiques. O chefe responde: 'Ok. Se não chegarem até 18h, aciono os bombeiros (193).'" },
        { t: "Seguir para Porto de Cima no ritmo do Davi. Ligar para alguém só se acontecer algo grave.", pts: 6, vai: "tempestade",
          fb: "Vocês seguem. Meia hora depois, o sinal some de vez." },
        { t: "Montar um abrigo com o toldo da patrulha nas ruínas e esperar a chuva passar.", pts: 4, vai: "espera",
          fb: "Vocês esticam o toldo entre duas paredes de pedra. O céu fica preto." },
        { t: "Dividir o grupo: Tainá e Clara, as mais rápidas, descem na frente para buscar ajuda. Você e o Léo ficam com o Davi.", pts: 3, vai: "divide",
          fb: "As duas partem correndo pelo calçamento. Em dois minutos você já não as vê." },
      ] },

    tempestade: { nome: "Raios na serra",
      texto: `O céu desaba. A chuva é tão forte que o calçamento vira um riacho. Os trovões agora vêm junto com os clarões: um, dois... o estrondo. Menos de um quilômetro.

      Vocês estão num trecho de mata fechada, numa encosta. À frente, a trilha passa por uma clareira com uma figueira enorme e isolada. Atrás, uma ponte de ferro sobre o rio. A Clara grita que dá para correr até a figueira e ficar seco debaixo dela.`,
      licao: "Com raios próximos (menos de 30 segundos entre clarão e trovão): longe de árvores isoladas, de água e de metal. Fiquem na mata fechada, numa parte mais baixa, AFASTADOS uns dos outros (uns 5 m), agachados sobre a mochila ou o isolante, com os pés juntos.",
      escolhas: [
        { t: "Ficar na mata fechada, longe da figueira e da ponte, espalhar o grupo uns 5 metros e agachar sobre as mochilas até os trovões se afastarem.", pts: 10, ef: { tempo: -10, moral: -5 }, vai: "rio",
          fb: "Quarenta minutos agachados, encharcados, com raios caindo na serra. Um deles atinge a figueira, que solta faíscas. A Clara fica em silêncio." },
        { t: "Abrigar-se todos juntos e abraçados para manter o calor, debaixo do toldo, na mata.", pts: 5, ef: { tempo: -10 }, vai: "rio",
          fb: "Vocês ficam juntos sob o toldo. Um raio cai a uns 100 metros. Se tivesse sido mais perto, a corrente poderia ter atingido todos ao mesmo tempo." },
        { t: "Continuar andando rápido. Quanto antes saírem da serra, melhor.", pts: 3, ef: { saude: -15 }, flag: "piora", vai: "rio",
          fb: "Andar rápido em pedra molhada com um ferido é uma péssima combinação. O Davi cai mais duas vezes." },
        { t: "Correr para debaixo da figueira, que é grande e protege da chuva.", pts: 0, ef: { saude: -40, moral: -30 }, flag: "raio", vai: "rio",
          fb: "Um clarão branco e um estrondo que você sente no peito. O raio atinge a figueira. A descarga lateral derruba a Clara, que fica desacordada por alguns segundos e acorda com queimaduras no braço e sem ouvir direito." },
      ] },

    rio: { nome: "O rio subiu",
      texto: s => `A chuva diminui para uma garoa. ${s.flags.raio ? "A Clara está consciente, mas confusa e com o braço queimado. Você cobriu a queimadura com gaze limpa. " : ""}Vocês chegam a um ponto onde a trilha cruza um afluente do rio Ipiranga. De manhã, segundo outros trilheiros, ele dava para atravessar pulando pedras.

      Agora a água está marrom, carregando galhos e folhas, e cobre as pedras até a altura do joelho. Dá para ouvir as pedras rolando no fundo. Faltam uns 4 km até Porto de Cima. São ${s.tempo > 60 ? "15h" : "16h30"}${s.flags.avisou ? ", e o chefe Ricardo sabe onde vocês estão" : ", e ninguém sabe exatamente onde vocês estão"}.`,
      licao: "Água barrenta, subindo e carregando galhos é sinal de cabeça d'água. A água na altura do joelho já derruba um adulto. Nunca atravesse: suba para um terreno alto e espere. Em rios de serra, o nível costuma baixar em algumas horas depois que a chuva para.",
      escolhas: [
        { t: "Não atravessar. Subir para um ponto alto, longe da margem, montar o toldo e esperar o rio baixar.", pts: 10, ef: { tempo: -25 }, vai: "espera_rio",
          fb: "Vocês sobem a encosta e se abrigam. Em 20 minutos, a água sobe mais um palmo e cobre o lugar onde estavam." },
        { t: "Procurar um ponto mais largo rio acima, onde a correnteza parece mais fraca, e atravessar ali.", pts: 6, ef: { tempo: -15 }, vai: "travessia",
          fb: "Uns 50 metros acima, o rio se abre e fica mais lento. Mesmo assim, a água continua marrom." },
        { t: "Atravessar agora em corrente humana, de braços dados, de frente para a correnteza, com as fivelas da mochila abertas.", pts: 3, flag: "correnteHumana", vai: "travessia",
          fb: "Pelo menos vocês lembraram da técnica certa. Mas a técnica certa no rio errado continua sendo perigosa." },
        { t: "O Léo é o mais leve e ágil: ele atravessa primeiro com a ponta da corda para montar um corrimão.", pts: 0, flag: "leoCorda", vai: "travessia",
          fb: "O Léo entra no rio com a corda amarrada na cintura." },
      ] },

    travessia: { nome: "No meio da água",
      rota: s => {
        if (s.flags.leoCorda) return "fim_tragico";
        const risco = (s.flags.semBota ? 1 : 0) + (s.flags.piora ? 1 : 0) + (s.flags.raio ? 1 : 0) + (s.flags.correnteHumana ? 1 : 0);
        return risco >= 2 ? "fim_resgate" : "chegada";
      } },

    espera_rio: { nome: "Esperando o rio",
      texto: s => `Uma hora e meia depois, a chuva parou e o rio baixou visivelmente: a água voltou a ficar mais clara e as pedras de cima aparecem de novo. Está começando a escurecer na mata. Todos estão molhados e o vento frio da serra começou a soprar.

      ${s.flags.diarreia ? "O Léo está fraco, com cólica, e quase não bebeu água o dia todo. " : ""}${s.flags.poucaAgua ? "As garrafas estão quase vazias. " : ""}Faltam uns 4 km de calçamento bem marcado até Porto de Cima, mais ou menos 1h30 de caminhada no ritmo do Davi. Vocês têm três lanternas de cabeça.`,
      licao: "Com o rio já baixo, a trilha bem marcada e o grupo molhado e esfriando, andar com cuidado aquece e leva a um lugar seguro. Pernoitar molhado sem barraca na serra arrisca hipotermia. Atravesse num ponto raso, uma pessoa de cada vez com apoio, e mantenha o grupo unido no escuro.",
      escolhas: [
        { t: "Atravessar com cuidado num ponto raso, um de cada vez, com apoio de um bastão, e descer em fila com as lanternas: uma na frente, uma no meio e uma no fim.", pts: 10, ef: { tempo: -20 }, vai: "chegada",
          fb: "A travessia é tranquila: a água bate no tornozelo. Vocês descem devagar, conversando para manter o ânimo." },
        { t: "Pernoitar ali: vestir tudo o que estiver seco, usar as mantas térmicas e esperar o dia clarear.", pts: 5, ef: { saude: -20, moral: -20 }, flag: "pernoite", vai: "pernoite",
          fb: "A noite é longa. Às 2h da manhã, o Léo está tremendo sem parar." },
        { t: "Atravessar e acelerar o máximo para chegar antes de escurecer totalmente.", pts: 4, ef: { saude: -15 }, flag: "piora", vai: "chegada",
          fb: "Na pressa, o grupo se estica. Por dez minutos, você perde o Léo de vista numa bifurcação, até que ele grita de volta." },
      ] },

    pernoite: { nome: "Madrugada fria",
      texto: s => `Madrugada. ${s.flags.avisou ? "Você sabe que o chefe Ricardo já acionou os bombeiros às 18h. " : "Ninguém sabe onde vocês estão. "}O Léo tremia muito, mas agora parou de tremer, fala enrolado e diz que está com calor e quer tirar o casaco. O Davi está acordado ao lado dele.`,
      licao: "Parar de tremer, ficar confuso e sentir 'calor' são sinais de hipotermia grave, não de melhora. Nunca tire roupa nem esfregue os membros. Isole a pessoa do chão, cubra a cabeça, faça contato corporal dentro de um saco ou manta e dê bebida morna e doce se ela conseguir engolir.",
      escolhas: [
        { t: "Reconhecer a hipotermia grave: isolar o Léo do chão, colocá-lo entre dois colegas sob as mantas, cobrir a cabeça e dar água adoçada.", pts: 10, vai: s => s.flags.avisou ? "fim_resgate" : "fim_resgate_tardio",
          fb: "Vocês o aquecem com o próprio corpo. Ele volta a tremer, o que agora é um bom sinal." },
        { t: "Ele disse que está melhor. Deixar ele descansar e dormir.", pts: 0, vai: "fim_tragico_frio",
          fb: "Ele adormece. Você também, de tanto cansaço." },
        { t: "Esfregar os braços e as pernas dele com força para fazer o sangue circular.", pts: 3, ef: { saude: -15 }, vai: "fim_resgate_tardio",
          fb: "Esfregar traz sangue frio das extremidades para o centro do corpo. Ele piora antes de melhorar." },
      ] },

    /* ================= RAMO: BATE-VOLTA ================= */
    curto: { nome: "Bate-volta: a encruzilhada",
      texto: `O bate-volta é tranquilo e às 10h vocês chegam ao Santuário do Cadeado. O céu continua com o véu branco, mas o Sol ainda aparece.

      Um grupo de trilheiros mais velhos, bem equipados, para ali e comenta que vai descer até Porto de Cima: "A chuva só vem lá pelas três. Dá tempo, desçam com a gente!" O Léo e o Davi olham para você com olhos de cachorro pidão.`,
      licao: "Mudar o plano no meio do caminho por pressão do grupo ou de estranhos é uma das maiores causas de acidentes em montanha. Vocês não conhecem o ritmo nem a experiência daquele grupo, e o chefe não sabe do novo plano.",
      escolhas: [
        { t: "Agradecer e manter o plano: voltar para Quatro Barras e fazer uma atividade de orientação no caminho.", pts: 10, vai: "curto_volta",
          fb: "Os meninos resmungam, mas a Tainá organiza uma corrida de orientação com a bússola na volta." },
        { t: "Ligar para o chefe Ricardo, explicar e perguntar se ele autoriza descer com o grupo.", pts: 7, vai: "curto_volta",
          fb: "O chefe responde: 'Não. Vocês não conhecem essas pessoas e a previsão piorou. Voltem.' Pelo menos você perguntou." },
        { t: "Descer com o grupo dos trilheiros: com adultos experientes junto é mais seguro.", pts: 2, flag: "semLimite", vai: "tombo",
          fb: "Uma hora depois, o grupo dos trilheiros, muito mais rápido, some à frente. Vocês estão sozinhos no meio da serra, sem o chefe saber." },
      ] },

    curto_volta: { nome: "O fim do bate-volta",
      texto: `Na volta, a 2 km do portal, o Léo aponta para uma planta com folhas grandes e manchas brancas na beira da trilha e diz que vai levar uma muda para a mãe. Logo depois, ele aparece com frutinhos vermelhos na mão: "Achei pitanga!"

      Os frutos são redondos e lisos, sem gomos, e nascem num cacho, numa planta trepadeira.`,
      licao: "A pitanga tem gomos marcados e nasce num arbusto de folhas cheirosas. Frutos lisos em cacho numa trepadeira NÃO são pitanga. Regra de ouro: não coma nada que não foi identificado com 100% de certeza. E a planta de folhas manchadas parece um comigo-ninguém-pode, que é tóxico (além disso, não se coleta planta em área protegida).",
      escolhas: [
        { t: "Não deixar comer nem levar: explicar a diferença da pitanga (que tem gomos), mostrar o guia e pedir para ele lavar as mãos.", pts: 10, vai: "fim_curto" },
        { t: "Deixar ele provar só um para ver o gosto. Se for amargo, ele cospe.", pts: 1, ef: { saude: -25 }, flag: "frutoToxico", vai: "fim_curto",
          fb: "Ele morde um. É amargo e ele cospe, mas meia hora depois está vomitando." },
        { t: "Deixar levar a muda, mas não comer os frutos.", pts: 5, vai: "fim_curto", fb: "A seiva da planta deixa a mão do Léo vermelha e coçando." },
      ] },

    /* ================= RAMO: VOLTA SUBINDO ================= */
    volta: { nome: "A subida de volta",
      texto: s => `Voltar significa subir tudo o que vocês desceram. Com o Davi mancando, a subida que levou duas horas para descer vai levar quatro. ${s.flags.semBota ? "De sandália, ele escorrega a cada passo." : ""}

      Às 13h a chuva chega. Os trovões ecoam no vale. Vocês estão numa crista, num trecho mais aberto, com o paredão de um lado e o vale do outro.`,
      licao: "Durante uma tempestade elétrica, cristas e lugares abertos e altos são os mais perigosos. Desça um pouco para dentro da mata fechada, espalhe o grupo e espere a parte elétrica passar.",
      escolhas: [
        { t: "Descer uns metros para a mata fechada, espalhar o grupo e esperar os raios passarem antes de continuar subindo.", pts: 10, ef: { tempo: -15 }, vai: "volta_fim",
          fb: "Quarenta minutos de espera. Depois, só chuva. Vocês retomam a subida." },
        { t: "Continuar subindo depressa para sair logo da crista.", pts: 3, ef: { saude: -20 }, flag: "piora", vai: "volta_fim",
          fb: "Vocês passam a crista com raios caindo por perto. O Davi força o tornozelo na pressa." },
      ] },
    volta_fim: { nome: "Quase lá",
      texto: `Às 16h, a 3 km do portal, o Davi senta numa pedra e diz que não consegue mais. O tornozelo está roxo e enorme. Vocês têm sinal de celular aqui.`,
      licao: "Quando um ferido não consegue mais andar, carregar alguém por quilômetros numa trilha molhada cansa todo mundo e pode criar novas vítimas. Ligue para o 193 enquanto há sinal, informe a localização e mantenha o ferido aquecido.",
      escolhas: [
        { t: "Ligar para o 193 e para o chefe, passar as coordenadas do celular, aquecer o Davi e esperar o resgate.", pts: 10, vai: "fim_volta" },
        { t: "Improvisar uma maca com bastões e anoraques e carregar o Davi os 3 km.", pts: 5, ef: { saude: -15, moral: -10 }, vai: "fim_volta",
          fb: "Vocês carregam por uma hora e avançam menos de um quilômetro. A Tainá torce o pulso. No fim, você liga para o 193 do mesmo jeito." },
      ] },

    /* ================= RAMO: ESPERAR NAS RUÍNAS ================= */
    espera: { nome: "Esperando nas ruínas",
      texto: s => `A tempestade cai com tudo. O toldo aguenta. Mas às 15h ainda chove forte, e às 16h também. ${s.flags.avisou ? "" : "O celular está sem sinal."} A luz já está diminuindo dentro da mata, e vocês só andaram metade do caminho.

      A Tainá sugere passar a noite ali mesmo: as paredes protegem do vento e vocês têm o toldo. O Léo está tremendo de frio com a roupa molhada.`,
      licao: "Esperar uma chuva passar só funciona se você sabe quanto tempo ela vai durar. Se for pernoitar, faça isso de propósito: roupa seca, isolamento do chão e alguém sabendo onde vocês estão. Prioridade número 1: trocar a roupa molhada de quem está com frio.",
      escolhas: [
        { t: "Aceitar o pernoite: trocar a roupa molhada do Léo por roupa seca de todos, isolar o chão com mochilas e folhas e fazer revezamento de vigília.", pts: 10, ef: { moral: -10 }, vai: "fim_resgate",
          fb: "A noite é desconfortável, mas todos estão secos e juntos. Às 7h, vocês ouvem vozes: é a equipe dos bombeiros." },
        { t: "Desmontar tudo e seguir para Porto de Cima com as lanternas, mesmo debaixo de chuva.", pts: 4, ef: { saude: -20 }, vai: "rio",
          fb: "Vocês descem no escuro debaixo de chuva e chegam ao rio." },
      ] },

    /* ================= RAMO: GRUPO DIVIDIDO ================= */
    divide: { nome: "O grupo dividido",
      texto: `Uma hora depois, a tempestade cai. Você, o Davi e o Léo se abrigam na mata. Quando a chuva passa, vocês seguem devagar.

      Às 16h, vocês chegam a uma bifurcação e encontram uma pegada de bota indo pela trilha errada, a que sai do calçamento e entra numa trilha de caçador. Não dá para saber se é da Tainá e da Clara.`,
      licao: "Dividir o grupo multiplica os problemas: agora há duas equipes perdidas. Se dividir for inevitável, nunca mande menos de duas pessoas, combine pontos de encontro e horários e deixe alguém avisado. Ao encontrar indícios, não crie uma terceira equipe perdida: marque o ponto e avise o resgate.",
      escolhas: [
        { t: "Não entrar na trilha. Marcar a bifurcação com um sinal de pista (pedras ou galhos) e seguir pelo calçamento para pedir ajuda em Porto de Cima.", pts: 10, vai: "fim_divide" },
        { t: "Deixar o Davi e o Léo esperando e entrar na trilha sozinho para procurar as duas.", pts: 1, ef: { saude: -20 }, vai: "fim_divide",
          fb: "Você anda 40 minutos sem encontrá-las e quase não acha o caminho de volta. O Léo e o Davi estavam apavorados." },
      ] },

    chegada: { nome: "Chegada", rota: s => s.saude >= 75 && s.flags.avisou ? "fim_bom" : s.saude >= 45 ? "fim_medio" : "fim_resgate" },

    /* ================= FINAIS ================= */
    fim_bom: { fim: true, tipo: "bom", titulo: "Travessia de mestre",
      texto: `Às 18h20 as lanternas da patrulha aparecem no fim do calçamento em Porto de Cima. O chefe Ricardo está ali com o carro ligado e uma garrafa térmica de chocolate quente.

      O Davi vai ao pronto-socorro: entorse grau 2, nada quebrado, e o médico elogia a imobilização. Na reunião da tropa, o Léo conta a história como se tivesse sido a maior aventura da vida dele. E foi.` },
    fim_medio: { fim: true, tipo: "medio", titulo: "Chegaram, mas por pouco",
      texto: s => `Vocês chegam a Porto de Cima já de noite, esgotados${s.flags.raio ? ". A Clara vai direto para o hospital com queimaduras e perda parcial da audição, que leva semanas para voltar" : ""}${s.flags.piora || s.flags.semBota ? ". O tornozelo do Davi, forçado demais, rompeu um ligamento: três meses sem acampar" : ""}${s.flags.diarreia ? ". No dia seguinte, o Léo começa a ter diarreia forte: giárdia, diz o exame" : ""}.

      Todos estão vivos e voltam para casa. Mas na reunião de pais, as perguntas são difíceis de responder.` },
    fim_resgate: { fim: true, tipo: "ruim", titulo: "Resgate dos bombeiros",
      texto: s => `${s.flags.pernoite || s.flags.avisou ? "Como o chefe Ricardo sabia onde vocês estavam, uma" : "Uma"} equipe do Corpo de Bombeiros encontra a patrulha${s.flags.pernoite ? " ao amanhecer" : " depois de horas de busca, encolhida e encharcada"}. ${s.flags.correnteHumana || s.flags.piora || s.flags.semBota ? "Na tentativa de atravessar o rio, o Davi perdeu o apoio e foi arrastado por uns 20 metros até a Tainá agarrar a mochila dele. Ele sai com cortes, o tornozelo pior e muito frio." : ""}

      Ninguém morreu. Mas a travessia virou notícia no jornal local, e a pergunta do comandante dos bombeiros fica na sua cabeça: "Em que momento vocês acharam que era uma boa ideia continuar?"` },
    fim_resgate_tardio: { fim: true, tipo: "ruim", titulo: "Ninguém sabia onde vocês estavam",
      texto: `Como ninguém tinha a localização de vocês, o chefe Ricardo só aciona os bombeiros às 19h, e a busca começa pelo lado errado da serra. Vocês são encontrados às 11h do dia seguinte.

      O Léo é levado de helicóptero com hipotermia moderada e passa dois dias internado. Ele se recupera, mas a mãe dele não deixa mais ele acampar naquele ano.` },
    fim_tragico: { fim: true, tipo: "tragico", titulo: "O rio levou o Léo",
      texto: `No meio do rio, a água bate na cintura do Léo, e ele perde o pé. A corda amarrada na cintura dele, que deveria protegê-lo, fica esticada pela correnteza e o puxa para debaixo d'água. Vocês não conseguem puxar contra a força do rio.

      Nunca amarre uma pessoa numa corda dentro da correnteza. A corda presa ao corpo prende a pessoa embaixo d'água. Os bombeiros encontram o Léo duas horas depois, rio abaixo. Ele não sobreviveu.

      É um final duro, mas é exatamente assim que acidentes como esse acontecem de verdade. Jogue de novo e escolha diferente.` },
    fim_tragico_frio: { fim: true, tipo: "tragico", titulo: "A noite mais fria",
      texto: `Quando você acorda, ao amanhecer, o Léo não responde. Está gelado, com a respiração quase imperceptível. Os bombeiros chegam e o levam de helicóptero, mas a hipotermia grave já tinha causado danos sérios.

      "Ele parou de tremer e disse que estava com calor" é uma das frases mais comuns em relatórios de hipotermia fatal. Estude os sinais e jogue de novo.` },
    fim_curto: { fim: true, tipo: "medio", titulo: "Seguro, mas sem a travessia",
      texto: s => s.flags.frutoToxico
        ? `O Léo passa a tarde vomitando. O chefe leva ele ao posto de saúde, onde ele toma soro e se recupera. Foi um dia seguro em relação ao tempo, mas o perigo estava na beira da trilha.`
        : `Às 14h30, quando vocês chegam ao carro do chefe no portal, o céu desaba. De dentro do carro, vocês veem a chuva torrencial e os raios na serra. Ninguém diz nada por um tempo. Depois o Léo fala: "Ainda bem que a gente voltou." Não teve travessia, mas teve uma patrulha inteira voltando para casa. Às vezes, desistir é a decisão mais difícil e a mais certa.` },
    fim_volta: { fim: true, tipo: "ruim", titulo: "Resgate no alto da serra",
      texto: `Os bombeiros chegam às 18h30 e levam o Davi numa maca de resgate. Todo o resto da patrulha sobe a pé os últimos quilômetros, exausto.

      Voltar parecia o mais seguro, mas era o caminho mais longo e todo de subida. Decidir voltar é sábio, mas o momento certo era lá no começo, no ponto de decisão.` },
    fim_divide: { fim: true, tipo: "ruim", titulo: "Duas patrulhas perdidas",
      texto: `A Tainá e a Clara tinham pegado a trilha de caçador por engano e só foram encontradas pelos bombeiros às 22h, molhadas e assustadas, mas bem. A operação de resgate teve que procurar dois grupos ao mesmo tempo.

      "Nunca separe o grupo" não é uma regra boba. É exatamente para evitar noites como essa.` },
  },
};
