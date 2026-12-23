# onebank website, five options

Open `index.html` (double-click works), or run `python3 -m http.server 4173` here and open http://localhost:4173. The pill at the bottom switches options; keys 1 to 5 do the same. EN/ع switches language.

| # | File | Idea |
|---|---|---|
| 1 | index.html | In hand: one live 3D card and the working app behind it. Drag it, dock it in the phone, tap, freeze, put your name on it |
| 2 | cash.html | No card: the copy of In hand without any card. The money is liquid glass: pull it, throw it, split it, pour it, dock it in the app, freeze it |
| 3 | sabat.html | A Cairo building; the basket drops floor by floor |
| 4 | play.html | A working app you try before opening an account |
| 5 | horizon.html | One account frame, three places behind it: sea, desert, night |

Option 1: `js/object.js` runs the live card and the scroll, `js/phone.js` is the app. They share one state (name, finish, frozen, balance), so a change in one shows in the other. The 3D is three.js, bundled in `js/live.min.js`, nothing loaded from the web. Card maps are in `assets/live`, baked from the Blender cards with `tools/bake_live.py`, then packed and bundled from `tools/live-src` (needs `npm i three@0.170 sharp esbuild`).

Option 2: `js/liquid.js` draws the glass (plain WebGL), `js/cash.js` runs springs, scroll and gestures, `js/cash-phone.js` is its cardless app.

Five earlier options (Film, Two dots, Loud, After dark, Thread) were dropped and are not in this repo.

- Copy: English in the HTML, Arabic in `data-ar`.
- Shared: `css/base.css`, `js/core.js` (switcher, language, account form, frame player).
- The site needs no build and no Blender. The `.blend` files that `tools/` reads are kept outside this repo.
- Renders: `assets/seq` (from `blend/onebank_assets.blend`), `assets/cairo` (from `blend/onebank_cairo.py`), `assets/place` (from `blend/onebank_places.py`). Scripts in `tools/`.
- The account form is a prototype. It checks the input and sends nothing.
- Fonts are open licence (OFL): Alexandria, Archivo, Rakkas.
- After changing a file in `css` or `js`, raise the `?v=` number in the HTML so browsers fetch the new one.
