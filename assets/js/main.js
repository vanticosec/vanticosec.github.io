/* ==============================================================
   Vantico Trust Center — conteúdo (lorem ipsum) e interações.
   Edite os arrays abaixo; contagens e listas são geradas a partir deles.
   ============================================================== */

const DATA_COLLECTED = [
  "Dados pessoais de clientes",
  "Dados pessoais de colaboradores",
  "Credenciais de acesso",
  "Dados de uso do produto",
];

const COMPLIANCE = [
  { abbr: "LI", name: "Lorem Ipsum 27001", desc: "Lorem ipsum dolor sit amet", status: "ok", label: "Certificado" },
  { abbr: "DS", name: "Dolor Sit Tipo II", desc: "Consectetur adipiscing elit", status: "ok", label: "Certificado" },
  { abbr: "AM", name: "Amet Privacidade", desc: "Sed do eiusmod tempor", status: "ok", label: "Em conformidade" },
  { abbr: "CA", name: "Consectetur 27701", desc: "Ut enim ad minim veniam", status: "ok", label: "Em conformidade" },
  { abbr: "EL", name: "Elit Cloud 27017", desc: "Quis nostrud exercitation", status: "warn", label: "Em andamento" },
  { abbr: "SD", name: "Sed Do 42001", desc: "Duis aute irure dolor", status: "warn", label: "Em andamento" },
];

const DOCS = [
  { id: "relatorio-tipo-ii", cat: "Conformidade", title: "Relatório Lorem Tipo II", desc: "Período de 01/2026 a 12/2026", restricted: true },
  { id: "certificado-27001", cat: "Conformidade", title: "Certificado Lorem Ipsum 27001", desc: "Válido até 2027", restricted: false },
  { id: "relatorio-tipo-iii", cat: "Conformidade", title: "Relatório Dolor Tipo III", desc: "Versão pública do relatório", restricted: false },
  { id: "pentest-externo", cat: "Testes de intrusão", title: "Pentest externo 2026", desc: "Resumo executivo", restricted: true },
  { id: "pentest-aplicacao", cat: "Testes de intrusão", title: "Pentest de aplicação 2026", desc: "Carta de atestação", restricted: true },
  { id: "caiq", cat: "Questionários", title: "Questionário Lorem (CAIQ)", desc: "Respostas padronizadas", restricted: true },
  { id: "questionario-seguranca", cat: "Questionários", title: "Questionário de segurança", desc: "Modelo preenchido", restricted: true },
  { id: "politica-privacidade", cat: "Privacidade", title: "Política de privacidade", desc: "Publicada em vantico.com.br", restricted: false, url: "https://vantico.com.br/politica-de-privacidade" },
  { id: "termos-de-uso", cat: "Privacidade", title: "Termos de uso", desc: "Publicados em vantico.com.br", restricted: false, url: "https://vantico.com.br/termos-de-uso" },
  { id: "dpa", cat: "Privacidade", title: "Acordo de tratamento de dados (DPA)", desc: "Modelo padrão", restricted: false },
  { id: "politica-seguranca", cat: "Políticas", title: "Política de segurança da informação", desc: "Versão resumida", restricted: true },
  { id: "plano-continuidade", cat: "Políticas", title: "Plano de continuidade de negócios", desc: "Lorem ipsum dolor sit amet", restricted: true },
  { id: "politica-vdp", cat: "Políticas", title: "Política de divulgação de vulnerabilidades (VDP)", desc: "Publicada em vantico.com.br", restricted: false, url: "https://vantico.com.br/politica-de-divulgacao-de-vulnerabilidade" },
  { id: "resposta-incidentes", cat: "Políticas", title: "Plano de resposta a incidentes", desc: "Consectetur adipiscing elit", restricted: true },
];

const CONTROLS = [
  { cat: "Segurança de infraestrutura", items: [
    "Criptografia de dados em repouso", "Criptografia de dados em trânsito", "Firewall e segmentação de rede",
    "Backups diários com teste de restauração", "Gestão de configuração segura",
  ]},
  { cat: "Segurança organizacional", items: [
    "Treinamento anual de conscientização", "Verificação de antecedentes", "Acordos de confidencialidade",
    "Política de uso aceitável",
  ]},
  { cat: "Procedimentos internos", items: [
    "Gestão de mudanças", "Gestão de vulnerabilidades", "Plano de resposta a incidentes",
    "Avaliação anual de riscos", "Gestão de fornecedores",
  ]},
  { cat: "Segurança do produto", items: [
    "Autenticação multifator", "Controle de acesso baseado em função", "Registros de auditoria",
    "Pentest anual por terceiros",
  ]},
  { cat: "Dados e privacidade", items: [
    "Classificação de dados", "Retenção e descarte de dados", "Atendimento a direitos do titular",
    "Registro de operações de tratamento",
  ]},
  { cat: "Segurança de IA", items: [
    "Inventário de modelos e ferramentas de IA", "Dados de clientes não usados para treino", "Revisão humana de saídas críticas",
  ]},
];

const SUBPROCESSORS = [
  { name: "Lorem Cloud", purpose: "Hospedagem de infraestrutura", location: "Brasil", scope: "Produto" },
  { name: "Ipsum Database", purpose: "Banco de dados gerenciado", location: "Brasil", scope: "Produto" },
  { name: "Dolor Mail", purpose: "E-mails transacionais", location: "Estados Unidos", scope: "Produto" },
  { name: "Sit Analytics", purpose: "Métricas de uso", location: "União Europeia", scope: "Corporativo" },
  { name: "Amet Support", purpose: "Atendimento ao cliente", location: "Brasil", scope: "Corporativo" },
  { name: "Consectetur Storage", purpose: "Backup e armazenamento", location: "Brasil", scope: "Produto" },
];

const UPDATES = [
  { date: "2026-11-28", type: "Conformidade", title: "Lorem Ipsum 27001 renovado", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore." },
  { date: "2026-10-14", type: "Vulnerabilidade", title: "Análise da CVE-0000-0000", text: "Ut enim ad minim veniam, quis nostrud exercitation. A Vantico não foi impactada." },
  { date: "2026-08-02", type: "Incidente", title: "Indisponibilidade parcial de fornecedor", text: "Duis aute irure dolor in reprehenderit in voluptate velit esse. Nenhum dado foi afetado." },
  { date: "2026-06-19", type: "Geral", title: "Novo subprocessador adicionado", text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt." },
];

const FAQ = [
  { q: "Onde posso acompanhar a disponibilidade dos serviços?", a: "Na nossa página de status: status.vantico.com.br. Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { q: "Como solicito o relatório Tipo II?", a: "Clique em “Solicitar acesso”, selecione o documento e aceite o NDA. Lorem ipsum dolor sit amet." },
  { q: "Os dados são armazenados no Brasil?", a: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
  { q: "Vocês usam dados de clientes para treinar IA?", a: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." },
  { q: "Como reportar uma vulnerabilidade?", a: "Excepteur sint occaecat cupidatat non proident. Consulte nossa Política de VDP em vantico.com.br ou envie um e-mail para security@vantico.com.br." },
];

/* -------------------------------------------------------------- */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });

const ICON = {
  file: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  download: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16"/></svg>',
  external: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>',
};

/* Contagens nas abas */
const COUNTS = {
  compliance: COMPLIANCE.length,
  docs: DOCS.length,
  controls: CONTROLS.reduce((n, g) => n + g.items.length, 0),
  subprocessors: SUBPROCESSORS.length,
  updates: UPDATES.length,
  faq: FAQ.length,
};
$$("[data-count]").forEach((el) => (el.textContent = COUNTS[el.dataset.count]));

/* Dados tratados */
$("#data-collected").innerHTML = DATA_COLLECTED.map((d) => `<li>${ICON.check}${esc(d)}</li>`).join("");

/* Conformidade */
$("#compliance-list").innerHTML = COMPLIANCE.map((c) => `
  <article class="badge-card">
    <div class="badge-card__seal">${esc(c.abbr)}</div>
    <div>
      <h3>${esc(c.name)}</h3>
      <p>${esc(c.desc)}</p>
    </div>
    <span class="tag tag--${c.status}">${esc(c.label)}</span>
  </article>`).join("");

/* Documentos */
let docFilter = "all";
function renderDocs() {
  const cats = [...new Set(DOCS.map((d) => d.cat))];
  $("#doc-groups").innerHTML = cats.map((cat) => {
    const items = DOCS.filter((d) => d.cat === cat &&
      (docFilter === "all" || (docFilter === "restricted") === d.restricted));
    if (!items.length) return "";
    return `
      <div class="doc-group">
        <h3>${esc(cat)} <span class="count">${items.length}</span></h3>
        <ul>
          ${items.map((d) => `
            <li class="doc" id="doc-${d.id}">
              <span class="doc__icon">${ICON.file}</span>
              <span class="doc__body">
                <span class="doc__title">${esc(d.title)}</span>
                <span class="doc__desc">${esc(d.desc)}</span>
              </span>
              ${d.restricted
                ? `<button class="doc__action" data-request="${d.id}">${ICON.lock} Solicitar</button>`
                : d.url
                  ? `<a class="doc__action doc__action--public" href="${esc(d.url)}" target="_blank" rel="noopener">${ICON.external} Abrir</a>`
                  : `<a class="doc__action doc__action--public" href="#" onclick="return false">${ICON.download} Baixar</a>`}
            </li>`).join("")}
        </ul>
      </div>`;
  }).join("");
}
$("#doc-filter").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  docFilter = b.dataset.filter;
  $$("#doc-filter button").forEach((x) => x.classList.toggle("is-active", x === b));
  renderDocs();
});
renderDocs();

/* Controles */
const PREVIEW = 3;
const expanded = new Set();
function renderControls() {
  const q = $("#control-search").value.trim().toLowerCase();
  let total = 0;
  $("#control-groups").innerHTML = CONTROLS.map((g, gi) => {
    const items = q ? g.items.filter((i) => (i + " " + g.cat).toLowerCase().includes(q)) : g.items;
    if (!items.length) return "";
    total += items.length;
    const open = q || expanded.has(gi);
    const shown = open ? items : items.slice(0, PREVIEW);
    const rest = items.length - shown.length;
    return `
      <article class="control-card">
        <header>
          <h3>${esc(g.cat)}</h3>
          <span class="count">${items.length}</span>
        </header>
        <ul>${shown.map((i) => `<li><span class="ok-dot">${ICON.check}</span>${esc(i)}</li>`).join("")}</ul>
        ${rest > 0 ? `<button class="link-btn" data-expand="${gi}">Ver mais ${rest} controles →</button>` : ""}
      </article>`;
  }).join("");
  $("#controls-empty").hidden = total > 0;
}
$("#control-search").addEventListener("input", renderControls);
$("#control-groups").addEventListener("click", (e) => {
  const b = e.target.closest("[data-expand]");
  if (b) { expanded.add(+b.dataset.expand); renderControls(); }
});
renderControls();

/* Subprocessadores */
$("#subprocessor-list").innerHTML = SUBPROCESSORS.map((s) => `
  <tr>
    <td><strong>${esc(s.name)}</strong></td>
    <td>${esc(s.purpose)}</td>
    <td>${esc(s.location)}</td>
    <td><span class="tag tag--neutral">${esc(s.scope)}</span></td>
  </tr>`).join("");

/* Atualizações */
const TYPE_CLASS = { Incidente: "danger", Vulnerabilidade: "warn", Conformidade: "ok", Geral: "neutral" };
$("#update-list").innerHTML = UPDATES.map((u) => `
  <article class="update">
    <time datetime="${u.date}">${fmtDate(u.date)}</time>
    <div>
      <span class="tag tag--${TYPE_CLASS[u.type] || "neutral"}">${esc(u.type)}</span>
      <h3>${esc(u.title)}</h3>
      <p>${esc(u.text)}</p>
    </div>
  </article>`).join("");

/* FAQ */
$("#faq-list").innerHTML = FAQ.map((f, i) => `
  <details id="faq-${i}">
    <summary>${esc(f.q)}</summary>
    <p>${esc(f.a)}</p>
  </details>`).join("");

/* -------------------- Modais -------------------- */
let lastFocus = null;
function openModal(id) {
  lastFocus = document.activeElement;
  const m = $(id);
  m.hidden = false;
  document.body.classList.add("no-scroll");
  setTimeout(() => (m.querySelector("input:not([type=checkbox])") || m.querySelector("button")).focus(), 30);
}
function closeModal(m) {
  m.hidden = true;
  if (!$$(".modal").some((x) => !x.hidden)) document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}
$$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(m); }));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $$(".modal").filter((m) => !m.hidden).forEach(closeModal);
});

/* Solicitar acesso (com seleção de documentos) */
function openRequest(docId) {
  const restricted = DOCS.filter((d) => d.restricted);
  $("#doc-picker").innerHTML = "<legend>Documentos restritos</legend>" + restricted.map((d) => `
    <label class="check"><input type="checkbox" name="docs" value="${d.id}"> ${esc(d.title)}</label>`).join("");
  $("#request-form").reset();
  const pre = docId && $(`#doc-picker input[value="${CSS.escape(docId)}"]`);
  if (pre) pre.checked = true;
  $("#request-form").hidden = false;
  $("#request-done").hidden = true;
  openModal("#request-modal");
}
document.addEventListener("click", (e) => {
  const r = e.target.closest("[data-request]");
  if (r) openRequest(r.dataset.request || null);
});
$("#request-form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#request-form").hidden = true;
  $("#request-done").hidden = false;
});

/* Abrir solicitação via link: ?solicitar=<id-do-documento> */
const qs = new URLSearchParams(location.search).get("solicitar");
if (qs !== null) openRequest(qs || null);

/* -------------------- Aba ativa -------------------- */
const tabLinks = $$("#tabs a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    tabLinks.forEach((l) => {
      const on = l.getAttribute("href") === "#" + en.target.id;
      l.classList.toggle("is-active", on);
      if (on) {
        // rola só a barra de abas na horizontal, sem mexer na rolagem da página
        const bar = l.parentElement;
        const left = l.offsetLeft - bar.offsetLeft;
        if (left < bar.scrollLeft || left + l.offsetWidth > bar.scrollLeft + bar.clientWidth) {
          bar.scrollTo({ left: left - 24, behavior: "smooth" });
        }
      }
    });
  });
}, { rootMargin: "-35% 0px -60% 0px" });
$$(".page section[id]").forEach((s) => observer.observe(s));

