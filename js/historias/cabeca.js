window.HISTORIAS = window.HISTORIAS || {};
window.HISTORIAS.cabeca = {
  id: "cabeca", titulo: "Cabeça d'água no Regional", inicio: "sinais",
  nos: {
    sinais: { nome: "Céu estrelado, rio estranho",
      texto: `Acampamento Regional, num sítio às margens de um rio, num vale perto da serra. São quase 300 escoteiros de vários grupos. A Tropa Sênior Anhangava está na equipe de serviço, e hoje à noite você faz a ronda das 21h às 23h com o Henrique. A chefe Adriana está na coordenação, com rádio.

      O céu sobre o acampamento está limpo e cheio de estrelas. Mas lá para o lado da serra, rio acima, o horizonte pisca com relâmpagos, sem som de trovão. Na ponte de madeira que dá acesso à área baixa, você percebe que o rio, transparente à tarde, está meio turvo. Passam folhas e alguns gravetos. O barulho da água parece um pouco mais alto, mas pode ser impressão.

      Na área baixa, perto da margem, dormem seis tropas escoteiras: mais de cem jovens de 11 a 14 anos.`,
      licao: "Cabeça d'água acontece quando chove forte rio acima, mesmo com céu limpo onde você está. Água turva, galhos, folhas e barulho aumentando são os sinais de alerta. Quem vê os sinais avisa na hora quem tem autoridade para decidir, descrevendo o que viu. Esperar ter certeza é perder o tempo que salva vidas.",
      escolhas: [
        { t: "Chamar a chefe Adriana pelo rádio agora, descrever os sinais e continuar observando o nível.", pts: 10, vai: "decisao",
          fb: "A chefe Adriana responde em segundos: 'Entendido. Fica aí na ponte e me passa o nível a cada dois minutos.'" },
        { t: "Fincar uma vareta na margem marcando o nível e observar dez minutos, para avisar com dados concretos.", pts: 5, ef: { tempo: -20 }, flag: "demora", vai: "decisao",
          fb: "Em dez minutos, a água sobe quatro dedos na vareta. Agora você tem dados, mas não tem mais aqueles dez minutos." },
        { t: "Acordar as tropas da área baixa você mesmo, com o Henrique, para ganhar tempo.", pts: 4, flag: "semCoordenacao", vai: "decisao",
          fb: "Vocês batem nas barracas mais próximas. Chefes de outros grupos saem irritados, sem entender por que dois seniores estão mandando acordar todo mundo." },
        { t: "Anotar no caderno da ronda e passar para a próxima dupla. Não está chovendo aqui.", pts: 0, flag: "ignorou", vai: "onda" },
      ] },

    decisao: { nome: "A recomendação",
      texto: s => `${s.flags.semCoordenacao ? "A chefe Adriana chega correndo, chamada pelos chefes irritados. Você explica os sinais. " : ""}A chefe Adriana chega à ponte com o chefe Júnior. A água subiu um palmo desde que você notou. O barulho agora é claramente mais forte, e um galho grande bate nos pilares da ponte.

      Ela olha para você: "Você e o Henrique estão aqui desde o começo. Evacuar mais de cem crianças no escuro também tem risco: tropeço, pânico, criança que some. O que vocês recomendam?"`,
      licao: "Em cabeça d'água, a área baixa inteira deve ser evacuada de uma vez, de forma organizada: cada tropa com seus chefes, lanternas, contagem na saída e na chegada a um ponto alto definido. Sirene e correria geram pânico e crianças perdidas. Evacuar só a 'primeira fileira' subestima a velocidade com que a água sobe.",
      escolhas: [
        { t: "Evacuar toda a área baixa agora, tropa por tropa, com os chefes de cada uma levando seus jovens para o campo alto.", pts: 10, vai: "contagem",
          fb: "O chefe Júnior chama os chefes de tropa pelo rádio. Em minutos, filas de lanternas sobem a encosta." },
        { t: "Evacuar primeiro as barracas mais perto da margem e reavaliar o resto em quinze minutos.", pts: 4, flag: "parcial", vai: "contagem",
          fb: "As primeiras tropas sobem. Doze minutos depois, a água entra nas barracas da segunda fileira, e a evacuação vira correria." },
        { t: "Acionar o apito geral de emergência para todos subirem o mais rápido possível.", pts: 3, flag: "panico", vai: "contagem",
          fb: "O apito acorda todo mundo de uma vez. Crianças saem correndo de pijama, descalças, em todas as direções." },
        { t: "Observar mais quinze minutos para não acordar todo mundo por um alarme falso.", pts: 0, vai: "onda" },
      ] },

    contagem: { nome: "Falta uma",
      texto: s => `Campo alto, 22h10. A chuva da serra chegou e agora chove forte também aqui. Lá embaixo, dá para ouvir o rio rugindo. ${s.flags.panico ? "A contagem é um caos: crianças misturadas, chefes gritando nomes. " : ""}

      A Tropa Anhangava se conta: falta a Júlia. A Guinever diz que ela foi ao banheiro uns vinte minutos antes do alarme. O banheiro é uma construção de alvenaria na área baixa, a uns 30 metros da margem. Entre o campo alto e o banheiro, uma valeta que de dia estava seca agora tem água correndo.

      O chefe Andrei está com você, com uma corda de 30 metros.`,
      licao: "Antes de buscar alguém, avise a coordenação (para não virar mais um desaparecido) e vá com uma dupla capaz, por um caminho que não cruze água em movimento. Quem fica não sai procurando por conta própria.",
      escolhas: [
        { t: "Avisar a coordenação e ir com o chefe Andrei e a corda, contornando pela encosta para não cruzar a valeta.", pts: 10, ef: { tempo: -10 }, vai: "banheiro",
          fb: "O caminho pela encosta é mais longo, enlameado e escuro, mas vocês chegam sem entrar na água." },
        { t: "Ir com o chefe Andrei pelo caminho mais curto, cruzando a valeta, que ainda está rasa.", pts: 4, ef: { saude: -15 }, flag: "valeta", vai: "banheiro",
          fb: "A água bate na canela, mas puxa muito mais do que parece. O chefe Andrei escorrega e você o segura pelo braço." },
        { t: "Ficar com a tropa e confiar que a Júlia vai ficar no banheiro, que é de alvenaria.", pts: 5, ef: { tempo: -20 }, flag: "esperou", vai: "banheiro",
          fb: "Vinte minutos depois, a Júlia ainda não apareceu. Você e o chefe Andrei acabam indo, com a água mais alta." },
        { t: "Organizar uma busca com os seniores em duplas, para cobrir mais terreno rápido.", pts: 2, flag: "maisGente", vai: "banheiro",
          fb: "Quatro duplas descem no escuro. A coordenação perde a conta de quem está onde." },
      ] },

    banheiro: { nome: "A Júlia no banheiro",
      texto: s => `${s.flags.maisGente ? "O Chico e o João se separam da dupla deles e só aparecem no campo alto meia hora depois, encharcados. " : ""}Vocês chegam perto do banheiro. A água já cerca a construção e corre em volta dela ${s.flags.esperou ? "na altura da coxa" : "na altura do joelho"}, carregando galhos. A Júlia está na porta, com a lanterna, apavorada, a uns 12 metros de vocês. Atrás de você, uma árvore grossa, no seco.

      O rádio diz que os bombeiros foram acionados, mas a estrada tem trechos alagados e eles não têm previsão de chegada.`,
      licao: "Resgate em água: primeiro alcançar, depois jogar, e só em último caso entrar. Ancore a corda numa árvore ou num corpo firme, jogue a ponta para a vítima SEGURAR (nunca amarrar no corpo dela) e traga-a na diagonal, correnteza abaixo, como um pêndulo. Água em movimento acima do joelho derruba adultos.",
      escolhas: [
        { t: "O chefe Andrei ancora a corda na árvore, você joga a ponta e a Júlia vem segurando, na diagonal da correnteza.", pts: 10, vai: "triagem",
          fb: "Ela perde o pé no meio, mas não solta a corda. O pêndulo a traz até a margem. Ela está gelada, mas inteira." },
        { t: "Jogar a corda e pedir para ela amarrar na cintura, para não soltar caso perca o equilíbrio.", pts: 1, flag: "amarrou", vai: "triagem",
          fb: "No meio da correnteza, ela tropeça. A corda presa à cintura a puxa para baixo da água. Vocês soltam a corda da árvore e ela é arrastada uns metros até conseguir agarrar um arbusto." },
        { t: "Você e o chefe Andrei entram de braços dados, de frente para a correnteza, e a trazem entre vocês.", pts: 4, ef: { saude: -20 }, flag: "entraram", vai: "triagem",
          fb: "Funciona, mas por pouco. Na volta, os três caem e são levados uns metros até bater na árvore." },
        { t: "Orientá-la a ficar no banheiro, no ponto mais alto, e esperar os bombeiros.", pts: 5, ef: { tempo: -25 }, flag: "julhaEsperou", vai: "triagem",
          fb: "A água continua subindo. Uma hora depois, ela está em cima da pia, com água pela cintura, quando os bombeiros finalmente chegam com um bote." },
      ] },

    triagem: { nome: "O posto de primeiros socorros",
      texto: s => `23h. No galpão do campo alto, a chefe Adriana monta um posto de primeiros socorros e coloca você, a Akemi e o Chico lá. ${s.flags.amarrou || s.flags.entraram ? "A Júlia chega com hipotermia e arranhões. " : ""}Ao mesmo tempo, aparecem:

      Um escoteiro de 12 anos com crise de asma, chiando, falando só frases curtas. A bombinha dele ficou na barraca, na área alagada. Um menino com um corte na canela que sangra bastante, mas ele está calmo e conversando. E uns vinte escoteiros pequenos, molhados e tremendo, alguns chorando.`,
      licao: "Triagem: primeiro a respiração (via aérea), depois o sangramento, depois o frio. Delegue para atender tudo ao mesmo tempo: uma pessoa faz pressão no corte, outra organiza roupa seca para o grupo molhado. Na asma, a pessoa fica sentada e inclinada para a frente, com respiração calma, enquanto se chama o SAMU. Muitos protocolos aceitam usar a bombinha de salbutamol de outra pessoa numa emergência. Nunca volte a uma área alagada para buscar objetos.",
      escolhas: [
        { t: "Você cuida da asma e pede uma bombinha pelos chefes; o Chico faz pressão no corte; a Akemi seca e agasalha o grupo.", pts: 10, vai: "ponte",
          fb: "Uma escoteira de outro grupo tem uma bombinha de salbutamol. Com ela e a respiração guiada, a crise começa a ceder. O SAMU está a caminho." },
        { t: "Os três atendem primeiro o corte, que sangra mais, e depois os outros, um de cada vez, para não fazer nada errado.", pts: 3, ef: { saude: -15 }, flag: "asmaPiorou", vai: "ponte",
          fb: "Enquanto vocês cuidam do corte, o menino com asma começa a ficar com os lábios arroxeados." },
        { t: "O Chico vai buscar a bombinha na barraca, pelo caminho da encosta; você e a Akemi cuidam do resto.", pts: 1, flag: "chicoFoi", vai: "ponte",
          fb: "O Chico desce no escuro. A área das barracas virou um lago com correnteza." },
        { t: "Priorizar o grupo de vinte molhados: são mais pessoas em risco de hipotermia ao mesmo tempo.", pts: 4, flag: "asmaPiorou", vai: "ponte",
          fb: "Os vinte se aquecem. O menino com asma, sozinho num canto, piora." },
      ] },

    ponte: { nome: "A ponte da estrada",
      texto: s => `${s.flags.chicoFoi ? "O Chico volta 40 minutos depois, sem a bombinha, encharcado até o peito, tremendo. Disse que a água o derrubou duas vezes. " : ""}Meia-noite e meia. Um pai chegou de carro pelo outro lado do rio e liga para o chefe Júnior: a ponte de concreto da estrada de acesso tem uns dois palmos de água passando por cima, mas "dá para passar devagar, meu carro é alto". Ele se oferece para levar o menino com asma${s.flags.asmaPiorou ? ", que está pior," : ""} e outros dois pequenos com muito frio para o hospital da cidade.

      O SAMU ligou: a ambulância está parada do outro lado esperando a água baixar.`,
      licao: "Nunca atravesse ponte ou estrada alagada com correnteza, a pé ou de carro. Uns 30 cm de água em movimento fazem um carro flutuar e ser arrastado. E água escondendo a pista pode esconder que a ponte já foi danificada. A espera no campo alto, com aquecimento e monitoramento, é mais segura do que a travessia.",
      escolhas: [
        { t: "Recomendar que ninguém atravesse: manter todos no campo alto e o SAMU orientando por telefone até a água baixar.", pts: 10, vai: "recontagem",
          fb: "O pai fica irritado, mas espera do outro lado. Uma hora depois, um tronco enorme arranca a mureta da ponte." },
        { t: "Aceitar só pelo menino com asma: é uma emergência médica de verdade, e o pai conhece a estrada.", pts: 2, flag: "carro", vai: "recontagem",
          fb: "O carro desce até a ponte com o menino e o chefe Júnior junto." },
        { t: "Pedir para o pai esperar que um chefe atravesse a pé com a corda para testar a profundidade e a força da água.", pts: 1, ef: { saude: -20 }, flag: "chefePonte", vai: "recontagem",
          fb: "O chefe Andrei amarra a corda na cintura e dá três passos na ponte. A água o derruba na hora. Ele é puxado de volta com um ombro deslocado." },
      ] },

    recontagem: { nome: "A lista não fecha",
      rota: s => s.flags.carro ? "fim_ponte" : "recontagem2" },

    recontagem2: { nome: "A lista não fecha",
      texto: `Três da manhã. A chuva diminuiu. A chefe Adriana faz a contagem geral pela lista de inscrição: 298 inscritos. Os chefes de cada grupo somam 297 presentes no campo alto.

      Um dos chefes diz que deve ser o Tiago, de outro grupo, que "acho que foi embora com o pai no sábado à tarde". Ninguém tem certeza, e não existe registro de saída dele. O pai não atende o telefone a essa hora.`,
      licao: "Até que se prove o contrário, uma pessoa a menos na contagem está desaparecida. Confirme nome por nome, grupo por grupo, e informe os bombeiros imediatamente, mesmo que pareça um erro de lista. Por isso existe o registro de saída: ele economiza buscas e salva vidas.",
      escolhas: [
        { t: "Tratar como desaparecido: informar os bombeiros agora e fazer a chamada nominal, grupo por grupo.", pts: 10, vai: "fim_calc",
          fb: "A chamada nominal confirma: o Tiago não está. Os bombeiros, que acabaram de chegar, começam a procurar na margem com holofotes." },
        { t: "Fazer a chamada nominal, grupo por grupo, e só avisar os bombeiros se confirmar que ele não foi embora.", pts: 5, ef: { tempo: -20 }, flag: "tiagoTarde", vai: "fim_calc",
          fb: "A chamada leva 40 minutos. O Tiago não está. Só então os bombeiros são avisados." },
        { t: "Registrar como provável erro de lista e confirmar com o pai dele de manhã, quando ele atender.", pts: 0, flag: "tiagoManha", vai: "fim_calc",
          fb: "Às 7h, o pai atende: o Tiago não foi embora com ele." },
      ] },

    fim_calc: { nome: "Fim", rota: s => {
      if (s.flags.tiagoManha) return "fim_tiago";
      const graves = ["parcial", "panico", "amarrou", "entraram", "chicoFoi", "chefePonte", "maisGente", "valeta", "asmaPiorou", "tiagoTarde", "julhaEsperou", "demora", "semCoordenacao"].filter(f => s.flags[f]).length;
      return graves === 0 ? "fim_bom" : graves <= 2 ? "fim_medio" : "fim_ruim";
    } },

    /* ================= RAMO: A ONDA ================= */
    onda: { nome: "A onda",
      texto: `Um ronco grave vem do escuro, rio acima, como um caminhão. Em menos de um minuto, a água sobe meio metro de uma vez: uma parede marrom de lama, galhos e troncos. Ela invade a área baixa e entra nas barracas. Gritos por todos os lados. Lanternas balançando. Barracas sendo arrastadas.

      Você está no barranco, no seco, com o Henrique e uma lanterna forte. Na sua frente, crianças saem das barracas com água pela cintura, sem saber para onde ir.`,
      licao: "No caos, quem está no seco é mais útil guiando do que entrando na água. Uma luz forte apontada para o caminho seguro e uma voz firme repetindo 'venham para a luz' orientam dezenas de pessoas ao mesmo tempo. Entrar na enchente para salvar uma pessoa costuma criar mais uma vítima.",
      escolhas: [
        { t: "Ficar no barranco iluminando a subida e gritando sem parar 'venham para a luz', enquanto o Henrique chama a coordenação.", pts: 10, vai: "fim_onda",
          fb: "As crianças seguem a luz. Uma a uma, elas sobem o barranco, puxadas pela mão." },
        { t: "Descer para a água e ajudar a tirar as crianças das barracas mais próximas.", pts: 3, ef: { saude: -30 }, flag: "entrouOnda", vai: "fim_onda",
          fb: "Você consegue tirar duas crianças. Na terceira barraca, a correnteza te derruba e você só para ao bater num tronco, com a lanterna perdida." },
        { t: "Correr até a coordenação para buscar mais adultos e lanternas.", pts: 2, flag: "correu", vai: "fim_onda",
          fb: "Quando você volta com os chefes, cinco minutos depois, a área baixa está um caos completo e sem nenhuma luz guiando ninguém." },
      ] },

    /* ================= FINAIS ================= */
    fim_bom: { fim: true, tipo: "bom", titulo: "A noite em que ninguém se perdeu",
      texto: `Às 4h20, os bombeiros encontram o Tiago a uns 400 metros rio abaixo, agarrado a uma árvore numa ilhota que se formou, com hipotermia, mas consciente. Ele tinha ido buscar uma coisa na barraca antes de subir e foi pego pela água.

      De manhã, a área baixa é um campo de lama, barracas rasgadas e mochilas espalhadas. Mas a lista fecha: 298 de 298. O comandante dos bombeiros pede para conversar com a dupla da ronda das 21h. Meses depois, o relatório do Regional vira material de treinamento para outros acampamentos.` },
    fim_medio: { fim: true, tipo: "medio", titulo: "Todos vivos, mas por pouco",
      texto: s => `O Tiago é encontrado ${s.flags.tiagoTarde ? "às 5h40, depois de horas agarrado a uma árvore, com hipotermia moderada. Mais meia hora e talvez não tivesse resistido" : "de madrugada, agarrado a uma árvore rio abaixo, com hipotermia"}.

      ${s.flags.asmaPiorou ? "O menino com asma precisou ficar internado. " : ""}${s.flags.chicoFoi ? "O Chico passou o dia seguinte com febre e um corte fundo na perna. " : ""}${s.flags.chefePonte ? "O chefe Andrei vai ficar com o braço imobilizado por semanas. " : ""}${s.flags.panico || s.flags.parcial ? "Na correria da evacuação, três crianças se machucaram e uma passou uma hora perdida no mato. " : ""}Ninguém morreu. Mas na reunião de avaliação, cada atraso e cada improviso daquela noite é discutido em detalhes.` },
    fim_ruim: { fim: true, tipo: "ruim", titulo: "Uma noite de erros em cadeia",
      texto: s => `O dia amanhece com seis jovens no hospital: hipotermia, cortes, um braço quebrado na correria. ${s.flags.amarrou ? "A Júlia engoliu muita água quando a corda a puxou para baixo e passou a noite em observação. " : ""}${s.flags.tiagoTarde ? "O Tiago foi encontrado só ao amanhecer, com hipotermia grave, e foi levado de helicóptero. " : ""}

      Cada decisão parecia razoável no momento. Juntas, elas transformaram uma evacuação possível numa noite que ninguém vai esquecer. Jogue de novo: essa história não perdoa.` },
    fim_tiago: { fim: true, tipo: "tragico", titulo: "O nome que faltava",
      texto: `Os bombeiros começam a busca só às 7h. Encontram o Tiago às 10h, rio abaixo. Ele tinha voltado à barraca para buscar o celular e foi pego pela água. Passou a noite agarrado a uma árvore, mas não resistiu ao frio antes do amanhecer.

      A busca poderia ter começado às 3h. Uma lista que não fecha não é um erro de papel até que alguém prove isso. É uma pessoa desaparecida.` },
    fim_ponte: { fim: true, tipo: "tragico", titulo: "A ponte",
      texto: `No meio da ponte, a água empurra a lateral do carro. As rodas perdem o contato com o concreto. Em segundos, o carro desliza para fora da pista e é levado pela correnteza.

      O chefe Júnior consegue sair pela janela com o menino e os dois são resgatados agarrados a uma árvore. O pai não é encontrado com vida. A ambulância estava a 200 metros, esperando.

      Carro em água corrente é uma das maiores causas de morte em enchentes. Uma emergência médica não muda a física da água.` },
    fim_onda: { fim: true, tipo: "tragico", titulo: "Ninguém avisou a tempo",
      texto: s => `Os bombeiros trabalham a noite toda. Ao amanhecer, ${s.flags.entrouOnda ? "você está no hospital com costelas quebradas, e " : ""}${s.flags.correu ? "o caos sem uma luz guiando as crianças fez com que muitas se espalhassem rio abaixo, e " : ""}a contagem final mostra que duas crianças de 11 anos não sobreviveram. Dezenas foram para o hospital.

      O céu estava limpo, mas os relâmpagos na serra, a água turva e o barulho estavam avisando há quase uma hora. Cabeça d'água não espera ninguém ter certeza.` },
  },
};
