/* Rumo Norte — roteamento, páginas e efeitos */
const $ = (s, el = document) => el.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- fotos da Wikipédia (2 por item, alternando) ---------- */
const cacheFotos = {};
function lerCache(k) { try { return JSON.parse(localStorage.getItem("foto5:" + k)); } catch { return null; } }
function salvarCache(k, v) { try { localStorage.setItem("foto5:" + k, JSON.stringify(v)); } catch {} }
const RUIM = /\.svg|map[_ .-]|mapa|distrib|range_|locator|logo|icon|diagram|\.gif/i;
async function buscarFotos(lista) {
  const chave = lista.join("|");
  if (cacheFotos[chave]) return cacheFotos[chave];
  const c = lerCache(chave); if (c) return (cacheFotos[chave] = c);
  const fotos = [], vistos = new Set();
  const add = src => {
    if (!src || fotos.length >= 2) return;
    const k = decodeURIComponent(src.split("/").pop()).replace(/^\d+px-/, "");
    if (vistos.has(k) || RUIM.test(k)) return;
    vistos.add(k); fotos.push(src);
  };
  for (const item of lista) {
    if (fotos.length >= 2) break;
    const [lang, titulo] = item.split(":");
    const t = encodeURIComponent(titulo.replace(/ /g, "_"));
    try {
      const r = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${t}`);
      if (r.ok) add((await r.json()).thumbnail?.source);
      if (fotos.length >= 2) continue;
      const m = await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&titles=${t}&generator=images&gimlimit=30&prop=imageinfo&iiprop=url|mime&iiurlwidth=500`);
      if (m.ok) {
        const pags = Object.values((await m.json()).query?.pages || {});
        for (const pg of pags) {
          const ii = pg.imageinfo?.[0];
          if (ii && /jpeg|png/.test(ii.mime)) add(ii.thumburl || ii.url);
        }
      }
    } catch {}
  }
  if (fotos.length) salvarCache(chave, fotos);
  return (cacheFotos[chave] = fotos);
}
function fotoHTML(item, extra = "") {
  const fixas = [item.img, ...(item.fotos || [])].filter(Boolean).slice(0, 2);
  if (fixas.length) return `<div class="foto ${extra}" data-fixas>${fixas.map((f, i) => `<img class="${i ? "" : "ativa"}" src="${f}" alt="" referrerpolicy="no-referrer" onerror="const f=this.parentNode;this.remove();const r=f.querySelector('img');if(r)r.classList.add('ativa')">`).join("")}<span class="credito">${item.fotos ? "Wikimedia Commons" : "foto"}</span></div>`;
  return `<div class="foto ${extra}" data-wiki="${esc(item.wiki.join("|"))}">${item.img ? `<img class="ativa" src="${item.img}" alt="">` : `<div class="ph">${item.ic || "☁️"}</div>`}</div>`;
}
function girar(el) {
  if (el.dataset.gira) return; el.dataset.gira = 1;
  el.insertAdjacentHTML("beforeend", `<span class="pontos"><i class="on"></i><i></i></span>`);
  let i = 0;
  setTimeout(() => {
    const id = setInterval(() => {
      if (!el.isConnected) return clearInterval(id);
      const imgs = el.querySelectorAll("img"); if (imgs.length < 2) return;
      i = (i + 1) % imgs.length;
      imgs.forEach((im, n) => im.classList.toggle("ativa", n === i));
      el.querySelectorAll(".pontos i").forEach((p, n) => p.classList.toggle("on", n === i));
    }, 4500);
  }, Math.random() * 3000);
}
function carregarFotos(raiz = document) {
  raiz.querySelectorAll(".foto[data-fixas]:not([data-ok])").forEach(el => { el.dataset.ok = 1; if (el.querySelectorAll("img").length > 1) girar(el); });
  raiz.querySelectorAll(".foto[data-wiki]:not([data-ok])").forEach(async el => {
    el.dataset.ok = 1;
    const fotos = await buscarFotos(el.dataset.wiki.split("|"));
    for (const src of fotos) {
      if (el.querySelectorAll("img").length >= 2) break;
      const img = new Image();
      img.alt = ""; img.referrerPolicy = "no-referrer";
      img.onload = () => {
        el.querySelector(".ph")?.remove();
        if (!el.querySelector("img.ativa")) img.classList.add("ativa");
        if (!el.querySelector(".credito")) el.insertAdjacentHTML("beforeend", `<span class="credito">Wikimedia</span>`);
        if (el.querySelectorAll("img").length >= 2) girar(el);
      };
      img.onerror = () => img.remove();
      img.src = src;
      el.append(img);
    }
  });
}

/* ---------- modal ---------- */
const modal = $("#modal");
function abrirModal(html) {
  $(".modal-conteudo", modal).innerHTML = html;
  modal.hidden = false; document.body.style.overflow = "hidden";
  carregarFotos(modal);
}
function fecharModal() { modal.hidden = true; document.body.style.overflow = ""; }
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".fechar")) fecharModal(); });
addEventListener("keydown", e => { if (e.key === "Escape") fecharModal(); });

/* ---------- revelar ao rolar ---------- */
const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); } }), { threshold: .12 });
function revelar() { app.querySelectorAll(".revela").forEach((el, i) => { el.style.transitionDelay = (i % 6) * 70 + "ms"; obs.observe(el); }); }

/* ---------- páginas ---------- */
const paginas = {};

paginas.inicio = () => {
  app.innerHTML = `
  <section class="hero">
    <div class="sol"></div>
    <svg class="camada" data-vel=".15" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
      <path fill="#b9a77a" opacity=".55" d="M0,420 L120,330 L210,380 L330,250 L420,320 L520,210 L600,300 L700,190 L790,280 L900,230 L1000,320 L1100,260 L1200,330 V600 H0Z"/>
    </svg>
    <svg class="camada" data-vel=".3" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
      <path fill="#8a8f5a" opacity=".8" d="M0,470 L90,420 L200,450 L310,360 L380,400 L460,330 L560,420 L680,370 L780,430 L880,350 L960,300 L1010,330 L1120,400 L1200,380 V600 H0Z"/>
      <g fill="#1f2810" transform="translate(948,262) scale(.5)"><use href="#silhueta-escalador"/></g>
      <path d="M965,268 L1012,330" stroke="#1f2810" stroke-width="1.5"/>
    </svg>
    <svg class="camada" data-vel=".5" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
      <path fill="#3a4a1f" d="M0,520 Q150,480 300,505 T620,500 T900,490 T1200,500 V600 H0Z"/>
      ${araucaria(80, 520, 1.1)}${araucaria(190, 512, .8)}${araucaria(1080, 505, 1.2)}${araucaria(980, 500, .7)}${araucaria(700, 505, .6)}
    </svg>
    <svg class="camada" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice" style="pointer-events:none">
      <g class="passaros">${[0, 40, 80].map((x, i) => `<g transform="translate(${x},${120 + i * 18})"><path class="asas" d="M0,0 q8,-8 16,0 q8,-8 16,0"/></g>`).join("")}</g>
    </svg>
    <div class="texto">
      <h1>Rumo Norte</h1>
      <p>Guia de campo para escoteiros e seniores: reconheça plantas e nuvens, domine seus nós e prove suas decisões no Modo História.</p>
      <a class="btn" href="#historias">⚜ Começar uma aventura</a>
      <a class="btn sec" href="#plantas" style="margin-left:.4rem">Explorar o guia</a>
    </div>
  </section>
  <div class="atalhos">
    ${[["#plantas", "🌲", "Plantas do Paraná", "Araucárias, frutas do mato e as plantas que você NÃO deve tocar."],
       ["#nuvens", "⛅", "Nuvens", "Leia o céu e saiba quando é hora de descer do cume."],
       ["#nos", "🪢", "Nós", "Tutoriais passo a passo dos nós essenciais."],
       ["#historias", "📜", "Modo História", "Simulações com escolhas difíceis e consequências reais."]]
      .map(([h, ic, t, d]) => `<a class="atalho revela" href="${h}"><span class="ic">${ic}</span><h3>${t}</h3><p>${d}</p></a>`).join("")}
  </div>
  <p class="lei revela">“Procure deixar este mundo um pouco melhor do que o encontrou.” — Baden-Powell</p>`;
  const camadas = app.querySelectorAll(".hero .camada[data-vel]");
  paralaxe = () => camadas.forEach(c => c.style.transform = `translateY(${scrollY * c.dataset.vel}px)`);
};
function araucaria(x, y, s) {
  // silhueta de araucária: tronco + galhos em candelabro
  let g = `<g transform="translate(${x},${y}) scale(${s})" fill="#1f2810" stroke="#1f2810" stroke-linecap="round">`;
  g += `<path d="M-3,0 L-2,-150 L2,-150 L3,0Z"/>`;
  [[-150, 60], [-138, 48], [-126, 36]].forEach(([h, w], i) => {
    [-1, 1].forEach(l => {
      g += `<path d="M0,${h + 4} Q${l * w * .6},${h - 4} ${l * w},${h - 22 + i * 4}" stroke-width="4" fill="none"/>`;
      g += `<ellipse cx="${l * w}" cy="${h - 26 + i * 4}" rx="${16 - i * 2}" ry="7"/>`;
    });
  });
  g += `<ellipse cx="0" cy="-160" rx="22" ry="8"/></g>`;
  return g;
}

/* ---------- plantas ---------- */
const filtroPl = { tipo: null, folha: null, usos: null, q: "" };
paginas.plantas = () => {
  const F = PLANTAS_FILTROS;
  app.innerHTML = `
  <div class="secao-topo"><h2>Plantas do Paraná</h2>
  <p>Use a chave de identificação: escolha o que você está vendo e a lista vai se afunilando. Toque num cartão para ver como reconhecer.</p></div>
  <div class="filtros">
    <input class="busca" placeholder="🔍 Buscar por nome..." value="${esc(filtroPl.q)}">
    ${["tipo", "folha", "usos"].map(k => `<div class="linha"><span class="rotulo">${{ tipo: "Porte", folha: "Folha", usos: "Uso / atenção" }[k]}</span>
      ${Object.entries(F[k]).map(([v, t]) => `<button class="chip ${filtroPl[k] === v ? "on" : ""}" data-k="${k}" data-v="${v}">${t}</button>`).join("")}</div>`).join("")}
    <div class="contagem"></div>
  </div>
  <div class="grade" id="gradePl"></div>
  <div class="secao-topo"><h2>Desafio: que planta é essa?</h2></div>
  <div id="quizPl"></div>`;
  const desenhar = () => {
    const q = filtroPl.q.toLowerCase();
    const lista = PLANTAS.filter(p => (!filtroPl.tipo || p.tipo === filtroPl.tipo) && (!filtroPl.folha || p.folha === filtroPl.folha)
      && (!filtroPl.usos || p.usos.includes(filtroPl.usos)) && (!q || (p.nome + p.cient).toLowerCase().includes(q)));
    $(".contagem").textContent = `${lista.length} de ${PLANTAS.length} plantas`;
    $("#gradePl").innerHTML = lista.length ? lista.map(p => cartaoPlanta(p)).join("") : `<p class="vazio">Nenhuma planta com essas características. Tente tirar um filtro.</p>`;
    carregarFotos(app); revelar();
  };
  app.querySelector(".filtros").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filtroPl[b.dataset.k] = filtroPl[b.dataset.k] === b.dataset.v ? null : b.dataset.v;
    app.querySelectorAll(`.chip[data-k=${b.dataset.k}]`).forEach(c => c.classList.toggle("on", c.dataset.v === filtroPl[b.dataset.k]));
    desenhar();
  });
  $(".busca").addEventListener("input", e => { filtroPl.q = e.target.value; desenhar(); });
  $("#gradePl").addEventListener("click", e => { const c = e.target.closest(".cartao"); if (c) detalhePlanta(PLANTAS[c.dataset.i]); });
  desenhar();
  quiz($("#quizPl"), PLANTAS, p => p.nome.split(" (")[0]);
};
function tagsPlanta(p) {
  const F = PLANTAS_FILTROS;
  return `<div class="tags"><span class="tag">${F.tipo[p.tipo]}</span>${p.usos.map(u => `<span class="tag ${{ toxica: "perigo", comestivel: "come", ameacada: "ameaca" }[u] || ""}">${F.usos[u]}</span>`).join("")}</div>`;
}
function cartaoPlanta(p) {
  return `<article class="cartao revela" data-i="${PLANTAS.indexOf(p)}">${fotoHTML(p)}<div class="corpo"><h3>${p.nome}</h3><div class="cientifico">${p.cient}</div>${tagsPlanta(p)}</div></article>`;
}
function detalhePlanta(p) {
  abrirModal(`${fotoHTML(p)}<div class="info"><h2>${p.nome}</h2><div class="cientifico">${p.cient}</div>${tagsPlanta(p)}
    <p>${p.desc}</p><h3>Como reconhecer</h3><ul>${p.reconhecer.map(r => `<li>${r}</li>`).join("")}</ul>
    ${p.alerta ? `<div class="alerta">⚠️ ${p.alerta}</div>` : ""}${p.dica ? `<div class="dica">💡 ${p.dica}</div>` : ""}
    <p class="pequeno">Nunca coma uma planta silvestre sem ter 100% de certeza da identificação, de preferência confirmada por um adulto que conheça a espécie.</p></div>`);
}

/* ---------- quiz genérico ---------- */
function quiz(el, itens, nomeDe) {
  let acertos = 0, total = 0;
  const rodada = () => {
    const ops = [...itens].sort(() => Math.random() - .5).slice(0, 4);
    const certo = ops[Math.floor(Math.random() * 4)];
    el.innerHTML = `<div class="quiz">${fotoHTML(certo)}<div class="ops">${ops.map(o => `<button class="op" data-c="${o === certo}">${nomeDe(o)}</button>`).join("")}</div>
      <p class="contagem">Placar: ${acertos}/${total}</p></div>`;
    carregarFotos(el);
    el.querySelectorAll(".op").forEach(b => b.onclick = () => {
      total++;
      if (b.dataset.c === "true") { acertos++; b.classList.add("certa"); }
      else { b.classList.add("errada"); el.querySelector('[data-c="true"]').classList.add("certa"); }
      el.querySelectorAll(".op").forEach(x => x.disabled = true);
      setTimeout(rodada, 1500);
    });
  };
  rodada();
}

/* ---------- nuvens ---------- */
paginas.nuvens = () => {
  const forma = (n) => {
    const { x, y } = n;
    if (n.id === "cb") return `<path d="M${x - 70},${y + 230} q-10,-60 30,-90 q-10,-70 40,-110 q-20,-30 -60,-40 h170 q-40,10 -60,40 q50,40 40,110 q40,30 30,90z" fill="#7a7f86" opacity=".9"/>`;
    if (n.nivel === "alta") return `<path d="M${x - 60},${y} q40,-14 120,-4 M${x - 40},${y + 10} q50,-12 110,0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>`;
    const cor = n.id === "ns" ? "#7d838a" : n.id === "as" || n.id === "st" ? "#b4bcc4" : "#fff";
    return `<g fill="${cor}"><ellipse cx="${x}" cy="${y}" rx="70" ry="22"/><ellipse cx="${x - 30}" cy="${y - 12}" rx="30" ry="22"/><ellipse cx="${x + 20}" cy="${y - 18}" rx="34" ry="26"/></g>`;
  };
  app.innerHTML = `
  <div class="secao-topo"><h2>Nuvens: leia o céu</h2><p>Toque numa nuvem do céu para ver detalhes. As nuvens se dividem em altas, médias, baixas e de desenvolvimento vertical.</p></div>
  <div class="ceu revela"><svg viewBox="0 0 1150 470">
    <defs><linearGradient id="gceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a86a8"/><stop offset=".6" stop-color="#9fc0d6"/><stop offset="1" stop-color="#e9dcb8"/></linearGradient></defs>
    <rect width="1150" height="470" fill="url(#gceu)"/>
    ${[[130, "Altas · 6 a 13 km"], [270, "Médias · 2 a 6 km"], [440, "Baixas · até 2 km"]].map(([y, t]) => `<line x1="0" x2="1150" y1="${y}" y2="${y}" stroke="#fff" stroke-dasharray="6 8" opacity=".5"/><text x="10" y="${y - 6}" fill="#fff" font-size="13" font-weight="800" font-family="Nunito">${t}</text>`).join("")}
    ${NUVENS.map((n, i) => `<g class="nuvem-alvo" data-i="${i}"><g class="deriva" style="animation-delay:-${i * 1.7}s">${forma(n)}</g><text x="${n.x - 40}" y="${n.id === "cb" ? n.y + 250 : n.y + 42}">${n.pt}</text></g>`).join("")}
    <path d="M0,470 L120,430 L220,452 L340,410 L470,450 L600,420 L760,455 L900,425 L1150,450 V470Z" fill="#3a4a1f"/>
  </svg></div>
  <div class="grade" id="gradeNv">${NUVENS.map((n, i) => `<article class="cartao revela" data-i="${i}">${fotoHTML(n)}<div class="corpo"><h3>${n.pt}</h3><div class="cientifico">${n.nome} · ${n.alt}</div><p>${n.aspecto}</p></div></article>`).join("")}</div>
  <div class="secao-topo"><h2>Nuvens especiais</h2></div>
  <div class="grade">${NUVENS_ESPECIAIS.map(n => `<article class="cartao revela">${fotoHTML(n)}<div class="corpo"><h3>${n.nome}</h3><p>${n.aspecto}</p><div class="dica">${n.indica}</div></div></article>`).join("")}</div>
  <div class="secao-topo"><h2>Ditados e sinais do tempo</h2></div>
  <div class="ditados">${DITADOS.map(d => `<div class="ditado revela"><b>${d.d}</b>${d.e}</div>`).join("")}</div>
  <div class="secao-topo"><h2>Desafio: que nuvem é essa?</h2></div>
  <div id="quizNv"></div>`;
  const abrir = i => { const n = NUVENS[i]; abrirModal(`${fotoHTML(n)}<div class="info"><h2>${n.pt}</h2><div class="cientifico">${n.nome} · altitude ${n.alt}</div><h3>Aspecto</h3><p>${n.aspecto}</p><div class="dica">🌦️ <b>O que indica:</b> ${n.indica}</div></div>`); };
  app.querySelectorAll(".nuvem-alvo, #gradeNv .cartao").forEach(el => el.addEventListener("click", () => abrir(el.dataset.i)));
  carregarFotos(app); revelar();
  quiz($("#quizNv"), NUVENS, n => n.pt);
};

/* ---------- nós ---------- */
paginas.nos = id => {
  const n = NOS.find(x => x.id === id);
  if (!n) {
    app.innerHTML = `<div class="secao-topo"><h2>Nós</h2><p>Escolha um nó para ver o passo a passo. Pegue um pedaço de corda e faça junto!</p></div>
      <div class="grade">${NOS.map(n => `<a class="cartao revela no-card" href="#nos/${n.id}">${fotoHTML(n)}<div class="corpo"><h3>${n.nome}</h3>
        <div class="cientifico">${n.en}</div><div class="tags"><span class="tag">${n.cat}</span><span class="tag come">${"★".repeat(n.nivel)}${"☆".repeat(3 - n.nivel)}</span></div></div></a>`).join("")}</div>`;
    carregarFotos(app); return;
  }
  let p = 0;
  app.innerHTML = `<p style="margin-top:1.5rem"><a href="#nos" class="btn sec">← Todos os nós</a></p>
  <div class="no-det">
    <div>${fotoHTML(n, "no-foto")}<p class="lema">“${n.lema}”</p></div>
    <div>
      <span class="tag">${n.cat}</span> <span class="tag come">Dificuldade ${"★".repeat(n.nivel)}${"☆".repeat(3 - n.nivel)}</span>
      <h2 style="margin-top:.5rem">${n.nome}</h2><p>${n.resumo}</p>
      <div class="passos">
        <div class="passo-cab"><span class="passo-num"></span><div class="passo-barra"><i></i></div></div>
        <p class="passo-txt"></p>
        <div class="passo-nav"><button class="btn sec" data-d="-1">← Anterior</button><button class="btn" data-d="1">Próximo →</button></div>
      </div>
      <a class="btn sec video" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n.video)}">▶ Ver em vídeo</a>
    </div>
  </div>
  <div class="no-info">
    <div class="ditado revela"><b>Para que serve</b><ul>${n.usos.map(u => `<li>${u}</li>`).join("")}</ul></div>
    <div class="ditado revela"><b>Erros comuns</b><ul>${n.erros.map(u => `<li>${u}</li>`).join("")}</ul></div>
  </div>
  ${n.alerta ? `<div class="alerta revela">⚠️ ${n.alerta}</div>` : ""}`;
  const mostrar = () => {
    const t = n.passos.length;
    $(".passo-num").textContent = p < t ? `Passo ${p + 1} de ${t}` : "Pronto!";
    $(".passo-barra i").style.width = Math.min(100, (p + 1) / t * 100) + "%";
    const txt = $(".passo-txt");
    txt.classList.remove("entra"); txt.offsetWidth; txt.classList.add("entra");
    txt.innerHTML = p < t ? n.passos[p] : `✅ Nó feito! Puxe com força e confira com a foto. Depois desfaça e tente de novo, agora sem olhar os passos.`;
    $('[data-d="-1"]').disabled = p === 0;
    $('[data-d="1"]').textContent = p < t - 1 ? "Próximo →" : p === t - 1 ? "Concluir ✓" : "Recomeçar ↺";
  };
  app.querySelector(".passo-nav").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    const d = +b.dataset.d;
    if (d > 0 && p === n.passos.length) p = 0; else p = Math.max(0, p + d);
    mostrar();
  };
  mostrar(); carregarFotos(app);
};

/* ---------- roteador ---------- */
let paralaxe = null;
function rotear() {
  const rota = (location.hash.slice(1) || "inicio").split("/")[0];
  const fn = paginas[rota] || paginas.inicio;
  paralaxe = null; fecharModal();
  document.body.classList.remove("menu-aberto");
  document.querySelectorAll(".abas a").forEach(a => a.classList.toggle("ativa", a.getAttribute("href") === "#" + rota));
  app.style.animation = "none"; app.offsetHeight; app.style.animation = "aparece .5s";
  fn(location.hash.split("/")[1]);
  revelar(); scrollTo({ top: 0 });
}
addEventListener("hashchange", rotear);

/* ---------- escaladores laterais acompanham a rolagem ---------- */
const escE = $("#escaladorE"), escD = $("#escaladorD");
let paradoT;
function aoRolar() {
  const max = document.documentElement.scrollHeight - innerHeight || 1;
  const p = Math.min(1, scrollY / max);
  const h = innerHeight - 110;
  escE.style.top = (h - p * (h - 40)) + "px";           // sobe enquanto você desce
  escE.parentElement.style.setProperty("--corda", (h - p * (h - 40) + 20) + "px");
  escD.style.top = (80 + p * (h - 80)) + "px";           // rapel: desce junto
  escD.parentElement.style.setProperty("--corda", (80 + p * (h - 80) + 10) + "px");
  escE.classList.add("escalando"); escD.classList.add("escalando");
  clearTimeout(paradoT); paradoT = setTimeout(() => { escE.classList.remove("escalando"); escD.classList.remove("escalando"); }, 250);
  paralaxe && paralaxe();
}
addEventListener("scroll", aoRolar, { passive: true });
addEventListener("resize", aoRolar);

window.Rumo = { paginas, app, abrirModal, esc, revelar };
document.addEventListener("DOMContentLoaded", () => { rotear(); aoRolar(); });

/* ---------- funcionar sem internet (PWA) ---------- */
if ("serviceWorker" in navigator && window.isSecureContext && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
  const btn = document.getElementById("offlineBtn");
  let salvo = false; try { salvo = localStorage.getItem("offlineOk") === "1"; } catch {}
  btn.hidden = false;
  if (salvo) btn.textContent = "✅ Disponível sem internet · atualizar";
  btn.onclick = async () => {
    const urls = [...PLANTAS, ...NUVENS, ...NUVENS_ESPECIAIS, ...NOS].flatMap(i => [i.img, ...(i.fotos || [])]).filter(Boolean);
    const cache = await caches.open("rumo-fotos");
    btn.disabled = true; let n = 0, falhas = 0;
    for (const u of urls) {
      try {
        const abs = new URL(u, location.href).href;
        if (!(await cache.match(abs))) {
          const r = await fetch(abs, { mode: abs.startsWith(location.origin) ? "same-origin" : "no-cors" });
          await cache.put(abs, r);
          await new Promise(res => setTimeout(res, 120));
        }
      } catch { falhas++; }
      btn.textContent = `📥 Salvando fotos... ${++n}/${urls.length}`;
    }
    btn.disabled = false;
    btn.textContent = falhas ? `⚠️ Salvo, mas ${falhas} fotos falharam · tentar de novo` : "✅ Pronto! O site funciona sem internet";
    if (!falhas) try { localStorage.setItem("offlineOk", "1"); } catch {}
  };
}
