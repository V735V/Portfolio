# My portfolio

Hi, I'm Hassan, a computer science master's student at TU Dresden. This is my portfolio website.

I didn't want another page with a list of links, so I made it a room you can click around in. My cat Yoruichi lives there. She's black with golden eyes, inspired by Yoruichi from Bleach, and she's asleep most of the time.

## Things to try

- Click the lamp to switch between light and dark mode.
- Click the window to fly to Dresden, where I live.
- Click the clock to see what time it is for me. It's bright when it's day in Dresden and dark when it's night.
- Click the computer to use a small terminal.
- Click Yoruichi and ask her about me.
- Pour some tea on the last page.
- Click the signpost next to the house to read the main page in German. The project pages are still English.

## Built with

Plain HTML, CSS and JavaScript. There is no framework and nothing to install.

## Tests

A real browser opens the site and uses it like a visitor: it opens every page, switches the lamp and the language, asks Yoruichi, pours the tea and checks that everything fits, from small phones to big screens. GitHub runs the tests in Chrome, Firefox and Safari's engine after every push.

To run them on your own computer you need Node.js:

```bash
cd tests
npm install
npx playwright install
npm test
```

The website itself doesn't need any of this.

## Where things are

| File | What's inside |
|---|---|
| `content.js` | All my texts, links, projects and Yoruichi's answers |
| `german.js` | The German texts. English is the default, and `?lang=de` at the end of the address opens German |
| `index.html` | The page and the drawn room |
| `style.css` | Colours, sizes and layout |
| `script.js` | The lamp, the window, the clock, the terminal, the tea and the project pages |
| `cat.js` | Yoruichi, her poses and the chat |
| `files/` | My CV |
| `files/fonts/` | The two fonts, Pixelify Sans and Instrument Sans, with their licences |
| `images/` | Photos |
| `tests/` | The tests |

## Branches

`main` is the finished version. I work on `dev` and move things over when I'm happy with them.
