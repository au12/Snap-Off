# Checks and tools

Run them from the top of the repo. `./update.py check` runs what has to pass, and installs what they need the first time (`npm install --prefix scripts` does it by hand). Those that open the app take `APP=$PWD` in front, and Chrome.

| Script | What it does |
|---|---|
| `check-data.mjs FOLDER` | Finds wrong ids, tools, torque units, missing parts and dead ends in a car's data. In every check |
| `check-layout.mjs` | Everything in its place: folders, copies, imports, links in the guides. In every check |
| `resources.mjs check` | The library of repair sources: ids, states, units. In every check. `fetch` and `pages`: see `resources/README.md` |
| `eslint.config.mjs` | Finds unused and undefined names. In every check |
| `every-page.mjs` | Opens every page, check and step: errors, cut-off text, parts out of the picture. In every check |
| `see.mjs --job JOB` | Lists steps whose part is hidden or too small |
| `steps-once.mjs JOB FOLDER` | A picture of every step of a job |
| `pic.mjs OUT.png 'code'` | A picture of the app after running some code in the page |
| `follow.mjs .` | Ties views and labels to their part, after adding or changing a step |
| `new-car.mjs`, `put-model.mjs` | Start a car and give it its 3D files, see `car-src/README.md` |
| `replace_in_blend.py` | Puts finished objects into a big `.blend` |
| `test-*.mjs FOLDER` | One part of the app each: several cars (also on GitHub), what is on the car, saving, mouse and keys, the tool list. Pictures go to the folder |
| `serve.mjs` | Opens the app in Chrome for the others |

Add one only if it will be used again, with a line here. Scripts for a single use stay on your computer.
