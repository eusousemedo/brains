# Beatitude, portfolio of Beatriz Pereira

Static site, no build step. Open `index.html`.

| File | Purpose |
|---|---|
| `index.html` | The site: entrance, Sobre, Criação, Dança, Arquivo, Contacto and project pages |
| `conteudo.js` | All texts, projects, credits, media lists and the entrance photos |
| `pauta.js`, `pauta.css` | The staff and its signs |
| `comum.js`, `comum.css` | Language switch, galleries and photo viewer |
| `versoes.html`, `a1.html` to `e1.html` | Earlier proposals, not part of the site |

## Adding a project

1. Put photos in `media/g/` (JPG, about 1500 px on the long side) and videos in `media/v/` (MP4, under 25 MB).
2. In `conteudo.js`, copy the template at the top into `PROJETOS` and fill it in.

Only `id`, `titulo`, `ano` and `grupo` are required. The site places the project in its section, year and archive by itself.
Small copies in `media/p/` (640 px wide, same file name) are optional and make the pages load faster.

To view it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Site no ar

- https://beaatitudes.com (e `www`), alojado no Cloudflare com o nome `beatitude`.
- `wrangler.jsonc` tem a configuração; `.assetsignore` diz o que não vai para o ar (propostas antigas, notas).
- `servidor/video.js` responde aos pedidos parciais de vídeo, sem os quais o iPhone e o Safari não os tocam.
- Cada vídeo tem de ter menos de 25 MB.
- Para atualizar, dentro desta pasta: `npx wrangler deploy`.
- **Escondido dos motores de busca:** `_headers` envia `noindex` em tudo. Quando a Beatriz aprovar, apagar esse ficheiro e atualizar o site.
