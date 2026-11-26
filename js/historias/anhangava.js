window.HISTORIAS = window.HISTORIAS || {};
window.HISTORIAS.anhangava = {
  id: "anhangava", titulo: "Acampamento no Anhangava", inicio: "chegada",
  nos: {
    chegada: { nome: "Onde montar as barracas",
      texto: `Sexta-feira, 18h. A Tropa Sênior Anhangava chega para o acampamento de fim de semana numa área de camping na base do Morro do Anhangava, em Quatro Barras. Vieram a patrulha Olimpo (Akemi, Laura, Heloísa, Bia e Arthur) e a patrulha Caratuva (Chico, Henrique, João, Júlia e Guinever, que aparece de vez em quando). A Guinever avisou que chega no sábado de manhã.

      O chefe Júnior te chama: "Você é o monitor de serviço deste fim de semana. Escolhe onde as patrulhas vão montar as barracas e me avisa." Tem três opções de lugar:

      Um gramado plano e fofinho bem na parte mais baixa do terreno, ao lado do riacho. Uma área plana um pouco mais alta, a uns 70 metros do riacho, perto de um eucalipto enorme com um galho grosso e seco pendurado. Ou uma área plana, também mais alta, entre arbustos baixos, um pouco mais longe dos banheiros.`,
      licao: "Lugar de barraca: plano, um pouco mais alto (a água da chuva escorre para o ponto mais baixo), a pelo menos 60 metros de rios e longe de árvores com galhos secos pendurados, que podem cair com o vento.",
      escolhas: [
        { t: "A área mais alta entre os arbustos, mesmo sendo mais longe dos banheiros.", pts: 10, vai: "fogo",
          fb: "O Henrique reclama da caminhada até o banheiro, mas as barracas ficam bem montadas e o chefe Júnior aprova com um aceno." },
        { t: "A área alta perto do eucalipto: é plana e a árvore dá sombra de manhã.", pts: 3, flag: "galho", vai: "fogo",
          fb: "As barracas ficam bonitas debaixo do eucalipto. O chefe Casara olha para cima, franze a testa, mas não diz nada." },
        { t: "O gramado perto do riacho: é o lugar mais confortável e tem água pertinho.", pts: 2, flag: "alaga", vai: "fogo",
          fb: "O gramado é tão macio que a Bia diz que nem precisa de isolante." },
      ] },

    fogo: { nome: "O fogo da janta",
      texto: `Hora de fazer a janta. O Chico, que tem a Lis de Ouro e o Cruzeiro do Sul, já está empolgado juntando gravetos para acender um fogo. O mato em volta está seco: não chove há duas semanas e venta um pouco.

      O regulamento do camping, num papel plastificado na entrada, diz que fogueira só é permitida nos fogões de tijolo marcados. Tem um desses fogões a uns 100 metros. As patrulhas também trouxeram um fogareiro a gás.`,
      licao: "Respeite as regras do lugar e o tempo: mato seco e vento são a receita de um incêndio. O fogareiro é o mais seguro e o de menor impacto. Fogo, só em local autorizado, com área limpa em volta e água por perto.",
      escolhas: [
        { t: "Cozinhar no fogareiro ao lado das barracas e, se quiserem fogueira depois, usar o fogão de tijolo com um balde de água do lado.", pts: 10, vai: "corte",
          fb: "A janta sai rápida. Mais tarde, a tropa faz uma fogueirinha no fogão de tijolo, com o balde ao lado." },
        { t: "Deixar o Chico fazer o fogo perto das barracas, mas limpando bem um círculo de 1 metro em volta e cercando com pedras.", pts: 4, flag: "fagulha", vai: "corte",
          fb: "O fogo fica bonito. De vez em quando, o vento leva uma fagulha para o mato seco, e o Arthur pisa em cima." },
        { t: "Fazer o fogo no fogão de tijolo e levar as panelas até lá.", pts: 7, vai: "corte",
          fb: "Funciona, mas dá trabalho carregar tudo 100 metros no escuro. Vocês esqueceram o balde de água." },
      ] },

    corte: { nome: "A faca da Heloísa",
      texto: s => `${s.flags.fagulha ? "Enquanto vocês apagam uma fagulha no mato, " : "Enquanto a janta é preparada, "}a Heloísa, que entrou no escotismo há menos de dois anos, corta a cebola segurando-a na mão e cortando em direção ao dedo. A faca escorrega e faz um corte fundo na ponta do dedo. Sangra bastante.

      A Laura corre para pegar o kit de primeiros socorros. O João lembra que a avó dele sempre colocava pó de café em corte para parar o sangue. A Júlia sugere passar álcool para não infeccionar.`,
      licao: "Sangramento: pressão direta com gaze limpa por alguns minutos e elevar a mão acima do coração. Depois, lavar com água limpa e cobrir com curativo. Pó de café, açúcar ou terra contaminam o ferimento. Álcool direto no corte machuca o tecido. Torniquete é só para hemorragias gravíssimas em braço ou perna.",
      escolhas: [
        { t: "Fazer pressão com gaze limpa e levantar a mão dela. Quando parar, lavar com água limpa e fazer o curativo.", pts: 10, vai: "noite",
          fb: "Em uns cinco minutos o sangramento para. A Laura faz um curativo caprichado. Depois, a Akemi ensina a Heloísa a cortar com a faca apontando para fora." },
        { t: "Colocar pó de café para estancar, como a avó do João faz.", pts: 2, ef: { saude: -10 }, flag: "infeccao", vai: "noite",
          fb: "O sangue para, mas o corte fica cheio de pó. Limpar depois vai doer muito mais." },
        { t: "Lavar com bastante álcool e enrolar bem apertado com esparadrapo.", pts: 4, ef: { saude: -5 }, vai: "noite",
          fb: "A Heloísa grita com o álcool. O esparadrapo, apertado demais, deixa a ponta do dedo roxa até que a chefe Adriana manda afrouxar." },
      ] },

    noite: { nome: "A comida e os bichos",
      rota: s => s.flags.alaga ? "chuva" : "comida" },

    chuva: { nome: "Chuva de madrugada",
      texto: `Às 2h da manhã, começa uma chuva forte que ninguém esperava. Em meia hora, o riacho sobe e o gramado baixo, onde estão as barracas, vira uma poça. A água começa a entrar por baixo da barraca da Olimpo. A Bia, que acabou de subir para a tropa sênior, acorda assustada com o saco de dormir molhado.`,
      licao: "Se o lugar começar a alagar, a prioridade é tirar as pessoas e manter todos secos e aquecidos, não salvar o equipamento. Acorde todos, leve-os para um lugar coberto e seco e avise a chefia. As barracas podem ser mudadas de lugar depois.",
      escolhas: [
        { t: "Acordar todos, avisar o chefe Júnior e levar a tropa com os sacos de dormir para o quiosque coberto. As barracas ficam para depois.", pts: 10, ef: { moral: -10 }, vai: "comida",
          fb: "Às 2h40, a tropa inteira está no quiosque, enrolada nos sacos de dormir e rindo da situação. O chefe Casara aparece com chá quente." },
        { t: "Cavar uma valeta em volta da barraca para desviar a água.", pts: 3, ef: { saude: -15, moral: -15 }, vai: "comida",
          fb: "Vocês ficam uma hora cavando debaixo de chuva. A água continua entrando. No fim, todos estão encharcados, e a Bia tremendo." },
        { t: "Mandar todos ficarem em cima dos isolantes e esperar a chuva passar.", pts: 2, ef: { saude: -20, moral: -20 }, vai: "comida",
          fb: "A chuva não passa. Às 5h, as duas barracas estão com dois dedos de água. Ninguém dormiu." },
      ] },

    comida: { nome: "A comida e os bichos",
      texto: s => `Sábado de manhã. ${s.flags.alaga ? "Depois da noite agitada, as barracas foram para a área alta. " : ""}A Guinever chegou cedo, trazendo pão caseiro. Ao organizar a cozinha, você percebe que, na noite passada, o João deixou um pacote de bolacha e um pote de doce de leite aberto dentro da barraca da Caratuva. De manhã, havia pegadas pequenas em volta e um rasgo na lona.

      O chefe Andrei diz que deve ter sido um gambá ou um quati, que são comuns por ali.`,
      licao: "Comida dentro da barraca atrai animais, que rasgam a lona e podem morder. Guarde a comida bem fechada, longe das barracas (numa caixa ou pendurada) e recolha o lixo. Nunca alimente animais silvestres: eles se acostumam e ficam agressivos.",
      escolhas: [
        { t: "Combinar uma regra para o resto do acampamento: toda comida fica fechada numa caixa na cozinha e o lixo é recolhido antes de dormir.", pts: 10, vai: "escalada",
          fb: "O João faz cara feia, mas o Chico ajuda a organizar a caixa. Nenhum bicho aparece de novo." },
        { t: "Deixar um pouco de comida longe das barracas, para os bichos comerem lá e não virem até vocês.", pts: 1, flag: "bichos", vai: "escalada",
          fb: "À noite, os quatis aparecem para a comida... e depois vão procurar mais nas barracas." },
        { t: "Pedir para cada um cuidar da própria comida como achar melhor.", pts: 4, flag: "bichos", vai: "escalada",
          fb: "Cada um faz de um jeito. Algumas mochilas continuam com bolacha dentro." },
      ] },

    escalada: { nome: "Verificação na escalada",
      texto: s => `${s.flags.galho ? "Antes da atividade, você ouve um estalo: o galho seco do eucalipto cai em cima da barraca da Olimpo, que estava vazia. A lona rasga e uma vareta quebra. Por sorte, ninguém estava dentro. " : ""}À tarde, o chefe Andrei leva a tropa para uma via de escalada fácil no Anhangava. Ele confere a ancoragem lá em cima e pede que cada dupla faça a verificação do parceiro antes de subir.

      Sua dupla é o Arthur, que acabou de fazer 15 anos. Ele já está amarrado e diz: "Já conferi, tá tudo certo." Olhando rápido, você vê o nó de oito na cadeirinha, mas ele parece meio diferente: a ponta que sobra está bem curtinha.`,
      licao: "A verificação do parceiro é obrigatória, mesmo com gente experiente: conferir nó (oito duplo completo, com sobra de pelo menos um palmo e arremate), fivelas da cadeirinha, mosquetão travado e freio montado do jeito certo. Muitos acidentes acontecem por um nó não terminado.",
      escolhas: [
        { t: "Fazer a verificação completa mesmo assim: conferir o nó de oito, a sobra da corda, as fivelas da cadeirinha e o mosquetão do freio.", pts: 10, vai: "jogo",
          fb: "Você nota que o oito não estava completo: a corda tinha voltado só até a metade. O Arthur refaz o nó, fica vermelho e agradece." },
        { t: "Confiar no Arthur. Ele tem a Lis de Ouro e disse que conferiu.", pts: 0, ef: { saude: -40, moral: -30 }, flag: "queda", vai: "jogo",
          fb: "Três metros acima, o Arthur escorrega. O nó incompleto desliza e se desfaz. Ele cai no chão de costas." },
        { t: "Pedir para o chefe Andrei conferir, porque ele é o responsável.", pts: 6, vai: "jogo",
          fb: "O chefe Andrei acha o erro e refaz o nó, mas diz: 'A verificação do parceiro é sua também. Eu não vou estar sempre aqui.'" },
      ] },

    jogo: { nome: "O jogo noturno",
      rota: s => s.flags.queda ? "acidente" : "jogo_noite" },

    acidente: { nome: "A queda do Arthur",
      texto: `O Arthur está no chão, consciente, gemendo. Diz que está com dor nas costas e formigamento nas pernas. A tropa corre na direção dele, e o Henrique já está tentando levantá-lo pelos braços para ver se ele consegue ficar de pé.`,
      licao: "Queda de altura com dor nas costas ou formigamento: suspeita de lesão na coluna. Não mova a vítima. Estabilize a cabeça na posição em que ela está, mantenha-a aquecida e acione o resgate (193) imediatamente.",
      escolhas: [
        { t: "Gritar para ninguém mexer nele, segurar a cabeça dele parada, cobri-lo com um casaco e pedir para ligarem para o 193.", pts: 10, vai: "fim_acidente" },
        { t: "Ajudar o Henrique a sentá-lo com cuidado, para ver se ele consegue respirar melhor.", pts: 1, ef: { saude: -30 }, flag: "moveu", vai: "fim_acidente" },
      ] },

    jogo_noite: { nome: "O jogo noturno",
      texto: s => `${s.flags.bichos ? "Durante a noite, um quati rouba um pacote de macarrão da mochila do Henrique e morde a mão dele quando ele tenta pegar de volta. A chefe Adriana limpa a mordida e diz que ele vai precisar ir ao posto de saúde por causa da raiva. " : ""}Sábado à noite tem jogo noturno com lanternas na mata em volta do camping. Na hora de voltar, você faz a contagem: está faltando a Júlia. A dupla dela era a Guinever, que diz que se separou dela "uns dez minutos atrás, perto da trilha do morro". A Akemi sugere que todo mundo se espalhe pela mata gritando o nome dela.`,
      licao: "Alguém sumiu: não crie mais pessoas perdidas. Avise a chefia imediatamente, mantenha a tropa reunida num ponto fixo, use sinais sonoros (3 apitos = socorro) e deixe a busca organizada para os chefes, em duplas e com área definida. Quem está perdido deve ficar parado e apitar.",
      escolhas: [
        { t: "Avisar o chefe Júnior na hora, manter a tropa reunida e com a luz acesa no ponto de encontro e dar três apitos longos de tempos em tempos.", pts: 10, vai: "fim",
          fb: "Os chefes organizam a busca em duplas. Em 15 minutos, a Júlia responde com três apitos: ela tinha ficado parada ao lado de uma árvore quando percebeu que estava perdida, como aprendeu." },
        { t: "Seguir a ideia da Akemi: todos se espalham pela mata chamando a Júlia.", pts: 2, ef: { moral: -20 }, flag: "maisPerdidos", vai: "fim",
          fb: "A Júlia é encontrada, mas agora são o João e a Bia que não voltaram. A busca dura mais uma hora." },
        { t: "Ir você e a Guinever até o lugar onde as duas se separaram, sem avisar ninguém para não assustar a tropa.", pts: 4, flag: "semAvisar", vai: "fim",
          fb: "Vocês encontram a Júlia. Mas, quando voltam, o chefe Júnior está pálido: ele percebeu que três pessoas tinham sumido." },
      ] },

    fim: { nome: "Fim", rota: s => s.saude >= 80 && s.moral >= 60 ? "fim_bom" : "fim_medio" },

    fim_bom: { fim: true, tipo: "bom", titulo: "Um monitor de serviço de respeito",
      texto: `Domingo à tarde, a tropa desmonta o acampamento e deixa a área mais limpa do que encontrou. O chefe Júnior reúne todo mundo e diz que foi um dos acampamentos mais tranquilos do ano.

      A Bia comenta que aprendeu mais neste fim de semana do que em um ano de tropa escoteira. Na volta, o Chico já está planejando o próximo.` },
    fim_medio: { fim: true, tipo: "medio", titulo: "Voltaram todos, mas com histórias",
      texto: s => `O acampamento termina com todo mundo inteiro${s.flags.infeccao ? ", mas o dedo da Heloísa infecciona e ela precisa tomar antibiótico" : ""}${s.flags.bichos ? ", o Henrique tem que tomar as vacinas antirrábicas por causa da mordida do quati" : ""}${s.flags.galho ? ", e a patrulha Olimpo volta para casa com uma barraca rasgada (e o susto de saber que podiam estar dentro dela)" : ""}${s.flags.maisPerdidos || s.flags.semAvisar ? ". Na reunião de domingo, os chefes têm uma conversa séria sobre o jogo noturno" : ""}.

      Nada grave, mas um bom monitor de serviço evita esses problemas antes que eles aconteçam.` },
    fim_acidente: { fim: true, tipo: "ruim", titulo: "A tarde em que a tropa parou",
      texto: s => s.flags.moveu
        ? `O resgate chega e leva o Arthur. Ele teve uma fratura numa vértebra, e ao ser movido de forma errada a lesão piorou. Ele precisa de cirurgia e passa meses em recuperação, com risco de sequelas.

        Tudo começou com uma verificação que levaria trinta segundos. E piorou quando ele foi levantado sem necessidade.`
        : `O resgate chega e leva o Arthur numa prancha, com a coluna imobilizada. Ele teve uma fratura numa vértebra, mas como ninguém o moveu, não houve lesão na medula. Depois de meses de colete, ele volta a escalar.

        Você agiu certo depois da queda. Mas a queda nunca deveria ter acontecido: era só conferir o nó.` },
  },
};
