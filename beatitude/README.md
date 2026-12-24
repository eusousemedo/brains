# Beatitude, portfolio of Beatriz Pereira

Five versions of the same site, sharing one content file.

| File | Version |
|---|---|
| `index.html` | Comparison page |
| `a1.html` | The score |
| `b1.html` | The floor |
| `c1.html` | The curtain |
| `d1.html` | The postcards |
| `e1.html` | Dance can be… |
| `conteudo.js` | All texts, projects, credits and media lists |
| `comum.js`, `comum.css` | Shared language switch, galleries and photo viewer |

## Adding a project

1. Put photos in `media/g/` (JPG, about 1500 px on the long side) and videos in `media/v/` (MP4, under 25 MB).
2. In `conteudo.js`, copy the template at the top into `PROJETOS` and fill it in.

Only `id`, `titulo`, `ano` and `grupo` are required. Every version places the project by itself.
Small copies in `media/p/` (640 px wide, same file name) are optional and make the pages load faster.

To view it locally, run `python3 -m http.server` in this folder and open http://localhost:8000.
