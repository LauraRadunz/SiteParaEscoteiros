/* Joga TODOS os caminhos possíveis de cada história do Modo História e confere se nada quebra.
   Uso: node ferramentas/testar-historias.js            (todas)
        node ferramentas/testar-historias.js lagamar    (só uma)
   Mostra: nº de caminhos, decisões mín/máx/média, quantas vezes cada final aparece,
   nós que nunca são alcançados e textos com "undefined"/"NaN"/"true"/"false" vazando. */
const fs = require("fs"), path = require("path");
global.window = {};
const pasta = path.join(__dirname, "..", "js", "historias");
for (const f of fs.readdirSync(pasta)) if (f.endsWith(".js")) require(path.join(pasta, f));

const val = (v, s) => (typeof v === "function" ? v(s) : v);
const lim = n => Math.max(0, Math.min(100, n));
const RUIM = /undefined|NaN|\btrue\b|\bfalse\b|\[object/;

function testar(H) {
  const finais = {}, visit = new Set(), erros = new Set();
  let caminhos = 0, mn = Infinity, mx = 0, soma = 0;
  const pilha = [{ no: H.inicio, saude: 100, moral: 80, tempo: 100, flags: {}, passo: 0 }];
  while (pilha.length) {
    const s = pilha.pop();
    let no = H.nos[s.no];
    if (!no) { erros.add("nó inexistente: " + s.no); continue; }
    while (no && no.rota) { visit.add(s.no); s.no = no.rota(s); no = H.nos[s.no]; }
    if (!no) { erros.add("rota para nó inexistente: " + s.no); continue; }
    visit.add(s.no);
    const t = val(no.texto, s);
    if (typeof t !== "string" || RUIM.test(t)) erros.add("texto com problema em " + s.no);
    if (no.fim) {
      caminhos++; finais[s.no] = (finais[s.no] || 0) + 1;
      mn = Math.min(mn, s.passo); mx = Math.max(mx, s.passo); soma += s.passo;
      continue;
    }
    const vis = no.escolhas.filter(e => !e.se || e.se(s));
    if (!vis.length) { erros.add("nenhuma escolha visível em " + s.no); continue; }
    for (const e of vis) {
      const n = { ...s, flags: { ...s.flags } };
      if (typeof val(e.t, n) !== "string" || RUIM.test(val(e.t, n))) erros.add("texto de escolha com problema em " + s.no);
      for (const k in e.ef || {}) n[k] = lim(n[k] + e.ef[k]);
      (e.flag ? [].concat(val(e.flag, n)) : []).forEach(f => (n.flags[f] = true));
      if (e.fb && RUIM.test(val(e.fb, n))) erros.add("consequência com problema em " + s.no);
      n.passo++; n.no = val(e.vai, n);
      pilha.push(n);
    }
  }
  const naoVisitados = Object.keys(H.nos).filter(k => !visit.has(k));
  console.log(`\n=== ${H.titulo} (${H.id}) ===`);
  console.log(`caminhos: ${caminhos} · decisões mín/máx/média: ${mn}/${mx}/${(soma / caminhos).toFixed(1)}`);
  console.log("finais:", finais);
  console.log("nós nunca alcançados:", naoVisitados.length ? naoVisitados : "nenhum");
  console.log("erros:", erros.size ? [...erros] : "nenhum");
  return erros.size === 0 && naoVisitados.length === 0;
}

const alvo = process.argv[2];
const ok = Object.values(window.HISTORIAS).filter(H => !alvo || H.id === alvo).map(testar).every(Boolean);
process.exit(ok ? 0 : 1);
