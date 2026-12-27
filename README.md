# Dar Zhar Café & Kitchen

A responsive, static digital menu in French, Moroccan Arabic, and English, with 36 sample dishes. It has no backend, account, ordering, or payment flow. Menu content is defined in `menu.js`; interface text and interactions are in `app.js`.

## Update the sample menu

Edit `menu.js` to change dish names, descriptions, prices, ingredients, allergens, and categories. Keep an entry for `fr`, `ar`, and `en` so the language switch stays complete. Sample prices are illustrative and shown in MAD.

Edit the `copy` object in `app.js` to change interface text. The neutral café cover photo is in `assets/dar-zhar-cover.jpg`. Each generated dish photo was cropped from its contact sheet, resized, and saved as an optimized JPEG in `assets/dishes/`. `app.js` maps each dish ID to its own image file.

## Run locally

Open `index.html` in a modern browser. The page uses local HTML, CSS, JavaScript, and image files; it does not load external assets or send visitor data.

## GitHub Pages

For a repository named `dar-zhar-demo` under `sarroumohamed`, the project URL follows the same pattern as the Rafahia example: `https://sarroumohamed.github.io/dar-zhar-demo/`.

GitHub says Pages is not intended or allowed as free hosting to run an online business or a website primarily facilitating commercial transactions. Use Pages for this fictional portfolio demo only; use a hosting service whose terms support a real restaurant's live menu.

