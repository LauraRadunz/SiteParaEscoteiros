window.HISTORIAS = window.HISTORIAS || {};
window.HISTORIAS.picoparana = {
  id: "picoparana", titulo: "Neblina no Pico Paraná", inicio: "madrugada",
  nos: {
    madrugada: { nome: "O horário de retorno",
      texto: `Feriado de novembro. Uma equipe da Tropa Sênior Anhangava está acampada no A1, o primeiro acampamento a caminho do Pico Paraná, o ponto mais alto do Sul do Brasil (1.877 m). O chefe Casara vai ficar no A1 com um rádio comunicador. O ataque ao cume é com você, a Akemi (17, Lis de Ouro e Cruzeiro do Sul, a mais experiente), o Chico (16), o Henrique (16) e a Heloísa (quase 17, que entrou no escotismo há menos de dois anos e nunca fez uma montanha assim).

      São 4h50. O céu está limpo e estrelado, mas a previsão diz que uma frente fria entra à tarde. Na luz do amanhecer, você vê sobre o Caratuva, a montanha vizinha, uma nuvem lisa em forma de disco, parada. O vento está mais forte do que ontem.

      O chefe Casara pede que você decida o plano da subida.`,
      licao: "Em montanha, o horário de retorno é decidido ANTES de sair, com a cabeça fria, e respeitado mesmo que o cume esteja 'logo ali'. Nuvem lenticular indica vento forte em altitude e, junto com uma frente fria prevista, é sinal de que o tempo vai piorar.",
      escolhas: [
        { t: "Sair às 5h30 com um horário de retorno fixo: às 10h a equipe começa a descer, esteja onde estiver, no cume ou não.", pts: 10, vai: "heloisa",
          fb: "O chefe Casara anota o horário no caderno e combina um contato pelo rádio a cada hora cheia." },
        { t: "Sair às 5h30 e decidir no cume quanto tempo ficar, de acordo com o tempo lá em cima.", pts: 4, flag: "semRetorno", vai: "heloisa",
          fb: "Parece flexível e razoável. O chefe concorda, mas pede contato pelo rádio a cada hora." },
        { t: "Ir mais leve para subir rápido: deixar os anoraques e o fleece no A1, levando só água, lanche e o rádio.", pts: 1, flag: "leve", vai: "heloisa",
          fb: "Sem o peso extra, vocês sobem voando. O Henrique comenta que nunca andou tão rápido numa montanha." },
        { t: "Esperar clarear totalmente, até as 7h, para não passar pelos trechos de rocha no escuro.", pts: 6, ef: { tempo: -25 }, flag: "tarde", vai: "heloisa",
          fb: "Mais seguro nas pedras, mas vocês ganham duas horas a menos de margem antes da frente fria." },
      ] },

    heloisa: { nome: "A dor de cabeça da Heloísa",
      texto: `Uma hora e meia de subida pela crista. A Heloísa vai ficando para trás. Ela diz que está com dor de cabeça, um pouco enjoada e com as pernas pesadas. Você repara que a garrafa dela ainda está quase cheia: ela conta que bebeu pouco "para não precisar fazer xixi no mato".

      O Chico, ansioso, diz que se a Heloísa não acompanhar, vocês não chegam ao cume. O Henrique sugere que ela volte para o A1.`,
      licao: "A 1.800 m não existe mal de altitude de verdade. Dor de cabeça, enjoo e fraqueza na trilha geralmente são desidratação, falta de comida e ritmo forte demais. Parar, hidratar com sais, comer e ajustar o ritmo ao da pessoa mais lenta, colocando ela logo atrás do guia. Nunca mande alguém voltar sozinho.",
      escolhas: [
        { t: "Parar dez minutos: a Heloísa bebe água com sais de reidratação e come algo doce. Depois, ela vai logo atrás de quem puxa a fila, que diminui o ritmo.", pts: 10, ef: { tempo: -10 }, vai: "grampos",
          fb: "Vinte minutos depois, a dor de cabeça diminui e ela volta a conversar. O Chico bufa, mas aceita o ritmo novo." },
        { t: "A Heloísa volta para o A1 e o Henrique vai junto. O resto segue para o cume. Vocês se falam pelo rádio.", pts: 6, flag: "dividiu", vai: "grampos",
          fb: "Os dois descem. Agora a equipe do cume tem três pessoas, e o grupo está dividido em dois." },
        { t: "Dar um analgésico para ela e seguir no mesmo ritmo. Faltam poucas horas.", pts: 3, ef: { saude: -15 }, flag: "heloFraca", vai: "grampos",
          fb: "O remédio tira a dor de cabeça, mas não resolve a desidratação. Ela continua bebendo pouco." },
        { t: "Ela volta para o A1 sozinha, pela mesma trilha. É só descer, o caminho é marcado e ela tem apito.", pts: 0, flag: "sozinha", vai: "sozinha",
          fb: "A Heloísa concorda, meio envergonhada, e começa a descer." },
      ] },

    sozinha: { nome: "O rádio fica mudo",
      texto: `Na hora seguinte, o chefe Casara chama pelo rádio: "A Heloísa ainda não chegou aqui. Era para ter chegado faz 40 minutos." Vocês estão a meia hora do cume. A trilha de descida tem pelo menos duas bifurcações onde dá para errar.`,
      licao: "Se alguém do grupo pode estar perdido, o cume deixa de importar. O grupo inteiro volta pelo caminho por onde a pessoa passou, procurando nas bifurcações, enquanto o chefe aciona os bombeiros. Quanto antes começa a busca, menor é a área.",
      escolhas: [
        { t: "Abandonar o cume. Todos descem juntos procurando a Heloísa nas bifurcações, apitando, enquanto o chefe Casara aciona o 193.", pts: 10, ef: { moral: -20 }, vai: "fim_heloisa",
          fb: "Na segunda bifurcação, vocês ouvem três apitos fracos vindos de uma trilha lateral." },
        { t: "Fazer o cume rapidinho, já que estão tão perto, e procurar a Heloísa na descida.", pts: 0, ef: { moral: -30, tempo: -20 }, flag: "cumeAntes", vai: "fim_heloisa",
          fb: "Vocês tiram a foto no cume em silêncio. Ninguém consegue sorrir." },
      ] },

    grampos: { nome: "Os grampos molhados",
      texto: s => `${s.flags.tarde ? "Já são 9h. " : ""}Vocês chegam ao trecho mais técnico: uma laje de granito inclinada, com grampos de ferro e uma corrente presos na rocha. O orvalho da madrugada deixou tudo molhado, e o vento está forte nesta parte exposta. Lá embaixo, à esquerda, a parede cai uns 40 metros.

      ${s.flags.dividiu ? "O Chico" : "O Henrique"} quer subir pela rocha ao lado, sem usar os grampos, porque "a corrente está escorregadia e eles atrasam". A Akemi trouxe um cordelete de 20 metros e sugere amarrar quem passa e segurar a outra ponta, de cima, com as mãos.`,
      licao: "Em trechos expostos: três pontos de apoio sempre (duas mãos e um pé, ou dois pés e uma mão), uma pessoa por vez nos grampos e quem espera fica num lugar seguro. Uma corda segura só com as mãos, sem ancoragem nem técnica de segurança, pode arrastar quem está segurando se alguém cair.",
      escolhas: [
        { t: "Usar os grampos, uma pessoa por vez, com três pontos de apoio. Quem espera fica num ponto seguro, longe da borda, e mochilas bem ajustadas ao corpo.", pts: 10, ef: { tempo: -10 }, vai: "cume",
          fb: "Demora, mas todos passam com segurança. Lá em cima, a Heloísa ri de nervoso e diz que nunca teve tanto medo na vida." },
        { t: "Aceitar a ideia da Akemi: amarrar quem passa e segurar a corda com as mãos, lá de cima.", pts: 3, flag: "cordaMao", vai: "cume",
          fb: "Na vez do Chico, um pé escorrega e a corda dá um tranco. A Akemi quase é puxada, e só não cai porque o Henrique segura a mochila dela." },
        { t: "Deixar cada um passar do jeito que se sentir mais seguro, alguns pelos grampos e outros pela rocha ao lado.", pts: 2, ef: { saude: -20 }, flag: "machucado", vai: "cume",
          fb: "Na rocha lisa, o pé do Henrique escorrega. Ele desliza dois metros e bate o joelho, que abre um corte e começa a inchar." },
      ] },

    cume: { nome: "No cume",
      texto: s => `${s.flags.semRetorno || s.flags.tarde ? "São 10h50" : "São 9h40"}. Vocês chegam ao cume do Pico Paraná. Por alguns minutos, a vista é inacreditável: a Serra do Mar inteira, a baía de Paranaguá ao longe, o Caratuva do lado.

      Mas a oeste, uma parede cinza avança rápido sobre as montanhas. Em dez minutos, a neblina chega. A visibilidade cai para uns 15 metros, o vento fica gelado e começa uma garoa fina que molha tudo. ${s.flags.leve ? "Sem anorak, a camiseta de vocês fica encharcada em minutos." : ""}

      O celular do Chico tem a trilha gravada no GPS, mas a bateria está em 15%. Vocês também têm mapa e bússola.`,
      licao: "Com a neblina chegando, o cume vira o lugar mais perigoso: vento, frio e risco de raio. Desça imediatamente pela trilha conhecida, em fila e com contato visual. Economize a bateria do celular (modo avião) para usar o GPS só nos pontos de dúvida. Nunca procure 'atalhos' em montanha.",
      escolhas: [
        { t: "Descer na hora pela mesma trilha, em fila, sempre vendo quem está atrás. O celular fica em modo avião e o GPS só é usado nos pontos de dúvida.", pts: 10, vai: "bifurcacao",
          fb: "Vocês saem do cume em três minutos. Em fila, um enxergando o outro, o grupo desce devagar." },
        { t: "Esperar no cume, abrigados atrás de uma pedra, para ver se a neblina passa, já que é perigoso descer sem enxergar.", pts: 2, ef: { saude: -25, tempo: -20 }, flag: "frio", vai: "bifurcacao",
          fb: "Quarenta minutos depois, a neblina não passou e todos estão tremendo. Vocês descem do mesmo jeito, só que congelados." },
        { t: "Tirar as fotos do cume bem rápido, avisar o chefe pelo rádio e então descer.", pts: 6, ef: { tempo: -5 }, vai: "bifurcacao",
          fb: "As fotos saem cinzentas. Quando vocês começam a descer, a trilha já está quase invisível." },
        { t: "Usar o GPS para pegar uma linha reta e direta até o A1, descendo pela encosta, que é mais curto.", pts: 0, flag: "atalho", vai: "perdido",
          fb: "No mapa parece óbvio. Na encosta, o mato fechado começa depois de cinquenta metros." },
      ] },

    bifurcacao: { nome: "Onde está a trilha?",
      texto: `Na descida, a trilha passa por uma laje grande de granito onde as marcas de pegada somem. Na neblina, você vê duas possibilidades: uma passagem à esquerda, entre bambus, e uma descida à direita, mais aberta.

      A Akemi tem certeza de que é pela esquerda. O Chico jura que viu a fita sinalizadora à direita na subida. Os dois começam a discutir alto. O vento não para e a Heloísa está batendo os dentes.`,
      licao: "Na dúvida de navegação: PARE. Confira com o GPS ou a bússola o rumo da trilha gravada e, se continuar a dúvida, mande um batedor (com contato de voz) uns 20 metros em cada opção procurando marcas. Se ninguém achar a marca, volte ao último ponto onde tinham certeza. Votar ou seguir 'quem tem mais certeza' não é navegação.",
      escolhas: [
        { t: "Parar o grupo, ligar o GPS só para conferir o rumo da trilha gravada e mandar a Akemi uns 20 metros nessa direção, falando o tempo todo, para procurar a próxima marca.", pts: 10, ef: { tempo: -10 }, vai: "frio",
          fb: "O GPS mostra que a trilha vai para a esquerda. A Akemi acha a fita amarrada num bambu. O Chico pede desculpas." },
        { t: "Seguir a Akemi: ela é a mais experiente e a mais velha.", pts: 5, vai: "frio",
          fb: "Ela tinha razão. Dessa vez, deu certo por sorte, não por navegação." },
        { t: "Fazer uma votação rápida para não perder tempo no frio.", pts: 2, flag: "atalho", vai: "perdido",
          fb: "Três votos para a direita. A descida aberta vai ficando cada vez mais íngreme e cheia de mato." },
        { t: "Chamar o chefe Casara no rádio e perguntar qual é o caminho.", pts: 4, ef: { tempo: -10 }, vai: "frio",
          fb: "O chefe não está vendo o que vocês veem. Ele só diz: 'Confiram o GPS!' O que vocês já poderiam ter feito." },
      ] },

    frio: { nome: "Tremendo na crista",
      texto: s => `A garoa virou chuva e o vento corta. A uma hora do A1, ${s.flags.machucado ? "o Henrique, mancando com o joelho machucado, começa a tropeçar sem motivo. Ele" : "a Heloísa começa a tropeçar sem motivo. Ela"} treme forte, deixa cair a garrafa duas vezes, fala devagar e responde mal-humorada quando você pergunta se está tudo bem. ${s.flags.leve || s.flags.frio ? "Todos estão com a roupa molhada e gelada." : ""}${s.flags.heloFraca ? " A Heloísa praticamente não bebeu nem comeu nada desde manhã." : ""}

      Logo abaixo, a trilha entra num trecho de mata baixa, protegido do vento.`,
      licao: "Tropeçar, derrubar coisas, falar enrolado e ficar irritado são os sinais da hipotermia leve a moderada. Primeiro, saia do vento. Troque a roupa molhada por seca (ou ponha uma camada impermeável por cima), cubra cabeça e pescoço, dê comida doce e bebida morna, e continue andando, que gera calor. Correr só cansa e esgota a energia.",
      escolhas: [
        { t: "Parar no trecho abrigado da mata, colocar roupa seca ou um anorak extra em quem está com frio, gorro, comida doce e chá da garrafa térmica. Depois seguir em ritmo constante, com alguém ao lado.", pts: 10, ef: { tempo: -10 }, vai: "a1",
          fb: s => s.flags.leve ? "Sem os anoraques, vocês só têm um corta-vento extra na mochila da Akemi. Ajuda, mas não muito." : "Em vinte minutos o tropeço passa e consegue responder melhor." },
        { t: "Acelerar a descida ao máximo: em uma hora vocês chegam ao A1 e lá tem saco de dormir.", pts: 4, ef: { saude: -20 }, flag: "piorou", vai: "a1",
          fb: "Na pressa, ela cai duas vezes na lama. Quando vocês chegam, ela mal consegue falar." },
        { t: "Montar um abrigo ali mesmo com a manta térmica, chamar o resgate pelo rádio e esperar parados.", pts: 5, ef: { saude: -15, tempo: -25 }, flag: "parados", vai: "a1",
          fb: "Parados e molhados, todo mundo começa a esfriar. Depois de uma hora, vocês percebem que o resgate vai demorar muitas horas e decidem descer." },
      ] },

    a1: { nome: "De volta ao A1",
      texto: s => `Vocês chegam ao A1 ${s.saude < 50 ? "no limite" : "cansados, mas inteiros"}. O chefe Casara já esquentou água no fogareiro. A chuva não para, e a previsão é de chuva forte a noite toda.

      A descida do A1 até a fazenda, onde está o carro, leva mais umas 4 horas, passando por trechos de raízes e barro que viram tobogã com chuva. São 15h. ${s.flags.piorou ? "A Heloísa está num saco de dormir, ainda confusa." : ""}

      O chefe Casara pergunta a sua opinião: "Descemos hoje ou dormimos aqui?"`,
      licao: "Com alguém em hipotermia e chuva forte, a prioridade é estabilizar: barraca, roupa seca, saco de dormir, bebida quente e comida. Descer 4 horas de trilha escorregadia com o grupo exausto aumenta o risco de queda e de piorar a hipotermia. Se alguém não melhora, acione o resgate enquanto há luz.",
      escolhas: [
        { t: "Dormir no A1: todos de roupa seca nos sacos de dormir, comida quente, vigiar quem estava com frio e avisar pelo rádio/celular a equipe de apoio. Se ela não melhorar em uma hora, chamar o resgate.", pts: 10, vai: "fim_calc",
          fb: "A noite é longa, com a barraca balançando no vento. De manhã, o céu está limpo e todos acordam bem." },
        { t: "Descer hoje mesmo: o carro está lá embaixo e em casa todo mundo se recupera melhor.", pts: 3, ef: { saude: -25 }, flag: "desceu", vai: "fim_calc",
          fb: "A descida vira uma luta de quatro horas e meia, no escuro, debaixo de chuva. O Chico cai e torce o pulso." },
      ] },

    /* ================= RAMO: PERDIDOS ================= */
    perdido: { nome: "Fora da trilha",
      texto: `Vinte minutos depois, não tem mais trilha nenhuma. Vocês estão numa encosta íngreme de mato fechado, com bambus e pedras soltas, molhados e desorientados. Lá embaixo, dá para ouvir o barulho de água correndo.

      O Henrique diz que leu que, quando se está perdido, é só seguir a água morro abaixo que ela sempre leva a algum lugar habitado.`,
      licao: "Perdido: S.T.O.P. (Sente, Pense, Observe, Planeje). Volte pelo caminho por onde veio até o último ponto conhecido. Na Serra do Mar, 'seguir a água' é um mito perigoso: os rios descem por cânions e cachoeiras e são a causa de muitas mortes de trilheiros perdidos.",
      escolhas: [
        { t: "Parar, acalmar todo mundo e voltar subindo pelo mesmo caminho até o último ponto conhecido, usando o GPS e o rastro de mato amassado.", pts: 10, ef: { tempo: -25, moral: -10 }, vai: "frio",
          fb: "Uma hora de subida cansativa, mas vocês reencontram a trilha certa no ponto onde se separaram dela." },
        { t: "Seguir o barulho da água: o riacho deve descer até o vale, onde fica a fazenda.", pts: 0, ef: { saude: -20 }, vai: "riacho",
          fb: "Vocês chegam ao riacho e começam a descer pelas pedras." },
        { t: "Ficar parados ali mesmo, montar um abrigo e chamar o resgate pelo rádio.", pts: 6, ef: { saude: -15, tempo: -30 }, flag: "parados", vai: "fim_resgate",
          fb: "O chefe Casara aciona o resgate. Vocês passam a noite agrupados sob a manta térmica." },
      ] },

    riacho: { nome: "A cachoeira",
      texto: `O riacho desce rápido entre pedras grandes e lisas. Depois de meia hora descendo, ele termina num degrau: uma cachoeira de uns 15 metros, com paredes verticais dos dois lados. Não dá para ver o fim lá embaixo por causa da neblina. Está escurecendo.

      O Chico acha que dá para descer pela lateral, segurando nas raízes.`,
      licao: "Diante de uma cachoeira ou paredão, a única decisão segura é não descer. Volte ou pare num lugar plano e seguro, longe da água, e espere o resgate. Pedra molhada, raízes e neblina causam a maior parte das quedas fatais em trilha.",
      escolhas: [
        { t: "Não descer. Subir até um lugar plano longe da água, montar abrigo, manter o grupo junto e chamar o resgate pelo rádio.", pts: 10, vai: "fim_resgate",
          fb: "Vocês passam a noite encolhidos e tremendo, apitando de tempos em tempos." },
        { t: "Descer com cuidado pela lateral, um de cada vez, testando cada raiz.", pts: 0, vai: "fim_tragico" },
      ] },

    fim_calc: { nome: "Fim", rota: s => s.saude >= 70 && !s.flags.desceu ? "fim_bom" : "fim_medio" },

    /* ================= FINAIS ================= */
    fim_bom: { fim: true, tipo: "bom", titulo: "O cume que vale a pena",
      texto: `Na manhã seguinte, vocês descem com sol. Na fazenda, outros montanhistas contam que, na mesma tarde, um grupo precisou de resgate aéreo no Pico por causa da neblina.

      A Heloísa diz que foi a experiência mais difícil da vida dela e que quer voltar. O chefe Casara escreve no relatório da atividade: "Equipe tomou decisões maduras sob pressão." A Akemi, que já tem a Lis de Ouro e o Cruzeiro do Sul, comenta que essa história vai para o relatório da insígnia dela.` },
    fim_medio: { fim: true, tipo: "medio", titulo: "Voltaram, mas a montanha cobrou",
      texto: s => `Todo mundo volta para casa${s.flags.desceu ? ", mas a descida noturna na chuva deixou o Chico com o pulso imobilizado" : ""}${s.flags.machucado ? ". O joelho do Henrique precisou de pontos" : ""}${s.flags.piorou || s.flags.leve ? ". A Heloísa passou a noite com tremores e precisou ser avaliada no hospital" : ""}${s.flags.cordaMao ? ". E ninguém esquece o tranco da corda nos grampos" : ""}.

      O chefe Casara reúne a equipe e repassa cada decisão do dia. O cume foi bonito por cinco minutos. O resto foi sorte.` },
    fim_resgate: { fim: true, tipo: "ruim", titulo: "Resgate aéreo",
      texto: `O helicóptero do batalhão de operações aéreas só consegue voar na manhã seguinte, quando a neblina abre. Uma equipe de bombeiros chega antes, a pé, guiada pelos apitos e pelo rádio.

      Todos são retirados com hipotermia leve e arranhões. Vivos. Mas a operação mobilizou dezenas de pessoas, e o relatório aponta onde tudo começou: a saída da trilha.` },
    fim_heloisa: { fim: true, tipo: "ruim", titulo: "A Heloísa estava sozinha",
      texto: s => `A Heloísa é encontrada ${s.flags.cumeAntes ? "só ao anoitecer, pelos bombeiros, depois que vocês desceram do cume. Ela tinha" : "por vocês na segunda bifurcação. Ela tinha"} pegado a trilha errada e, quando percebeu, fez o certo: parou e apitou.

      ${s.flags.cumeAntes ? "Ela passa a noite no hospital com hipotermia moderada. Na volta, ninguém fala sobre a foto do cume." : "Ela está assustada e com frio, mas bem. O grupo desce junto e ninguém sobe ao cume nesse dia."}

      Mandar alguém de volta sozinho na montanha nunca é uma opção, por mais simples que pareça o caminho.` },
    fim_tragico: { fim: true, tipo: "tragico", titulo: "A queda",
      texto: `A raiz em que o Henrique se segurava se solta da terra molhada. Ele cai os 15 metros da cachoeira. Quando os bombeiros chegam, na manhã seguinte, não há mais nada a fazer.

      Quase todas as mortes de trilheiros perdidos na Serra do Mar seguem o mesmo roteiro: perder a trilha, seguir a água e tentar descer uma cachoeira. Jogue de novo e escolha voltar.` },
  },
};
