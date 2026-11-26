// Nós e amarras: passo a passo, usos e erros comuns. Fotos do Wikimedia Commons.
// Endereço da imagem gerado a partir do nome do arquivo (padrão do Commons).
(function () {
  // md5 mínimo para montar o caminho das miniaturas do Commons
  function md5(s) {
    function L(k, d) { return (k << d) | (k >>> (32 - d)); }
    function K(G, k) { const I = G & 2147483648, d = k & 2147483648, F = G & 1073741824, H = k & 1073741824, x = (G & 1073741823) + (k & 1073741823); if (F & H) return x ^ 2147483648 ^ I ^ d; if (F | H) return x & 1073741824 ? x ^ 3221225472 ^ I ^ d : x ^ 1073741824 ^ I ^ d; return x ^ I ^ d; }
    const r = (f) => (a, b, c, d, x, s, ac) => L(K(a, K(K(f(b, c, d), x), ac)), s) + b | 0;
    const FF = r((x, y, z) => (x & y) | (~x & z)), GG = r((x, y, z) => (x & z) | (y & ~z)), HH = r((x, y, z) => x ^ y ^ z), II = r((x, y, z) => y ^ (x | ~z));
    s = unescape(encodeURIComponent(s));
    const n = s.length, w = []; for (let i = 0; i < n; i++) w[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8);
    w[n >> 2] |= 0x80 << ((n % 4) * 8); const tot = (((n + 8) >> 6) + 1) * 16; w[tot - 2] = n * 8; for (let i = 0; i < tot; i++) w[i] |= 0;
    let a = 1732584193, b = -271733879, c = -1732584194, d = 271733878;
    const S = [[7, 12, 17, 22], [5, 9, 14, 20], [4, 11, 16, 23], [6, 10, 15, 21]], T = []; for (let i = 0; i < 64; i++) T[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) | 0;
    for (let k = 0; k < tot; k += 16) {
      const [A, B, C, D] = [a, b, c, d];
      for (let i = 0; i < 64; i++) {
        let f, g; const q = i >> 4;
        if (q === 0) { f = FF; g = i; } else if (q === 1) { f = GG; g = (5 * i + 1) % 16; } else if (q === 2) { f = HH; g = (3 * i + 5) % 16; } else { f = II; g = (7 * i) % 16; }
        const t = f(a, b, c, d, w[k + g], S[q][i % 4], T[i]); a = d; d = c; c = b; b = t;
      }
      a = a + A | 0; b = b + B | 0; c = c + C | 0; d = d + D | 0;
    }
    return [a, b, c, d].map(v => [0, 8, 16, 24].map(sh => ((v >>> sh) & 255).toString(16).padStart(2, "0")).join("")).join("");
  }
  window.commons = (nome, w = 500) => {
    const f = nome.replace(/ /g, "_"), h = md5(f), e = encodeURIComponent(f);
    return `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h.slice(0, 2)}/${e}/${w}px-${e}${/\.svg$/i.test(f) ? ".png" : ""}`;
  };
})();

window.NOS = [
  { id: "frade", nome: "Nó de Frade", en: "overhand knot", cat: "Básico", nivel: 1,
    fotos: ["Overhand knot WPK.jpg", "Pfadfinder überhand.jpg"],
    resumo: "O nó mais simples que existe e a base de vários outros. Serve como nó de bloqueio na ponta da corda.",
    lema: "Uma alça, a ponta passa por dentro, e pronto.",
    passos: [
      "Faça uma alça cruzando a ponta da corda por cima da parte fixa.",
      "Passe a ponta por dentro da alça, de trás para a frente.",
      "Puxe a ponta e a parte fixa para apertar.",
    ],
    usos: ["Impedir que a ponta da corda escape de um ilhós ou de uma polia", "Base do nó de pescador e de outros nós", "Arremate rápido para não desfiar a ponta"],
    erros: ["Apertado com força ou molhado, fica muito difícil de desfazer.", "Enfraquece bastante a corda: não serve para unir nem para segurar carga."],
    video: "como fazer nó de frade escoteiro" },

  { id: "direito", nome: "Nó Direito", en: "reef knot / square knot", cat: "Unir cordas", nivel: 1,
    fotos: ["Knoten Kreuzknoten.jpg", "Square knot.svg"],
    resumo: "O nó mais clássico do escotismo. Une duas pontas de corda da mesma espessura e é fácil de desfazer.",
    lema: "Esquerda sobre direita... direita sobre esquerda.",
    passos: [
      "Segure uma ponta em cada mão. Vamos chamar a da mão esquerda de ponta A e a da direita de ponta B.",
      "Cruze a ponta A por CIMA da ponta B e passe-a por baixo, dando uma volta, como o primeiro nó do cadarço. Agora a ponta A está apontando para a direita.",
      "Junte as pontas de novo. Agora cruze a ponta que está à DIREITA por cima da que está à esquerda e passe por baixo. O sentido é o contrário da primeira volta.",
      "Puxe as duas pontas e as duas partes fixas ao mesmo tempo para apertar. Confira: cada ponta sai do mesmo lado da sua parte fixa, formando dois 'U' entrelaçados, bem chato e simétrico.",
    ],
    usos: ["Amarrar a tipoia e as bandagens dos primeiros socorros (fica chato e não machuca)", "Unir duas cordas de mesma espessura em tarefas leves", "Fechar sacos, fardos e o lenço de pescoço"],
    erros: ["Fazer as duas voltas no mesmo sentido: vira o 'nó torto' (nó de vovó). Ele fica atravessado e escorrega.", "Usar para unir cordas de espessuras diferentes: escorrega. Para isso, use o nó de escota."],
    alerta: "Nunca use o nó direito para segurar o peso de uma pessoa: um puxão numa das pontas pode desfazê-lo de repente.",
    video: "como fazer nó direito escoteiro" },

  { id: "oito", nome: "Nó de Oito", en: "figure-eight knot", cat: "Básico", nivel: 1,
    fotos: ["EB1911 - Knot - Fig. 2 - Figure-of-Eight.jpg"],
    resumo: "Nó de bloqueio mais volumoso e fácil de desfazer que o de frade. Base do oito duplo da escalada.",
    lema: "Uma volta a mais que o frade: desenha um 8.",
    passos: [
      "Faça uma alça cruzando a ponta por cima da parte fixa.",
      "Leve a ponta por trás da parte fixa, dando a volta completa.",
      "Agora passe a ponta por dentro da alça, entrando pela frente.",
      "Aperte. Olhando de lado, o nó tem o formato de um número 8.",
    ],
    usos: ["Bloqueio na ponta da corda (não passa pelo freio no rapel nem pela polia)", "Base do oito duplo, o nó de encordoamento da escalada", "Fácil de desfazer mesmo depois de carregado"],
    erros: ["Parar na primeira volta: vira um nó de frade.", "Deixar a ponta curta demais: com carga, ela pode escapar."],
    video: "como fazer nó de oito" },

  { id: "escota", nome: "Nó de Escota", en: "sheet bend", cat: "Unir cordas", nivel: 2,
    fotos: ["Schotstek rechts.jpg", "Sheet Bend - ABoK 1431 - USCG.jpg"],
    resumo: "Une duas cordas de espessuras ou materiais diferentes, onde o nó direito escorregaria.",
    lema: "A grossa faz o U, a fina abraça e passa por baixo de si mesma.",
    passos: [
      "Com a corda mais GROSSA, dobre a ponta formando um U (um seio).",
      "Passe a ponta da corda FINA por dentro do U, de baixo para cima.",
      "Leve a ponta fina por trás de todo o U, abraçando os dois lados dele.",
      "Passe a ponta fina por baixo dela mesma (entre a fina e o U), sem entrar no U.",
      "Segure o U e puxe a corda fina para apertar. As duas pontas soltas devem ficar do mesmo lado do nó.",
    ],
    usos: ["Unir duas cordas de grossuras diferentes", "Prender uma corda num canto de lona ou toldo (usando o ilhós como 'U')", "Emendar cordas para varal ou para puxar algo"],
    erros: ["Pontas saindo em lados opostos: vira a 'escota canhota', que é bem mais fraca.", "Quando a diferença de espessura é grande, dê duas voltas em vez de uma (escota dobrada)."],
    video: "como fazer nó de escota" },

  { id: "laisdeguia", nome: "Lais de Guia", en: "bowline", cat: "Laçadas", nivel: 2,
    fotos: ["Bowline tying.png", "Bowline (PSF).jpg"],
    resumo: "O 'rei dos nós': faz uma laçada fixa que não aperta nem corre, e mesmo assim desamarra fácil depois de carregada.",
    lema: "O coelho sai da toca, dá a volta na árvore e volta para a toca.",
    passos: [
      "Na parte fixa, faça uma pequena alça (a toca do coelho), com a parte que vai para a ponta passando POR CIMA. A parte fixa (a árvore) fica para cima.",
      "Passe a ponta (o coelho) por dentro da alça, de baixo para cima: o coelho sai da toca.",
      "Leve a ponta por trás da parte fixa: o coelho dá a volta na árvore.",
      "Traga a ponta de volta para dentro da alça, de cima para baixo, pelo mesmo lado por onde saiu: o coelho volta para a toca.",
      "Segure a ponta junto com o lado da laçada e puxe a parte fixa para apertar. Deixe uma sobra de pelo menos um palmo.",
    ],
    usos: ["Laçada fixa em volta de uma pessoa no resgate (passada por baixo dos braços)", "Prender a corda num poste, árvore ou argola", "Fazer a alça de uma corda de varal ou de toldo"],
    erros: ["Fazer a alça inicial invertida: o nó desmancha ao puxar.", "Sobra curta: sem carga e balançando, o lais pode se soltar sozinho."],
    alerta: "Para escalar, o nó de encordoamento é o oito duplo, não o lais de guia, que pode se afrouxar sem carga.",
    video: "como fazer nó lais de guia" },

  { id: "fiel", nome: "Volta do Fiel", en: "clove hitch", cat: "Amarrar em postes", nivel: 1,
    fotos: ["Clove hitch on a pole.JPG", "Clove hitch WPK.jpg"],
    resumo: "Prende a corda num poste ou estaca de forma rápida e ajustável. Começa e termina as amarras de pioneirismo.",
    lema: "Duas voltas que se cruzam em X, e a ponta passa por baixo.",
    passos: [
      "Passe a ponta em volta do poste.",
      "Cruze a ponta por cima da parte fixa, formando um X na frente do poste.",
      "Dê mais uma volta no poste, ao lado da primeira.",
      "Passe a ponta por baixo dessa última volta, entre a corda e o poste.",
      "Puxe a ponta e a parte fixa em sentidos opostos para apertar.",
    ],
    usos: ["Começar e terminar as amarras quadrada e diagonal", "Prender a corda numa estaca ou num mastro rapidamente", "Ajustar o comprimento de uma corda sem desamarrar"],
    erros: ["Se o poste puder girar ou a carga variar, ela escorrega: reforce com um cote extra.", "Terminar com a ponta por cima da volta, em vez de por baixo: não trava."],
    video: "como fazer volta do fiel" },

  { id: "ribeira", nome: "Volta da Ribeira", en: "timber hitch", cat: "Amarrar em postes", nivel: 1,
    fotos: ["Timber Hitch Final.jpg", "Timber Hitch HowTo.jpg"],
    resumo: "Prende a corda em volta de um tronco e trava com a própria pressão. Solta na hora quando a carga sai.",
    lema: "Abraça o tronco, enrola a ponta nela mesma e puxa.",
    passos: [
      "Passe a ponta em volta do tronco.",
      "Dê uma volta com a ponta em torno da parte fixa.",
      "Enrole a ponta 3 ou mais vezes em volta dela mesma, sempre no sentido da torção da corda.",
      "Puxe a parte fixa: as voltas são esmagadas contra o tronco e o nó trava.",
    ],
    usos: ["Arrastar ou levantar troncos e feixes de lenha", "Começar a amarra diagonal", "Prender a corda numa árvore para montar um varal"],
    erros: ["Poucas voltas da ponta: o nó escorrega.", "Para arrastar troncos compridos, acrescente um cote mais à frente (volta da ribeira com cote) para o tronco não girar."],
    video: "como fazer volta da ribeira" },

  { id: "voltaredonda", nome: "Volta Redonda com Dois Cotes", en: "round turn and two half hitches", cat: "Amarrar em postes", nivel: 1,
    fotos: ["Round turn and two half hitches 3796.jpg", "Round turn and two half hitches.png"],
    resumo: "Prende uma corda tensionada numa argola, poste ou galho. A volta redonda segura a força enquanto você faz os cotes com calma.",
    lema: "Duas voltas seguram, dois cotes travam.",
    passos: [
      "Dê duas voltas completas com a ponta em volta do poste ou argola (essa é a volta redonda).",
      "Leve a ponta em volta da parte fixa e passe por dentro da volta que se formou: esse é o primeiro cote.",
      "Faça outro cote igual, no mesmo sentido do primeiro.",
      "Empurre os cotes até encostarem na volta redonda e aperte.",
    ],
    usos: ["Prender varais, toldos e espias de barraca", "Amarrar um barco ou uma carga", "Prender qualquer corda que já está puxando com força"],
    erros: ["Fazer os dois cotes em sentidos diferentes: vira um nó que escorrega.", "Dar só uma volta no poste: a corda fica 'mordendo' e desgasta."],
    video: "como fazer volta redonda com dois cotes" },

  { id: "pescador", nome: "Nó de Pescador", en: "fisherman's knot", cat: "Unir cordas", nivel: 2,
    fotos: ["Double fisherman's knot WPK.jpg", "Fisherman's knot steps2.png"],
    resumo: "Une duas cordas finas ou escorregadias com dois nós que se encaixam. Na versão dupla, fecha anéis de cordelete.",
    lema: "Cada ponta abraça a outra corda, e os dois nós se beijam.",
    passos: [
      "Coloque as duas pontas lado a lado, apontando em sentidos opostos.",
      "Com a ponta da corda 1, faça um nó de frade em volta da corda 2.",
      "Com a ponta da corda 2, faça um nó de frade em volta da corda 1.",
      "Puxe as duas partes fixas: os dois nós deslizam um em direção ao outro e se encaixam.",
      "Para o pescador duplo, use duas voltas em cada nó em vez de uma.",
    ],
    usos: ["Unir linhas e cordas finas ou escorregadias", "Fechar um anel de cordelete (pescador duplo) para fazer o prússico", "Arremate do oito duplo na escalada"],
    erros: ["Nós feitos em sentidos diferentes: não se encaixam direito.", "Depois de carregado, fica muito difícil de desfazer."],
    video: "como fazer nó de pescador duplo" },

  { id: "catau", nome: "Catau", en: "sheepshank", cat: "Encurtar", nivel: 2,
    fotos: ["Sheepshank knot.jpg", "Sheepshank Knot (PSF).png"],
    resumo: "Encurta uma corda sem cortar e sem precisar das pontas. Também isola um trecho danificado.",
    lema: "Dobra em Z, um cote em cada curva, e mantém esticado.",
    passos: [
      "Dobre a corda em três, formando um Z com o trecho que você quer encurtar.",
      "Perto de uma das curvas do Z, faça uma alça na parte simples da corda.",
      "Encaixe essa alça na ponta da curva, como um laço: é um cote.",
      "Faça o mesmo na outra curva.",
      "Estique a corda: os cotes prendem as curvas no lugar.",
    ],
    usos: ["Encurtar um varal ou uma espia sem cortar", "Isolar um trecho desgastado: deixe a parte ruim no meio do Z, onde não leva carga", "Ajustar o comprimento de uma corda já presa nas duas pontas"],
    erros: ["Sem tensão, o catau se desmancha sozinho: prenda as curvas com um palito ou um cote extra.", "Não use em cordas que vão balançar ou ficar frouxas."],
    video: "como fazer nó catau" },

  { id: "oitoduplo", nome: "Oito Duplo (encordoamento)", en: "figure-eight follow-through", cat: "Escalada", nivel: 3,
    fotos: ["Angeseilt mit Achter.jpg", "FigureOfEightLoop.jpg"],
    resumo: "O nó usado para se amarrar na cadeirinha de escalada. Forte, fácil de conferir e de desfazer depois.",
    lema: "Faz um oito, passa na cadeirinha e refaz o oito por dentro.",
    passos: [
      "A cerca de um braço de distância da ponta, faça um nó de oito simples na corda.",
      "Passe a ponta pelos dois pontos de encordoamento da cadeirinha (os de cima e de baixo).",
      "Traga a ponta de volta e coloque-a ao lado da corda, onde ela sai do oito.",
      "Siga o caminho do primeiro oito ao contrário, com a ponta sempre paralela à corda, sem cruzar por cima dela.",
      "Aperte cada um dos fios. Deixe uma sobra de pelo menos um palmo e faça um arremate (pescador) na parte fixa.",
      "Peça para o parceiro conferir: as cordas correm sempre em pares paralelos? A sobra está boa?",
    ],
    usos: ["Encordoamento na cadeirinha para escalada e rapel", "Laçada resistente na ponta da corda (oito em alça)", "Ancoragens em atividades com instrutor"],
    erros: ["Não terminar o caminho de volta: o nó parece um oito, mas desliza com carga (foi o erro do Arthur no Modo História!).", "Fios cruzados em vez de paralelos: enfraquece e dificulta a conferência."],
    alerta: "Escalada só com instrutor qualificado e com a verificação do parceiro antes de cada subida. Este tutorial não substitui o treinamento prático.",
    video: "como fazer nó oito duplo encordoamento" },

  { id: "prussico", nome: "Nó Prússico", en: "prusik knot", cat: "Escalada", nivel: 3,
    fotos: ["Prusik knot.jpg", "Nodo-prusik.JPG"],
    resumo: "Um anel de cordelete enrolado na corda: desliza sem carga e trava com peso. Usado para subir cordas e como segurança no rapel.",
    lema: "Três voltas por dentro do anel, todas paralelas.",
    passos: [
      "Use um anel de cordelete mais fino que a corda principal (fechado com pescador duplo).",
      "Passe o anel por trás da corda e enfie-o por dentro dele mesmo, dando uma volta.",
      "Repita, sempre por dentro do anel, até ter 3 voltas em volta da corda.",
      "Arrume as voltas: lado a lado, sem cruzar, com o anel saindo bem no meio.",
      "Teste: sem peso, você consegue deslizar o nó com a mão; puxando o anel, ele trava.",
    ],
    usos: ["Segurança (backup) no rapel", "Subir por uma corda fixa usando dois prússicos", "Sistemas de resgate e de tensionamento de cordas"],
    erros: ["Cordelete grosso demais ou com poucas voltas: não trava.", "Voltas cruzadas ou bagunçadas: trava mal e de forma imprevisível."],
    alerta: "É uma técnica de escalada e resgate: pratique só com instrutor e nunca confie a vida num nó que você não testou.",
    video: "como fazer nó prussico" },

  { id: "quadrada", nome: "Amarra Quadrada", en: "square lashing", cat: "Pioneirismo", nivel: 2,
    fotos: ["Square lashing.jpg", "Square lashings.jpg"],
    resumo: "Une dois paus que se cruzam em ângulo reto. É a base das torres, pórticos, mesas e portais de campo.",
    lema: "Fiel, voltas, enforcamento, fiel.",
    passos: [
      "Comece com uma volta do fiel no pau vertical (mastro), logo abaixo do pau horizontal (travessa). Enrole a ponta solta na corda.",
      "Leve a corda por cima da travessa, por trás do mastro, por baixo da travessa e de novo por trás do mastro: uma volta completa.",
      "Repita 3 ou 4 voltas, bem apertadas. Na travessa, cada volta fica por fora da anterior; no mastro, por dentro.",
      "Faça 2 ou 3 voltas de enforcamento: passe a corda entre os dois paus, por cima das voltas, apertando tudo.",
      "Termine com uma volta do fiel na travessa e prenda a ponta.",
    ],
    usos: ["Torres de observação, pórticos e portais de acampamento", "Mesas, bancos e cozinhas de campo", "Qualquer estrutura com paus em ângulo reto"],
    erros: ["Voltas frouxas: a estrutura balança. Aperte a cada volta.", "Esquecer o enforcamento: é ele que trava a amarra."],
    video: "como fazer amarra quadrada pioneirismo" },

  { id: "diagonal", nome: "Amarra Diagonal", en: "diagonal lashing", cat: "Pioneirismo", nivel: 2,
    fotos: ["Lashing diagonal.jpg", "Kreuzbund15.jpg"],
    resumo: "Une dois paus que se cruzam em diagonal ou que não se encostam. Usada nos travamentos (contraventamentos) das estruturas.",
    lema: "Ribeira junta os paus, voltas em X, enforcamento, fiel.",
    passos: [
      "Comece com uma volta da ribeira abraçando os dois paus na diagonal e aperte bem, puxando um contra o outro.",
      "Dê 3 ou 4 voltas apertadas nessa mesma diagonal.",
      "Agora dê 3 ou 4 voltas na diagonal oposta, cruzando as primeiras.",
      "Faça 2 ou 3 voltas de enforcamento entre os paus, apertando todas as voltas.",
      "Termine com uma volta do fiel num dos paus.",
    ],
    usos: ["Travar torres e pontes com paus em X, para não tombarem para o lado", "Unir paus que estão afastados e precisam ser puxados juntos", "Cavaletes e tripés"],
    erros: ["Começar com volta do fiel em vez da ribeira: não puxa os paus juntos.", "Voltas de uma diagonal por cima das da outra de forma bagunçada: afrouxa."],
    video: "como fazer amarra diagonal pioneirismo" },
];
window.NOS.forEach(n => n.fotos = n.fotos.map(f => commons(f)));
