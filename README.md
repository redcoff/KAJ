# Snake, and other client-side JavaScript

Coursework for [Client Applications in JavaScript (B0B39KAJ)](https://fel.cvut.cz/en/education/bk/predmety/31/32/p3132206.html) at CTU in Prague, FEE (2020). The main project is a Snake game in plain JavaScript.

![Snake](docs/snake.png)

## Snake (`semestralWork/`)

- Drawn on a canvas, written in ES modules without a framework
- Three difficulties: a faster snake scores more points and grows quicker
- Online leaderboard in Firebase Firestore, falling back to `localStorage` when it is unavailable
- Works offline thanks to a service worker

ES modules need a web server, so opening `index.html` directly will not work:

```bash
cd semestralWork/public && python3 -m http.server 8000
```

Then open <http://localhost:8000>, pick a difficulty and steer with the arrow keys.

[Project documentation](semestralWork/dokumentace.pdf) (in Czech)

## Homework

| Folder | Topic |
| --- | --- |
| `cv4/Coronagame` | Small canvas game about shooting viruses |
| `cv5` | WebSocket chat, Mapy.cz map and the Star Wars API |
| `cv6` | Menu and custom checkboxes in CSS |
| `cv7` | Page layout |
| `cv8` | Modal, side menu, transitions and sprite animation |
| `cv9` | SVG |
