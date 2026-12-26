# Virtual Physics (classes 6 to 11)

A separate web application of interactive physics experiments. It is plain HTML, CSS and JavaScript: no build step, no server program, no database and no login.

## Run it

Open `index.html` in a browser, or put the whole folder on any web host (Vercel, Netlify, GitHub Pages or a school server). On Vercel, choose the framework preset "Other" and leave the build command empty.

## What is where

| File | What it holds |
|---|---|
| `js/catalogue.js` | The list of experiments, each with the class it is designed for |
| `js/labs/` | One file per experiment |
| `js/science.js` | The numbers and formulas |
| `js/app.js` | The home page, class menu and common experiment layout |
| `css/app.css` | Colours and layout |
| `tests/science.test.js` | Checks of the formulas: `node tests/science.test.js` |

## Add an experiment

1. Add a row to `js/catalogue.js` with its class (`cls`), subject, unit, number and title. The left panel and the class page pick it up from there.
2. Create `js/labs/<id>.js`. Copy an existing one and keep the same parts: aim, picture, needs, html, table, learn, quiz, teacher and mount.
3. Add a `<script>` line for it in `index.html`, before `js/app.js`.

## Experiments

| Class | Subject | Experiment | State |
|---|---|---|---|
| 6 | Physics | 1. How small are the particles of matter? | Ready |
| 6 | Physics | 2. Is there space between the particles of matter? | Ready |
| 6 | Physics | 3. Do the particles of matter move? | Coming soon |
| 6 | Physics | 4. Do the particles of matter attract each other? | Coming soon |
