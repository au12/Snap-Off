# Repair sources

What Snap-Off's guides are built from: for each car, which documents cover it, what they say, how far to trust them and what is still missing. The first car is a 2016 BMW 435i xDrive Gran Coupe: its [jobs](bmw/4-series/f36/435i-xdrive-2016/JOBS.md) and [what to look up](bmw/4-series/f36/435i-xdrive-2016/LOOK-UP.md).

BMW's service bulletins are here as PDFs. Carmakers have to send theirs to NHTSA, the US road safety agency, which publishes them, and its [terms](https://www.nhtsa.gov/about-nhtsa/terms-use) say that information on its site may be distributed or copied. They are still © BMW. All other documents belong to companies that haven't said others may repost them, so here is a link to each, and one command downloads them to your computer. Everything else in this folder is our own words.

## Where things are

    resources/
      bmw/                                     maker
        4-series/f36/435i-xdrive-2016/         model, generation, variant: the car
        shared/engines/n55/                    what several BMWs have in common
        shared/transmissions/ga8hp45/
        shared/driveline/f3x-xdrive/
        shared/chassis/f3x/
        all-models/
      zf/8hp/                                  maker of a part

| File | What |
|---|---|
| `vehicle.json` | The car: month it was built, engine, transmission, `options` that change a repair, parts `fitted` later, and the shared folders it `uses` |
| `sources.json` | Every source: who made it, what it covers, which cars it fits, and whether somebody has read it |
| `values.json` | Torques, fluids, sizes and part numbers, each with its source and page |
| `jobs.json` | The repair jobs: what each is built from and what is missing |
| `JOBS.md`, `LOOK-UP.md` | The same to read. Written by the script |
| `files/` | BMW's bulletins, as NHTSA publishes them |
| `local/` | The other documents, once you have downloaded them. Git leaves it out |

The next car with an N55 engine puts `bmw/shared/engines/n55` in its `uses` and adds its id to the `fits` of every source that names it. Nothing is copied.

## Commands

    node scripts/resources.mjs check           # ids, sources, states, units, build dates and options, and which documents are in git
    node scripts/resources.mjs fetch           # downloads the other documents to local/, about 50 MB, and compares each with the one we used
    node scripts/resources.mjs pages           # writes JOBS.md and LOOK-UP.md again

## Sources

- `tier`: A, the maker of the car. B, the maker of the part, or a licensed manual. C, a professional guide. D, an owner or a forum.
- `fits`: the cars it names, or whose engine, transmission or chassis it covers. An empty list means a similar car: good for the order of work and for what a part looks like, not for values.
- `built`, `with`, `without`: the months of production and the options a bulletin is for. `check` compares them with each car it `fits`.
- `read`: `yes`, `part` or `no`. Somebody has to have read a source before a guide is built on it.
- `repost`: the document is in `files/`. Only for what NHTSA publishes, and not if BMW marked it confidential.
- `access`: `open` can be downloaded, `link` is a web page, `library` is free with a card from a library that has it. Then `buy` and `subscribe`. `signUp` marks a page that shows everything only after a free sign-up.
- `newer`: a later document that replaces it.

## Values

- `confirmed`: a tier A or B source that fits the car says so. Only these go into a guide as they are. All others get "Check on car" there.
- `matched`: two or more other sources agree.
- `unverified`: one source, and not an official one for this car.
- `conflict`: sources disagree. The newest document from the maker settles it. Until somebody has that, it stays a conflict.

## Jobs

- `ready`: BMW's or the part maker's own document covers the job for this car, and has been read.
- `draft`: the steps have been read and can be built now. `missing` says what to look up.
- `to read`: a guide was found, but nobody has read all of it.
- `needs source`: nobody has found the steps yet.

## Add a source

1. Look in this order: the maker of the car, the maker of the part, a licensed manual, a professional guide, an owner.
2. Put it in the folder of the part it is about. If only one car has it, put it in the car's folder.
3. Read its list of cars before you fill in `fits`. Some guides name the 435i but leave out xDrive.
4. Write in `covers` what it gives, in your own words. For an open document, add `file` and `sha256`.
5. Add its values with the page, bring the jobs up to date, then run `check` and `pages`.

## What stays out

- Documents without `repost`, scans, photos and VINs.
- Copies of manuals with no sign of permission, and sites that don't say who runs them or where their manuals come from. A public app can't rest on those.
- Text behind a sign-up or a paywall that we haven't signed up or paid for.
- Recalls, unless their repair steps help with a job.
