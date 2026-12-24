/* Funções partilhadas pelas cinco versões. O conteúdo está em conteudo.js. */
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lingua = "pt";
try { lingua = localStorage.getItem("lingua") === "en" ? "en" : "pt"; } catch {}

const t = o => o == null ? "" : typeof o === "string" ? o : (o[lingua] || o.pt || o.en || "");
const U = {
  criacao: { pt: "Criação", en: "Creation" }, danca: { pt: "Dança", en: "Dance" }, fotografia: { pt: "Fotografia", en: "Photography" },
  sobre: { pt: "Sobre", en: "About" }, contacto: { pt: "Contacto", en: "Contact" }, arquivo: { pt: "Arquivo", en: "Archive" }, tudo: { pt: "Tudo", en: "All" },
  fechar: { pt: "Fechar", en: "Close" }, anterior: { pt: "Anterior", en: "Previous" }, seguinte: { pt: "Seguinte", en: "Next" },
  outra: { pt: "English", en: "Português" }, embreve: { pt: "Este projeto ainda não tem imagens publicadas.", en: "No images have been published for this project yet." },
  fotografiade: { pt: "Fotografia de", en: "Photography by" }
};
const ORDEM = { criacao: 0, danca: 1, fotografia: 2 };
const projetos = [...PROJETOS].sort((a, b) => b.ano - a.ano || ORDEM[a.grupo] - ORDEM[b.grupo]);
const porId = id => projetos.find(p => p.id === id);
const fotos = p => (p.media || []).filter(m => typeof m === "string");
const filme = p => (p.media || []).find(m => m.video);
const capa = p => fotos(p)[0] || filme(p)?.capa || "";
const legenda = p => [t(p.tipo), p.com].filter(Boolean).join(", ");

/* p = miniatura (media/p). Se não existir miniatura, usa a fotografia grande. */
const img = (nome, tam = "p", alt = "", extra = "") =>
  `<img src="media/${tam}/${nome}.jpg" alt="${alt}" ${extra} onerror="this.onerror=null;this.src='media/g/${nome}.jpg'">`;
const paragrafos = o => t(o).split("\n").filter(Boolean).map(x => `<p>${x}</p>`).join("");
const ficha = p => p.ficha?.length ? `<dl class="ficha">${p.ficha.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join("")}</dl>` : "";
const insta = p => p.insta ? `<p><a href="https://www.instagram.com/${p.insta}/" target="_blank" rel="noopener">@${p.insta}</a></p>` : "";
const tagVideo = m => `<video controls playsinline preload="none" poster="media/g/${m.capa}.jpg" src="media/v/${m.video}.mp4"></video>`;
/* Excerto curto e sem som, para as capas. */
const curto = p => { const f = filme(p); return f?.curto && !calmo ? `<video class="curto" muted loop playsinline autoplay poster="media/g/${f.capa}.jpg" src="media/v/${f.curto}.mp4" aria-hidden="true"></video>` : ""; };
const galeria = (p, lista = p.media) => lista?.length
  ? `<div class="galeria" data-galeria="${p.id}">${lista.map((m, i) => m.video ? `<div class="filme">${tagVideo(m)}</div>` : `<button data-ver="${p.id}:${m}" aria-label="${p.titulo}, ${lingua === "pt" ? "ampliar fotografia" : "enlarge photograph"} ${i + 1}">${img(m, "g", "", 'loading="lazy"')}</button>`).join("")}</div>` : "";
const email = () => `<a href="mailto:${PESSOA.email}">${PESSOA.email}</a>`;
const instagram = () => `<a href="https://www.instagram.com/${PESSOA.instagram}/" target="_blank" rel="noopener">@${PESSOA.instagram}</a>`;
const claro = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b > .179; };
const cor = p => p.cor || "#d9d9d6";
const sobreCor = p => claro(cor(p)) ? "#000" : "#fff";
const vizinho = (p, d, lista = projetos) => lista[(lista.indexOf(p) + d + lista.length) % lista.length];

/* Visor de fotografias, com teclado e botões. */
const visor = document.createElement("dialog");
visor.id = "visor";
document.body.append(visor);
let vis = null;
function ver(lista, i, titulo) { vis = { lista, i, titulo }; mostraVisor(); if (!visor.open) visor.showModal(); }
function mostraVisor() {
  const { lista, i, titulo } = vis, m = lista[i];
  visor.setAttribute("aria-label", titulo);
  const foco = document.activeElement?.dataset?.v;
  visor.innerHTML = `<div class="palco">${m.video ? tagVideo(m) : img(m, "g", titulo)}</div><nav><span aria-live="polite">${titulo}, ${i + 1}/${lista.length}</span>${lista.length > 1 ? `<button data-v="-1">${t(U.anterior)}</button><button data-v="1">${t(U.seguinte)}</button>` : ""}<button data-v="0">${t(U.fechar)}</button></nav>`;
  if (foco) visor.querySelector(`[data-v="${foco}"]`)?.focus();
}
const passaVisor = d => { vis.i = (vis.i + d + vis.lista.length) % vis.lista.length; mostraVisor(); };
visor.addEventListener("click", e => { const b = e.target.closest("[data-v]"); if (b) +b.dataset.v ? passaVisor(+b.dataset.v) : visor.close(); else if (e.target.classList.contains("palco")) visor.close(); });
visor.addEventListener("keydown", e => { e.stopPropagation(); if (e.target.tagName !== "VIDEO" && vis.lista.length > 1) { if (e.key === "ArrowRight") passaVisor(1); if (e.key === "ArrowLeft") passaVisor(-1); } });
visor.addEventListener("close", () => visor.replaceChildren());

document.addEventListener("click", e => {
  const b = e.target.closest("[data-ver]");
  if (b) {
    const [id, m] = b.dataset.ver.split(":");
    const p = porId(id), l = p ? p.media : ARQUIVO;
    ver(l, Math.max(0, l.findIndex(x => (x.video || x) === m)), p ? p.titulo : t(U.arquivo));
  }
  if (e.target.closest("[data-lingua]")) {
    lingua = lingua === "pt" ? "en" : "pt";
    try { localStorage.setItem("lingua", lingua); } catch {}
    document.documentElement.lang = lingua === "pt" ? "pt-PT" : "en";
    dispatchEvent(new Event("lingua"));
  }
  /* Dentro da página de comparação, as ligações externas abrem através dela. */
  const a = e.target.closest("a[href]");
  if (a && window.parent !== window && /^(https:|mailto:)/.test(a.href) && !a.href.startsWith(location.origin)) { e.preventDefault(); window.parent.postMessage({ ligacao: a.href }, "*"); }
});
document.documentElement.lang = lingua === "pt" ? "pt-PT" : "en";
const rota = () => decodeURIComponent(location.hash.slice(1));
const vai = h => { location.hash = h; };

/* Dá a cada fotografia da galeria o espaço da sua proporção real. */
document.addEventListener("load", e => { const i = e.target; if (i.tagName === "IMG" && i.closest(".galeria") && i.naturalHeight) i.closest(".galeria>*").style.setProperty("--r", i.naturalWidth / i.naturalHeight); }, true);
