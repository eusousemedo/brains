# Beatitude, portfolio of Beatriz Pereira

Static site, no build step. Open `index.html`.

| File | Purpose |
|---|---|
| `index.html` | The site: entrance, Sobre, Criação, Dança, Arquivo, Contacto and project pages |
| `conteudo.js` | All texts, projects, credits and media lists |
| `media/f/` | The five cut-out figures (WebP with transparency) that lead to each section |
| `pauta.js`, `pauta.css` | Only used by the earlier proposals |
| `comum.js`, `comum.css` | Language switch, galleries and photo viewer |
| `versoes.html`, `a1.html` to `e1.html` | Earlier proposals, not part of the site |

## Adding a project

1. Put photos in `media/g/` (JPG, about 1500 px on the long side) and videos in `media/v/` (MP4, under 25 MB).
2. In `conteudo.js`, copy the template at the top into `PROJETOS` and fill it in.

Only `id`, `titulo`, `ano` and `grupo` are required. The site places the project in its section, year and archive by itself.
Small copies in `media/p/` (640 px wide, same file name) are optional and make the pages load faster.

To view it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.
