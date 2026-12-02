# lb-to-kg

A slick Pound to Kilogram converter.

- Converts both ways, live as you type
- Uses the exact definition: **1 lb = 0.45359237 kg**
- Adjustable decimal places, quick presets, copy-to-clipboard
- Light and dark mode, no dependencies, no build step

## Run it

Open `index.html` through any static server (ES modules don't load over `file://`):

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Test

```bash
npm test
```

Uses Node's built-in test runner (Node 18+).
