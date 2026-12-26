# Hassan Nawaz: portfolio

My personal website: a small hand-drawn room you can click around in, with my projects, work, education and a cat called Yoruichi.

Plain HTML, CSS and JavaScript. No framework, no build step, nothing to install.

## Run it

Open `index.html` in a browser, or start a small local server and go to http://localhost:8000:

```bash
python3 -m http.server 8000
```

## What is where

| File | What it does |
|---|---|
| `content.js` | All the words, links, projects, education and Yoruichi's answers |
| `index.html` | The page structure and the drawn room |
| `style.css` | Colours, sizes and layout. Light and dark colours are at the top |
| `script.js` | Builds the pages from `content.js`: room, lamp, window to Dresden, terminal, tea |
| `cat.js` | Yoruichi: her poses, where she sits (`PERCHES`) and the chat |
| `files/` | The CV as a PDF, and the picture of it shown on the resume page |
| `images/` | Photos, once there are some |

## Change something

- **Words, links, projects:** edit `content.js`. Most changes need nothing else.
- **Photos:** put them in `images/` and point `photo`, `image` or `gallery` at them in `content.js`.
- **CV:** replace both the PDF and its picture in `files/`.
- **Text sizes:** they use rem in steps of 4px. Keep new ones on those steps.

## Put it online

Any static host works, because it is only files. For GitHub Pages: Settings > Pages > deploy from the `main` branch. On a free GitHub account, Pages needs the repository to be public.
