# CLAUDE.md — Rumo Norte (Guia de Campo Escoteiro)

> **Leia este arquivo inteiro antes de qualquer mudança no projeto.** Ao terminar uma mudança que altere algo descrito aqui (personagens, histórias, regras, estrutura), atualize este arquivo no mesmo commit.

## Quem e o quê

- Site feito pela **Laura**, da **Tropa Sênior Anhangava**, para a Especialidade de Programação (Escoteiros do Brasil, Paraná).
- Nome do site: **Rumo Norte — Guia de Campo Escoteiro**. Abas: Início, Plantas (do Paraná), Nuvens, Nós, Códigos (Morse e sinais de pista) e **Modo História**.
- Tudo em **português do Brasil**. Fale com a Laura em português simples, direto, sem jargão técnico. Ela costuma ditar por voz, então as mensagens dela podem vir com palavras trocadas: interprete pelo contexto (ex.: "Guiniver" = Guinever, "artgur" = Arthur).
- Rodapé: "Feito por Laura · Tropa Sênior Anhangava".

## Estrutura do código

Site estático, **sem build e sem dependências**: HTML + CSS + JavaScript puro. Abre direto no navegador.

```
index.html              página única; carrega todos os scripts no fim do <body>
css/style.css           todo o visual (tema "caderno de campo": verde-musgo, ouro, ferrugem)
js/main.js              roteamento por hash (#inicio, #plantas, #historias/<id>...), páginas, efeitos, fotos da Wikipédia
js/historias.js         motor do Modo História + lista de histórias (LISTA)
js/historias/*.js       uma história por arquivo (window.HISTORIAS.<id>)
js/codigos.js           aba Códigos
js/dados/*.js           plantas, nuvens, nós
sw.js + manifest.json   funciona sem internet (PWA)
img/                    ícones e fotos próprias
ferramentas/testar-historias.js   testa todos os caminhos de todas as histórias
```

- As páginas se registram em `window.Rumo.paginas.<nome> = (param) => {...}` e desenham em `#app`.
- **Cache:** todo `<script>`/`<link>` do `index.html` tem `?v=N`. Ao mudar qualquer JS/CSS, **suba o N em todos** e suba junto `VERSAO = "rumo-vN"` em `sw.js`, senão quem já abriu o site continua vendo a versão velha. (Hoje: v=20.)
- Nova história: criar `js/historias/<id>.js`, incluir o `<script>` no `index.html` (antes de `js/main.js`) e adicionar na `LISTA` em `js/historias.js`.
- Fotos: vêm da Wikipédia/Wikimedia Commons (2 por item, alternando), com cache no `localStorage`.

## Motor do Modo História (`js/historias.js`)

Cada história: `{ id, titulo, inicio, embaralhar?, nos: { ... } }`. Cada nó:

- `nome` (título da cena na revisão final), `texto`, `licao` (o que deveria ser feito, aparece na revisão), `escolhas: [...]`.
- Escolha: `{ t, pts (0–10), vai, fb?, ef?, flag?, se? }`
  - `t` texto da opção · `fb` consequência mostrada na cena seguinte · `vai` id do próximo nó
  - `ef: { saude, moral, tempo }` soma nos medidores (0–100; começam em 100/80/100)
  - `flag` marca algo que aconteceu (string ou lista) · `se: s => bool` mostra a opção só se a condição valer
- **Qualquer um de `texto`, `t`, `fb`, `vai` e `flag` pode ser uma função `s => ...`** que recebe o estado (`s.flags`, `s.saude`, `s.moral`, `s.tempo`). É assim que as escolhas antigas mudam o que acontece depois.
- Nó com `rota: s => "id"` não aparece: só desvia (usado para calcular finais e bifurcações).
- Nó final: `{ fim: true, tipo: "bom"|"medio"|"ruim"|"tragico", titulo, texto }`.
- A nota final = pontos obtidos / máximo possível nas decisões que a pessoa encontrou. A revisão mostra a opção ideal e a lição de cada decisão.
- `embaralhar: true` sorteia a ordem das opções (só a Jornada no Lagamar usa). Sem isso, as opções aparecem na ordem do arquivo; **nunca deixe a certa sempre em primeiro**, nem sempre a mais longa e detalhada.

### Como testar

```bash
node ferramentas/testar-historias.js           # todas
node ferramentas/testar-historias.js lagamar   # uma
```

Joga todos os caminhos e mostra quantos finais de cada tipo existem, nós nunca alcançados e textos quebrados ("undefined", "NaN", "true"…). Tem que terminar com "nenhum" em erros e em nós não alcançados. Depois, abra no navegador (Playwright com `file:///.../index.html#historias/<id>`) para ver se não há erros no console.

## As histórias

| Nível | id | Título | Notas |
|---|---|---|---|
| Fácil | `anhangava` | Acampamento no Anhangava | Acampamento da tropa; Laura é monitora de serviço. |
| Médio | `itupava` | Caminho do Itupava | Travessia na Serra do Mar. Usa outra patrulha fictícia: **Gralha-Azul** (Tainá, Davi, Clara, Léo; chefe Ricardo). |
| Difícil | `picoparana` | Neblina no Pico Paraná | Ataque ao cume com frente fria. |
| Difícil | `cabeca` | Cabeça d'água no Regional | Era "Meu Deus"; a Laura pediu para virar Difícil ("difícil para o difícil, não para o Meu Deus"). |
| Difícil · Longa | `lagamar` | Jornada no Lagamar | História longa e ramificada (ver abaixo). |
| Meu Deus | — | Em breve | Card bloqueado, sem história ainda. |
| Secreto | — | Jamboree: Código Vermelho | Card secreto bloqueado ("em breve"). |

### Jornada no Lagamar (a mais longa)

A Laura pediu uma história **longa**, em que as escolhas **mudam o caminho de verdade** (não "escolheu errado, deu ruim e volta para o mesmo lugar"). Três dias de caiaque de Guaraqueçaba até a Barra do Superagui, patrulha sem chefe (chefes em terra com voadeira, rádio às 8h/12h/17h).

- Dia 1 se divide em 3 rotas com histórias próprias: **costa** (`c_*`, depois `p_*`: insolação, arraia, raio, canal na neblina, AVC do Seu Dirceu, convite para a barra), **travessia** (`b_*`: caiaque virado, vila caiçara da Dona Cida, resgate do Joaquim na lama) e **manguezal** (`m_*`: maré seca, lama, perdidos, noite nas raízes, ser encontrado).
- As rotas se cruzam em pontos (ex.: luzes erradas no mangue levam à vila; terminar o mangue cedo leva à Ilha das Peças).
- Flags do começo voltam depois (checklist da rampa → rádio sem bateria, Bia sem água, Chico sem colete).
- Último dia (costa e vila) passa por `p_terral`: vento terral com água lisa perto da margem — a armadilha é "cortar a enseada com vento a favor".
- Finais calculados por `nivel(s)`: **bom** só com zero flags em `GRAVES` e saúde ≥ 60; **médio** com até 1 grave e saúde ≥ 30; senão **ruim**. 16 finais no total.
- A Laura pediu para ficar **mais difícil**: opções embaralhadas, final bom raro (≈240 de 500 mil caminhos). Não facilite sem ela pedir.

## Personagens (Tropa Sênior Anhangava)

São pessoas reais da tropa. Use os mesmos nomes e o jeito de cada um. "Você" (o jogador) é o monitor/monitora.

**Os cargos da vida real servem só para entender quem é cada um. Não precisam ser repetidos nas histórias**: qualquer um pode ser monitor, sub ou só da patrulha, conforme a história pedir.

- **Laura (17)** — é a autora do site. É Escoteira Lis de Ouro e sabe muito de escotismo, principalmente amarras e pioneiria. Foi bastante monitora na tropa escoteira. Na tropa sênior não teve cargo porque estudou muito para o vestibular. **Não precisa ter papel de destaque em toda história.** Na Jornada no Lagamar ela pediu um papel importante, e lá ela é a navegadora.
- **Akemi (17)** — está no movimento escoteiro desde criança e sabe muito de escotismo, inclusive pioneiria. Foi monitora várias vezes, na tropa escoteira e na sênior. É experiente, calma e de confiança.
- **Chico (16)** — "deixa a vida me levar, sou feliz". É meio preguiçoso, impulsivo e apressado, mas muito amigo. A Laura disse que o jeito que as histórias deram para ele "é bem ele mesmo". Na vida real teve cargo na tropa sênior.
- **Arthur (16)** — parecido com o Chico, também feliz e de boa, mas mais calmo, compreensivo e prestativo: ele faz as coisas acontecerem. É amigo do Chico e do João.
- **Henrique (16)** — o nerd da patrulha. Gosta de fazer as coisas, mas cansa mais e não é muito atlético. Vive com algum problema no pé (não sempre). É bom de mapa e de GPS.
- **Heloísa (17)** — brincalhona, também "deixa a vida me levar". **Às vezes pode entrar em pânico** (não fica estranho), mas **nunca a descreva como novata, inexperiente ou "entrou há menos de dois anos"**, e não faça do medo a única característica dela.
- **Bia (15)** — a mais nova da patrulha.
- **João (15)** — acabou de fazer 15 anos e acabou de passar para a tropa sênior. É bagunceiro e amigo do Arthur e do Chico. Até agora só aparece de passagem (patrulha Caratuva no Anhangava e uma linha na Cabeça d'água). **Dê um papel de verdade para ele nas próximas histórias.**
- **Guinever** — tende a entrar em pânico. Na vida real aparece de vez em quando nas atividades, então **aparece de vez em quando nas histórias também** (não em todas). **Não coloque a Guinever na Jornada no Lagamar**: a Laura pediu para tirar.
- **Júlia** — patrulha Caratuva (Anhangava); é quem fica presa no banheiro na Cabeça d'água.
- **Chefes:** Casara (calmo, rádio, relatórios), Andrei (escalada, primeiros socorros, avaliações diretas), Adriana (coordenação na Cabeça d'água), Júnior.
- **Lagamar, caiaques:** 🔴 você + Bia · 🟡 Akemi + Henrique · 🔵 Chico + Heloísa · 🟢 Laura + Arthur (8 pessoas). Fora da patrulha: Seu Dirceu (pescador com AVC), Dona Cida e Joaquim (vila caiçara).
- Inconsistência antiga: o Arthur "acabou de fazer 15" no Anhangava e tem 16 no Lagamar.
- **Não altere as histórias que já existem para encaixar esses jeitos**: a Laura pediu para aplicar só nas próximas.

## Como escrever as histórias

- Português claro, frases curtas, parágrafos curtos (o motor quebra parágrafo em linha em branco).
- Lugares reais do Paraná (Anhangava, Pico Paraná, Itupava, Guaraqueçaba, Superagui…).
- **As lições precisam estar tecnicamente corretas** (primeiros socorros, raio, maré, correnteza, navegação). Na dúvida, confira.
- Opções erradas têm que ser **tentadoras e razoáveis**, não absurdas. A certa não pode ser óbvia pelo tamanho ou pela posição.
- Escolhas têm que ter consequência real: use `flag` e textos que mudam conforme o caminho.
- Mortes e acidentes graves existem nos níveis difíceis, mas com tom sério e educativo.
- Depois de mudar uma história, rode o testador.

## Publicação e git

- Publicado pelo **GitHub Pages** a partir do repositório `LauraRadunz/SiteParaEscoteiros`, que está **público**.
- A Laura **não quer que quem recebe o link veja os commits e quem os fez**. Opções discutidas: publicar no Netlify ou no Cloudflare Pages a partir de um repositório privado (grátis), deixar o repositório privado (o Pages com repositório privado exige o GitHub Pro, que é pago) ou criar um repositório público só com os arquivos e um commit limpo. Ainda não foi decidido.
- Não crie pull request sem ela pedir.
