/* Sinais e lados da partitura, comuns ao D1 e ao E1. */
const palco = projetos.filter(p => p.grupo !== "fotografia"), series = projetos.filter(p => p.grupo === "fotografia");
/* Criação à direita da linha, dança à esquerda, fotografia a toda a largura. */
const lado = p => p.grupo === "criacao" ? "dir" : p.grupo === "danca" ? "esq" : "meio";
/* Formas da notação Laban: retângulo (no lugar) e retângulos cortados (em direção). Sem imagens, o sinal fica vazio. */
function sinal(p, extra = "") {
  const n = Math.max(0, projetos.indexOf(p)) % 4, e = lado(p) === "esq";
  const d = ["M0 0H100V100H0Z", e ? "M0 22L100 0V100H0Z" : "M0 0L100 22V100H0Z", e ? "M0 50L100 0V100Z" : "M100 50L0 0V100Z", e ? "M0 0H45V30H100V100H0Z" : "M55 0H100V100H0V30H55Z"][n];
  return `<svg class="sinal${p.media?.length || p.capa ? "" : " vazio"} ${extra}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
}
const pt = () => lingua === "pt";
