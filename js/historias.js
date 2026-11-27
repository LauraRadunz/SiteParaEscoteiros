/* Motor do Modo História: cenas, escolhas com pontos, medidores e finais diferentes */
(() => {
  const { paginas, app, esc } = window.Rumo;
  const LISTA = [
    { id: "anhangava", nivel: "facil", rotulo: "Fácil", emoji: "🏕️", titulo: "Acampamento no Anhangava", resumo: "A Tropa Sênior Anhangava acampa na base do morro e você é o monitor de serviço. Barracas, fogo, escalada e um jogo noturno que não sai como planejado." },
    { id: "itupava", nivel: "medio", rotulo: "Médio", emoji: "⛰️", titulo: "Caminho do Itupava", resumo: "Uma travessia pela Serra do Mar com previsão de chuva, um tornozelo torcido e um rio que não para de subir." },
    { id: "picoparana", nivel: "dificil", rotulo: "Difícil", emoji: "🏔️", titulo: "Neblina no Pico Paraná", resumo: "Ataque ao cume mais alto do Sul do Brasil com uma frente fria chegando. Neblina, grampos molhados, navegação e hipotermia." },
    { id: "cabeca", nivel: "dificil", rotulo: "Difícil", emoji: "🌊", titulo: "Cabeça d'água no Regional", resumo: "Céu estrelado, relâmpagos na serra e mais de cem crianças dormindo na beira do rio. Cada minuto de dúvida custa caro." },
    { id: "lagamar", nivel: "dificil", rotulo: "Difícil · Longa", emoji: "🛶", titulo: "Jornada no Lagamar", resumo: "Três dias de caiaque por Guaraqueçaba até o Superagui, sem chefe por perto. Marés, raios, manguezal e uma vila caiçara. A história mais longa: cada escolha leva a um caminho e a um final diferentes." },
    { id: null, nivel: "extremo", rotulo: "Meu Deus", emoji: "💀", titulo: "Em breve", resumo: "Uma história nova está sendo preparada para o nível mais difícil de todos." },
    { id: null, secreto: true, nivel: "secreto", rotulo: "??? Nível secreto", emoji: "⚜️", titulo: "Jamboree: Código Vermelho", resumo: "40 mil escoteiros. 150 países. Um apagão total no meio da noite. E a Tropa Anhangava no centro de tudo." },
  ];
  const MEDIDORES = { saude: "❤️ Saúde", moral: "🔥 Moral", tempo: "☀️ Luz do dia" };
  let H, est;

  paginas.historias = id => {
    if (id && window.HISTORIAS?.[id]) return iniciar(id);
    app.innerHTML = `<div class="secao-topo"><h2>Modo História</h2>
      <p>Você é o monitor. Cada decisão muda o rumo da aventura e vale pontos. Não existe volta: escolheu, viveu as consequências. No final você vê sua nota e o que deveria ter feito.</p></div>
      <div class="historias-lista">${LISTA.map(h => `<div class="hist-card revela ${h.secreto ? "secreta" : h.id ? "" : "bloqueada"}"><span class="emoji">${h.emoji}</span>
        <span class="nivel ${h.nivel}">${h.rotulo}</span><h3>${h.titulo}</h3><p>${h.resumo}</p>
        ${h.id ? `<a class="btn" href="#historias/${h.id}">Começar</a>` : (h.secreto ? `<span class="cadeado">🔒 BLOQUEADA · em breve...</span>` : `<span class="tag">🔒 Próxima etapa</span>`)}</div>`).join("")}</div>`;
  };

  function iniciar(id) {
    H = window.HISTORIAS[id];
    est = { no: H.inicio, saude: 100, moral: 80, tempo: 100, flags: {}, hist: [], ultima: null, passo: 0 };
    render();
  }
  const val = v => (typeof v === "function" ? v(est) : v);
  const lim = n => Math.max(0, Math.min(100, n));

  function render() {
    let no = H.nos[est.no];
    while (no.rota) { est.no = no.rota(est); no = H.nos[est.no]; }
    const cab = `<div class="cab"><h3>${H.titulo}</h3><div class="medidores">${Object.entries(MEDIDORES).map(([k, t]) =>
      `<span class="medidor">${t}<span class="barra"><i style="width:${est[k]}%"></i></span></span>`).join("")}</div></div>`;
    if (no.fim) return final(no, cab);
    const escolhas = no.escolhas.filter(e => !e.se || e.se(est));
    if (H.embaralhar) for (let i = escolhas.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [escolhas[i], escolhas[j]] = [escolhas[j], escolhas[i]]; }
    app.innerHTML = `<div class="palco">${cab}<div class="cena">
      ${est.ultima ? `<div class="consequencia">${val(est.ultima)}</div>` : ""}
      <div class="passo-n">Decisão ${est.passo + 1}</div>
      <div class="narrativa">${val(no.texto).trim().split(/\n\s*\n/).map((p, i) => `<p style="animation-delay:${i * .25}s">${p}</p>`).join("")}</div>
      <div class="escolhas">${escolhas.map((e, i) => `<button class="escolha" style="animation-delay:${.4 + i * .1}s" data-i="${no.escolhas.indexOf(e)}">${val(e.t)}</button>`).join("")}</div>
    </div></div>`;
    app.querySelectorAll(".escolha").forEach(b => b.onclick = () => escolher(no, no.escolhas[b.dataset.i], escolhas));
    scrollTo({ top: 0, behavior: "smooth" });
  }

  function escolher(no, e, visiveis) {
    const max = Math.max(...visiveis.map(x => x.pts));
    const melhor = visiveis.find(x => x.pts === max);
    est.hist.push({ cena: no.nome || "", t: val(e.t), pts: e.pts, max, melhor: val(melhor.t), licao: no.licao });
    for (const k in e.ef || {}) est[k] = lim(est[k] + e.ef[k]);
    (e.flag ? [].concat(val(e.flag)) : []).forEach(f => est.flags[f] = true);
    est.ultima = e.fb || null; est.passo++; est.no = val(e.vai);
    render();
  }

  function final(no, cab) {
    const soma = est.hist.reduce((a, h) => a + h.pts, 0), max = est.hist.reduce((a, h) => a + h.max, 0);
    const nota = Math.round(soma / max * 100);
    const selo = { bom: "🏅", medio: "🥈", ruim: "🚑", tragico: "🕯️" }[no.tipo];
    const veredito = nota >= 90 ? "Liderança de mestre. Baden-Powell ficaria orgulhoso." : nota >= 70 ? "Bom monitor, mas alguns erros custaram caro." :
      nota >= 50 ? "A patrulha confiou em você... e passou sufoco por isso." : "Hora de voltar ao manual. Muitas decisões perigosas.";
    app.innerHTML = `<div class="palco">${cab}<div class="cena final">
      ${est.ultima ? `<div class="consequencia">${val(est.ultima)}</div>` : ""}
      <div class="selo">${selo}</div><h2 style="text-align:center">${no.titulo}</h2>
      <div class="narrativa">${val(no.texto).trim().split(/\n\s*\n/).map((p, i) => `<p style="animation-delay:${i * .25}s">${p}</p>`).join("")}</div>
      <div class="nota">${nota}%</div><p style="text-align:center"><b>${veredito}</b><br><small>${soma} de ${max} pontos possíveis no caminho que você percorreu</small></p>
      <div class="revisao"><h3>Revisão das suas decisões</h3>${est.hist.map((h, i) => {
        const cls = h.pts === h.max ? "" : h.pts >= h.max * .5 ? "meio" : "mal";
        return `<div class="rev-item ${cls}"><span class="pts">${h.pts}/${h.max}</span><b>${i + 1}. ${h.cena}</b><br>Você: ${h.t}
          ${h.pts < h.max ? `<small>✅ Ideal: ${h.melhor}</small>` : ""}${h.licao ? `<small>📖 ${h.licao}</small>` : ""}</div>`;
      }).join("")}</div>
      <p style="text-align:center;margin-top:1.5rem"><a class="btn" href="#historias/${H.id}" onclick="setTimeout(()=>dispatchEvent(new HashChangeEvent('hashchange')))">↻ Jogar de novo</a>
      <a class="btn sec" href="#historias">Outras histórias</a></p>
    </div></div>`;
    scrollTo({ top: 0, behavior: "smooth" });
  }
})();
