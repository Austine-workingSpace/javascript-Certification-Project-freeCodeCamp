# Drum Machine

This is a simple music-pad webpage. Each pad plays a drum sound, and the name of the sound appears on the page when it is triggered.

## How to use it

- Click any of the nine pads, or press the letter printed on the pad.
- The supported keyboard keys are `Q`, `W`, `E`, `A`, `S`, `D`, `Z`, `X`, and `C`.
- The pad briefly highlights when activated.

The audio clips are hosted by freeCodeCamp, so an internet connection is needed to hear them.

## Run it

Open `index.html` in a browser. If your browser does not load it correctly from the file, start a local web server from this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project files

- `index.html` creates the buttons and audio clips.
- `styles.css` controls how the page and pads look.
- `script.js` connects clicks and keyboard presses to the sounds.

## What is happening behind the scenes?

Each pad contains an audio clip. When you click a pad or press its matching key, JavaScript starts that clip from the beginning and updates the display with the pad's name.
