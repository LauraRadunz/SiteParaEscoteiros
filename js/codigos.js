/* Aba Códigos: Morse (texto <-> morse, com som e luz) e sinais de pista */
(() => {
  const { paginas, app, revelar } = window.Rumo;
  const MORSE = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--",
    N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
    0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.",
    ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "/": "-..-.", "-": "-....-", "@": ".--.-.",
  };
  const INV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
  const bonito = s => s.replace(/\./g, "·").replace(/-/g, "—");
  const paraMorse = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().trim().split(/\s+/)
    .map(p => [...p].map(c => MORSE[c] || "").filter(Boolean).join(" ")).filter(Boolean).join(" / ");

  /* ---------- sinais de pista (desenhos em SVG) ---------- */
  const pedra = (x, y, r = 9) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.25}" ry="${r}" class="pd"/>`;
  const SINAIS = [
    { nome: "Siga por aqui", desc: "A direção da seta é o caminho. É o sinal mais usado.", nat: "Uma pedra em cima de outra, ou um galho com a ponta apontando o caminho.",
      svg: `<path d="M20,60 H120 M95,38 L122,60 L95,82" class="tr"/>` },
    { nome: "Não siga por aqui", desc: "Caminho errado ou proibido. Volte e procure outro sinal.", nat: "Dois galhos cruzados em X no chão.",
      svg: `<path d="M40,25 L100,95 M100,25 L40,95" class="tr"/>` },
    { nome: "Vire à direita", desc: "Na próxima bifurcação, pegue o caminho da direita.", nat: "Uma pedra em cima de outra, com uma pedrinha ao lado direito.",
      svg: `${pedra(55, 78, 14)}${pedra(55, 56, 10)}${pedra(92, 80, 8)}<path d="M70,30 H105 M93,20 L106,30 L93,40" class="tr fino"/>` },
    { nome: "Vire à esquerda", desc: "Na próxima bifurcação, pegue o caminho da esquerda.", nat: "Uma pedra em cima de outra, com uma pedrinha ao lado esquerdo.",
      svg: `${pedra(85, 78, 14)}${pedra(85, 56, 10)}${pedra(48, 80, 8)}<path d="M70,30 H35 M47,20 L34,30 L47,40" class="tr fino"/>` },
    { nome: "Mensagem escondida", desc: "Tem um recado escondido. O número diz quantos passos andar na direção da seta.", nat: "Desenhado na terra ou feito com galhos, com o número escrito ao lado.",
      svg: `<rect x="18" y="35" width="50" height="50" class="tr"/><text x="43" y="70" class="tx">12</text><path d="M72,60 H125 M105,45 L126,60 L105,75" class="tr"/>` },
    { nome: "O grupo se dividiu", desc: "A turma se separou. Os números dizem quantas pessoas foram por cada caminho.", nat: "Galhos formando um Y, com pedrinhas indicando o número de pessoas.",
      svg: `<path d="M15,60 H60 L115,28 M60,60 L115,92 M98,20 L117,27 L106,44 M98,100 L117,93 L106,76" class="tr"/><text x="88" y="56" class="tx p">3</text><text x="88" y="88" class="tx p">2</text>` },
    { nome: "Água nesta direção", desc: "Há água por perto, na direção da seta. Lembre de tratar antes de beber!", nat: "Seta feita com galhos, com três linhas onduladas na ponta.",
      svg: `<path d="M15,60 H75 M58,44 L77,60 L58,76" class="tr"/><path d="M85,42 q8,-8 16,0 t16,0 M85,60 q8,-8 16,0 t16,0 M85,78 q8,-8 16,0 t16,0" class="tr fino"/>` },
    { nome: "Perigo", desc: "Atenção redobrada: buraco, barranco, ninho de marimbondo, travessia difícil.", nat: "Triângulo de galhos com uma pedra no meio.",
      svg: `<path d="M70,20 L118,100 H22 Z" class="tr"/>${pedra(70, 75, 9)}` },
    { nome: "Obstáculo", desc: "Algo bloqueia a trilha à frente: contorne pelo lado indicado.", nat: "Seta interrompida por um galho atravessado.",
      svg: `<path d="M15,60 H55 M85,60 H120 M102,44 L122,60 L102,76 M70,30 V90" class="tr"/>` },
    { nome: "Fim da pista / voltei para casa", desc: "Acabou o rastro: quem deixou os sinais voltou ao acampamento.", nat: "Um círculo de pedrinhas com uma pedra maior no centro.",
      svg: `<circle cx="70" cy="60" r="38" class="tr"/>${pedra(70, 60, 9)}` },
  ];

  paginas.codigos = () => {
    app.innerHTML = `
    <div class="secao-topo"><h2>Códigos</h2><p>Mande recados em Morse com som e luz, decifre mensagens e aprenda a deixar (e ler) sinais de pista na trilha.</p></div>
    <div class="cod-abas"><button class="chip on" data-s="morse">📡 Código Morse</button><button class="chip" data-s="pista">🪵 Sinais de pista</button></div>

    <section id="sec-morse">
      <div class="cod-grade">
        <div class="cod-caixa revela">
          <h3>Português → Morse</h3>
          <textarea id="txtEntrada" class="busca cod-txt" placeholder="Escreva sua mensagem... ex: SOS na trilha" maxlength="200"></textarea>
          <div id="morseSaida" class="morse-saida" aria-live="polite"></div>
          <div class="cod-controles">
            <button class="btn" id="tocar">▶ Tocar com som e luz</button>
            <button class="btn sec" id="parar">■ Parar</button>
            <label class="vel">Velocidade <input type="range" id="vel" min="5" max="25" value="12"> <span id="velTxt">12</span> ppm</label>
          </div>
          <div class="lanterna" id="lanterna"><span>🔦</span></div>
        </div>
        <div class="cod-caixa revela">
          <h3>Morse → Português</h3>
          <p class="pequeno">Toque nos botões (ou use as teclas <b>.</b> <b>-</b> e <b>espaço</b>). Um espaço separa letras; dois espaços seguidos separam palavras.</p>
          <div class="seq" id="seq"><span class="cursor"></span></div>
          <div class="teclado-morse">
            <button class="tecla" data-k=".">·<small>ponto</small></button>
            <button class="tecla" data-k="-">—<small>traço</small></button>
            <button class="tecla" data-k=" ">⎵<small>espaço</small></button>
          </div>
          <div class="cod-controles"><button class="btn sec" id="apagar">⌫ Apagar</button><button class="btn sec" id="limpar">Limpar tudo</button></div>
          <div class="traducao"><span class="rot">Tradução:</span> <b id="traducao"></b></div>
        </div>
      </div>
      <div class="cod-caixa revela" style="margin-top:1.4rem">
        <h3>Tabela do Morse</h3>
        <p class="pequeno">Toque numa letra para ouvir. Dica: as letras mais usadas têm os códigos mais curtos (E = ·, T = —).</p>
        <div class="tabela-morse">${Object.entries(MORSE).map(([k, v]) => `<button class="tm" data-c="${v}"><b>${k}</b><span>${bonito(v)}</span></button>`).join("")}</div>
        <div class="dica">🆘 <b>SOS</b> (· · · — — — · · ·) é o pedido de socorro internacional. Com lanterna ou apito, repita até ter resposta. No apito, também vale o sinal de <b>3 apitos longos</b>.</div>
      </div>
    </section>

    <section id="sec-pista" hidden>
      <p class="pequeno" style="text-align:center">Os sinais de pista vêm do livro <i>Escotismo para Rapazes</i>, de Baden-Powell. Alguns grupos usam pequenas variações. Combine antes com sua patrulha!</p>
      <div class="grade sinais">${SINAIS.map(s => `<article class="cartao sinal revela"><div class="sinal-svg"><svg viewBox="0 0 140 120">${s.svg}</svg></div>
        <div class="corpo"><h3>${s.nome}</h3><p>${s.desc}</p><div class="dica">🌿 <b>Na natureza:</b> ${s.nat}</div></div></article>`).join("")}</div>
      <div class="secao-topo"><h2>Desafio: que sinal é esse?</h2></div>
      <div id="quizSinal"></div>
      <div class="alerta">⚠️ Ao terminar a atividade, desfaça todos os sinais. Assim eles não confundem outros grupos, e a trilha fica como estava.</div>
    </section>`;

    /* alternar seções */
    app.querySelector(".cod-abas").onclick = e => {
      const b = e.target.closest(".chip"); if (!b) return;
      app.querySelectorAll(".cod-abas .chip").forEach(c => c.classList.toggle("on", c === b));
      document.getElementById("sec-morse").hidden = b.dataset.s !== "morse";
      document.getElementById("sec-pista").hidden = b.dataset.s !== "pista";
      revelar();
    };

    /* português -> morse */
    const ent = document.getElementById("txtEntrada"), said = document.getElementById("morseSaida");
    const atualizar = () => { said.textContent = bonito(paraMorse(ent.value)) || "· — · —"; said.classList.toggle("vazio", !ent.value.trim()); };
    ent.oninput = atualizar; atualizar();
    const vel = document.getElementById("vel");
    vel.oninput = () => document.getElementById("velTxt").textContent = vel.value;

    /* som + luz */
    let ctx, tocando = 0;
    const lant = document.getElementById("lanterna");
    async function tocar(codigo) {
      const id = ++tocando;
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const u = 1200 / +vel.value; // duração de um ponto (ms), padrão PARIS
      const espera = ms => new Promise(r => setTimeout(r, ms));
      for (const c of codigo) {
        if (id !== tocando) return;
        if (c === "." || c === "-") {
          const d = c === "." ? u : 3 * u;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = 650; g.gain.value = .15; o.connect(g).connect(ctx.destination);
          o.start(); lant.classList.add("acesa"); await espera(d); o.stop(); lant.classList.remove("acesa");
          await espera(u);
        } else if (c === " ") await espera(2 * u);
        else if (c === "/") await espera(4 * u);
      }
    }
    document.getElementById("tocar").onclick = () => tocar(paraMorse(ent.value) || "... --- ...");
    document.getElementById("parar").onclick = () => { tocando++; lant.classList.remove("acesa"); };
    app.querySelectorAll(".tm").forEach(b => b.onclick = () => tocar(b.dataset.c));

    /* morse -> português (3 botões) */
    let seq = "";
    const seqEl = document.getElementById("seq"), trad = document.getElementById("traducao");
    const decodificar = s => s.split(/ {2,}/).map(p => p.trim().split(" ").filter(Boolean).map(l => INV[l] || "?").join("")).join(" ");
    const mostrarSeq = () => {
      seqEl.innerHTML = (seq ? seq.split("  ").map(p => p.split(" ").map(l => `<span class="letra ${l && !INV[l] ? "erro" : ""}">${bonito(l)}</span>`).join("")).join('<span class="barra">/</span>') : "") + '<span class="cursor"></span>';
      trad.textContent = decodificar(seq);
    };
    const tecla = k => {
      if (k === " " && (seq === "" || seq.endsWith("  "))) return;
      seq += k; mostrarSeq();
      if (k !== " ") tocar(k);
    };
    app.querySelectorAll(".tecla").forEach(b => b.onclick = () => { tecla(b.dataset.k); b.classList.add("ap"); setTimeout(() => b.classList.remove("ap"), 150); });
    document.getElementById("apagar").onclick = () => { seq = seq.slice(0, -1); mostrarSeq(); };
    document.getElementById("limpar").onclick = () => { seq = ""; mostrarSeq(); };
    const teclado = e => {
      if (location.hash !== "#codigos" || e.target === ent) return;
      if (e.key === "." || e.key === "-") { tecla(e.key); e.preventDefault(); }
      else if (e.key === " ") { tecla(" "); e.preventDefault(); }
      else if (e.key === "Backspace") { seq = seq.slice(0, -1); mostrarSeq(); }
    };
    removeEventListener("keydown", window._tecMorse || (() => {})); window._tecMorse = teclado; addEventListener("keydown", teclado);
    mostrarSeq();

    /* quiz de sinais */
    const qz = document.getElementById("quizSinal"); let ac = 0, tot = 0;
    const rodada = () => {
      const ops = [...SINAIS].sort(() => Math.random() - .5).slice(0, 4), certo = ops[Math.floor(Math.random() * 4)];
      qz.innerHTML = `<div class="quiz"><div class="sinal-svg grande"><svg viewBox="0 0 140 120">${certo.svg}</svg></div>
        <div class="ops">${ops.map(o => `<button class="op" data-c="${o === certo}">${o.nome}</button>`).join("")}</div><p class="contagem">Placar: ${ac}/${tot}</p></div>`;
      qz.querySelectorAll(".op").forEach(b => b.onclick = () => {
        tot++; if (b.dataset.c === "true") { ac++; b.classList.add("certa"); } else { b.classList.add("errada"); qz.querySelector('[data-c="true"]').classList.add("certa"); }
        qz.querySelectorAll(".op").forEach(x => x.disabled = true); setTimeout(rodada, 1400);
      });
    };
    rodada(); revelar();
  };
})();
