/* Vantico Trust Center — dados de exemplo (lorem ipsum) e interações */

const CONTROLS = [
  { cat: "Infraestrutura", title: "Lorem ipsum dolor sit amet", desc: "Consectetur adipiscing elit, sed do eiusmod tempor." },
  { cat: "Infraestrutura", title: "Criptografia em repouso", desc: "Ut enim ad minim veniam, quis nostrud exercitation." },
  { cat: "Infraestrutura", title: "Criptografia em trânsito", desc: "Duis aute irure dolor in reprehenderit in voluptate." },
  { cat: "Organizacional", title: "Política de segurança", desc: "Excepteur sint occaecat cupidatat non proident." },
  { cat: "Organizacional", title: "Treinamento de conscientização", desc: "Sunt in culpa qui officia deserunt mollit anim." },
  { cat: "Organizacional", title: "Verificação de antecedentes", desc: "Curabitur pretium tincidunt lacus nulla gravida." },
  { cat: "Produto", title: "Autenticação multifator", desc: "Nullam varius turpis et commodo pharetra." },
  { cat: "Produto", title: "Controle de acesso por função", desc: "Integer in mauris eu nibh euismod gravida." },
  { cat: "Produto", title: "Registro de auditoria", desc: "Morbi leo risus, porta ac consectetur ac vestibulum." },
  { cat: "Dados", title: "Backup diário", desc: "Aenean eu leo quam pellentesque ornare sem lacinia." },
  { cat: "Dados", title: "Retenção e descarte", desc: "Vestibulum id ligula porta felis euismod semper." },
  { cat: "Dados", title: "Classificação de dados", desc: "Maecenas sed diam eget risus varius blandit." },
  { cat: "Monitoramento", title: "Testes de intrusão anuais", desc: "Cras justo odio, dapibus ac facilisis in egestas." },
  { cat: "Monitoramento", title: "Gestão de vulnerabilidades", desc: "Donec sed odio dui, etiam porta sem malesuada." },
  { cat: "Monitoramento", title: "Detecção de intrusão", desc: "Fusce dapibus tellus ac cursus commodo tortor." },
];

const DOCS = [
  { title: "Relatório Lorem Tipo II", desc: "Lorem ipsum dolor sit amet consectetur.", restricted: true },
  { title: "Certificado Ipsum 27001", desc: "Sed do eiusmod tempor incididunt.", restricted: false },
  { title: "Relatório de pentest", desc: "Ut enim ad minim veniam quis nostrud.", restricted: true },
  { title: "Política de privacidade", desc: "Duis aute irure dolor in reprehenderit.", restricted: false },
  { title: "Plano de continuidade", desc: "Excepteur sint occaecat cupidatat.", restricted: true },
  { title: "Questionário de segurança", desc: "Nulla vitae elit libero a pharetra.", restricted: true },
];

const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* Tema */
$("#theme-toggle").addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* Menu mobile */
const nav = $("#nav");
const menuBtn = $("#menu-toggle");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", false); }
});

/* Controles: filtros + busca */
const cats = ["Todos", ...new Set(CONTROLS.map((c) => c.cat))];
let activeCat = "Todos";

$("#control-filters").innerHTML = cats
  .map((c) => `<button class="chip${c === activeCat ? " is-active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`)
  .join("");

$("#control-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  activeCat = btn.dataset.cat;
  document.querySelectorAll(".chip").forEach((b) => b.classList.toggle("is-active", b === btn));
  renderControls();
});
$("#control-search").addEventListener("input", renderControls);

function renderControls() {
  const q = $("#control-search").value.trim().toLowerCase();
  const items = CONTROLS.filter(
    (c) => (activeCat === "Todos" || c.cat === activeCat) &&
      (!q || (c.title + " " + c.desc + " " + c.cat).toLowerCase().includes(q))
  );
  $("#controls-list").innerHTML = items
    .map((c) => `
      <div class="control">
        <span class="control__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg>
        </span>
        <div>
          <div class="control__title">${esc(c.title)}</div>
          <div class="control__desc">${esc(c.desc)}</div>
        </div>
        <span class="control__cat">${esc(c.cat)}</span>
      </div>`)
    .join("");
  $("#controls-empty").hidden = items.length > 0;
}
renderControls();

/* Documentos */
$("#docs-list").innerHTML = DOCS.map((d, i) => `
  <div class="doc">
    <div class="doc__icon">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>
    </div>
    <div class="doc__body">
      <div class="doc__title">${esc(d.title)}</div>
      <div class="doc__desc">${esc(d.desc)}</div>
    </div>
    ${d.restricted
      ? `<button class="btn btn--ghost btn--sm" data-request="${i}">
           <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
           Solicitar
         </button>`
      : `<a class="btn btn--primary btn--sm" href="#" onclick="return false">Baixar</a>`}
  </div>`).join("");

/* Modal */
const modal = $("#request-modal");
const form = $("#request-form");
const success = $("#form-success");

function openModal(doc) {
  $("#modal-doc").textContent = doc ? `Documento: ${doc.title}` : "";
  form.hidden = false;
  success.hidden = true;
  form.reset();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => form.querySelector("input").focus(), 50);
}
function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

$("#docs-list").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-request]");
  if (btn) openModal(DOCS[+btn.dataset.request]);
});
modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
form.addEventListener("submit", (e) => {
  e.preventDefault();
  form.hidden = true;
  success.hidden = false;
});

/* Link ativo no menu */
const links = [...nav.querySelectorAll("a")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));

$("#year").textContent = new Date().getFullYear();
