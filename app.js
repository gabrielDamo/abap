// =========================
// 1) DADOS DOS PROJETOS
// =========================
const PROJECTS = [
  {
    id: "alv",
    title: "Projeto ALV Report",
    desc: "Relatório ALV com filtros, layout e organização de saída.",
    tags: ["ABAP", "ALV"],
    cover: "assets/capas/alv.jpg",
    rootLabel: "projetos/projeto-alv/",
    openUrl: "projetos/projeto-alv/index.html",
    files: [
      { name: "index.html", type: "html", url: "projetos/projeto-alv/index.html" },
      { name: "style.css",  type: "css",  url: "projetos/projeto-alv/style.css" },
      { name: "app.js",     type: "js",   url: "projetos/projeto-alv/app.js" },
      { name: "README.txt", type: "txt",  url: "projetos/projeto-alv/README.txt" },
    ],
  },
];

// =========================
// 2) ITENS DA SINTAXE / CONCEITOS
// (você vai só adicionando aqui)
// =========================
const SYNTAX = [
  {
    title: "Variáveis (DATA) e Tipos",
    desc: "Como declarar variáveis, tipos básicos e exemplos práticos.",
    url: "sintaxe/variaveis.html"
  },
  {
    title: "IF / ELSE / CASE",
    desc: "Condições em ABAP com exemplos simples.",
    url: "sintaxe/condicoes.html"
  },
  {
    title: "LOOP / READ TABLE / APPEND",
    desc: "Internal tables: leitura, loop e inserção.",
    url: "sintaxe/internal-tables.html"
  },
];

const CONCEPTS = [
  {
    title: "Boas práticas",
    desc: "Padrões de código e organização no ABAP.",
    url: "conceitos/boas-praticas.html"
  },
  {
    title: "Performance (dicas)",
    desc: "Evitar SELECT dentro de LOOP, índices, etc.",
    url: "conceitos/performance.html"
  }
];

// =========================
// 3) ICONES
// =========================
function iconForType(type){
  switch(type){
    case "html": return "🟧";
    case "css": return "🟦";
    case "js":  return "🟨";
    case "pdf": return "📄";
    case "img": return "🖼️";
    case "txt": return "📝";
    default:    return "📁";
  }
}
function labelForType(type){
  switch(type){
    case "html": return "Página";
    case "css": return "Estilo";
    case "js": return "Script";
    case "pdf": return "PDF";
    case "img": return "Imagem";
    case "txt": return "Texto";
    default: return "Arquivo";
  }
}

// =========================
// 4) ROTAS HOME/PASTAS
// =========================
const routes = ["home", "pastas"];
const views = {
  home: document.getElementById("view-home"),
  pastas: document.getElementById("view-pastas"),
};
const navLinks = Array.from(document.querySelectorAll(".nav__link"));

function setRoute(route) {
  if (!routes.includes(route)) route = "home";
  Object.values(views).forEach(v => v.classList.remove("is-active"));
  views[route].classList.add("is-active");
  navLinks.forEach(a => a.classList.toggle("is-active", a.dataset.route === route));
}
function handleHash() {
  const hash = (location.hash || "#home").replace("#", "");
  setRoute(hash);
}
window.addEventListener("hashchange", handleHash);
handleHash();

document.getElementById("year").textContent = new Date().getFullYear();

// =========================
// 5) RENDER PROJETOS
// =========================
const pastasGrid = document.getElementById("pastasGrid");

function renderPastas(){
  if(!pastasGrid) return;

  pastasGrid.innerHTML = PROJECTS.map(p => `
    <article class="pcard">
      <div class="pcard__cover">
        <img src="${p.cover}" alt="Capa do ${p.title}"
          onerror="this.style.display='none'; this.parentElement.style.background='rgba(59,130,246,.18)';">
      </div>

      <div class="pcard__body">
        <h3 class="pcard__title">${p.title}</h3>
        <p class="pcard__desc">${p.desc}</p>

        <div class="pcard__meta">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join("")}
        </div>

        <div class="pcard__actions">
          <button class="btn btn--primary" data-open-files="${p.id}">Ver projeto</button>
        </div>
      </div>
    </article>
  `).join("");
}
renderPastas();

// =========================
// 6) RENDER LISTAS (SINTAXE / CONCEITOS)
// =========================
function renderList(containerId, items){
  const el = document.getElementById(containerId);
  if(!el) return;

  el.innerHTML = items.map(it => `
    <div class="item">
      <div class="item__left">
        <div class="itemicon">📄</div>
        <div>
          <div class="itemtitle">${it.title}</div>
          <div class="itemdesc">${it.desc}</div>
        </div>
      </div>

      <div>
        <a class="btn btn--primary" href="${it.url}" target="_blank" rel="noopener">Abrir</a>
      </div>
    </div>
  `).join("");
}
renderList("syntaxList", SYNTAX);
renderList("conceptsList", CONCEPTS);

// =========================
// 7) PASTAS INTERNAS (tabs)
// =========================
const folderTabs = Array.from(document.querySelectorAll(".foldertab"));
const folderViews = Array.from(document.querySelectorAll("[data-folder-view]"));

function setFolder(folder){
  folderTabs.forEach(btn => {
    const active = btn.dataset.folder === folder;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  folderViews.forEach(v => {
    v.classList.toggle("is-active", v.dataset.folderView === folder);
  });
}

document.addEventListener("click", (e) => {
  const tab = e.target.closest(".foldertab");
  if(tab){
    setFolder(tab.dataset.folder);
  }
});

// =========================
// 8) MODAL (ARQUIVOS DO PROJETO)
// =========================
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalPath = document.getElementById("modalPath");
const modalFiles = document.getElementById("modalFiles");
const modalOpenProject = document.getElementById("modalOpenProject");

function openModal(project){
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden","false");

  modalTitle.textContent = project.title;
  modalPath.textContent = project.rootLabel || "—";
  modalOpenProject.href = project.openUrl;

  modalFiles.innerHTML = project.files.map(f => `
    <div class="fileitem">
      <div class="fileitem__left">
        <div class="fileicon">${iconForType(f.type)}</div>
        <div>
          <div class="filename">${f.name}</div>
          <div class="filehint">${labelForType(f.type)}</div>
        </div>
      </div>

      <div class="fileactions">
        <a class="btn btn--primary" href="${f.url}" target="_blank" rel="noopener">Abrir</a>
      </div>
    </div>
  `).join("");
}

function closeModal(){
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden","true");
}

document.addEventListener("click", (e) => {
  const openBtn = e.target.closest("[data-open-files]");
  if(openBtn){
    const id = openBtn.getAttribute("data-open-files");
    const project = PROJECTS.find(p => p.id === id);
    if(project) openModal(project);
    return;
  }

  if(e.target.closest("[data-close='true']")){
    closeModal();
  }
});

document.addEventListener("keydown", (e) => {
  if(e.key === "Escape" && modal.classList.contains("is-open")){
    closeModal();
  }
});
// ===== Accordion Carreira (Home) =====
(function careerAccordion(){
  const btn = document.getElementById("btnCareer");
  const panel = document.getElementById("careerPanel");
  if(!btn || !panel) return;

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!isOpen));
    panel.hidden = isOpen;
  });
})();
// ===== Carreira grande (painel na esquerda) =====
(function careerBigPanel(){
  const btnOpen = document.getElementById("btnOpenCareer");
  const btnClose = document.getElementById("btnCloseCareer");
  const panel = document.getElementById("careerPanelBig");

  if(!btnOpen || !panel) return;

  function open(){
    panel.hidden = false;
    // opcional: desce um pouco pra mostrar o painel
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function close(){
    panel.hidden = true;
  }

  btnOpen.addEventListener("click", open);
  if(btnClose) btnClose.addEventListener("click", close);
})();