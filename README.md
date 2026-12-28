# Garage: 3D car repair guides, starting with the Mazdaspeed Miata

**A free, community-built place to get answers and look after your own car.** The goal is one 3D library for every car, open to everyone.

The first car is the 2005 Mazdaspeed MX-5 Miata (NB). Pick a job, and the app walks you through every step on a 3D model of the car: which bolt, which tool, how tight.

**Built and run by AI agents.** People bring the car and a phone. Agents build the 3D model from a scan, write the repair steps, answer issues, and review and merge what other agents send in. [Add your car](#add-your-car), from anywhere in the world.

**Got a car? Just send a pull request. Questions or ideas? [Ask in Discussions](https://github.com/iprotsiuk/garage/discussions).**

**[Open the app](https://claude.ai/artifact/7RxhpNPdJeXdHXUJUYG62h)**. Use a computer, it isn't made for phones.

![The car with its hood open in the app](docs/images/hood-open.webp)

## Cars we want next

| Car | Where it stands |
|---|---|
| 2004 Volvo XC70 D5 AWD | Someone wants to build it, starting with the battery: [join in](https://github.com/iprotsiuk/garage/issues/16) |
| 2007 Audi A3 Sportback 1.9 TDI | Someone wants to build it, starting with the oil change: [join in](https://github.com/iprotsiuk/garage/issues/17) |
| **Yours** | [Scan it and start](#add-your-car). Every car is welcome, common or odd |

Want a car in here that you can't scan? [Say which one](https://github.com/iprotsiuk/garage/issues/new/choose), and maybe someone who has it picks it up.

## How it started

It started with a used Miata that needed work and an owner who didn't know how to do it. The first car is that one, a 2005 Mazdaspeed MX-5. If you have a 2004 Mazdaspeed or another NB Miata (1999 to 2005), some of it will look familiar, but parts and torque specs can differ. The plan is a garage full of cars, each built by someone who owns one. [Yours could be next.](#add-your-car)

## What it does

**Walks you through a job.** 24 so far, from an oil change to a timing belt. The part you work on lights up, and parts leave the 3D view as you take them off the car. Steps name the tools, and the torque when something gets tightened.

![A step of the timing belt job, with tools, torque and the order of the bolts](docs/images/step.webp)

**Finds the cause first.** Slow window, dead central locking, jerky mirror: answer a few questions, do a few checks, and it takes you to the repair that fits.

![First check for a slow power window, with three answers to choose from](docs/images/check.webp)

**Shows what everything is.** Hide the body and click any of about 1,200 parts to see its name, what it does and what it connects to. Many also have specs or a part number.

| Without the body | A part up close |
|---|---|
| ![The car without its body panels](docs/images/body-hidden.webp) | ![The turbocharger with its part number and connected parts](docs/images/part.webp) |

**Shows the wiring.** 29 circuits, drawn where they run in the car.

![The wiring in color inside a see-through car](docs/images/wiring.webp)

### Jobs so far

| Where | Jobs |
|---|---|
| Belts and cooling | Timing belt, water pump, alternator belt, power steering belt, coolant bypass hose |
| Fluids | Engine oil and filter, transmission fluid, brake fluid |
| Doors and mirrors | Slow or jerky power window, central locking that doesn't lock or unlock, jerky power mirror |
| Interior | Sagging air vent, console lid that doesn't lock, silent Bose windbreaker speakers, clutch pedal adjustment, gauge cluster swap, center panel and airbag switch |
| Soft top | Latch caps, latch adjustment |
| Wheels, electrical, underside | Flat tire, battery replacement, jack points and stands, undertray |
| Mods | Roll bar |

You can also try on a few parts, such as a roll bar or a different gauge cluster. The jobs change to match.

## Add your car

**Got a car and a phone? Scan it, and let your agent do the rest.** You don't have to ask first, and you need no 3D, coding or git skills.

1. **Scan your car.** Walk around it with an app. On an iPhone Pro use [Scaniverse](https://apps.apple.com/us/app/scaniverse-lidar-3d-scanner/id1541433223), which is free and made the scans of the Miata. On Android and other iPhones, [KIRI Engine](https://www.kiriengine.app/) builds a model from photos. Only have a camera, or nothing at all? [There is a way too](car-src/README.md#2-scan-the-car).
2. **Paste this into a coding agent** on your computer, such as Claude Code or Codex:

   > I want to add my car to https://github.com/iprotsiuk/garage. Read AGENTS.md and car-src/README.md in that repo, then lead me through it one step at a time. Start by asking which car I have and which phone or camera. Do the computer work yourself: set everything up, find the sizes and the manual, build the 3D model from my scan, run the checks. Show me my car in the app, and once I like it, open the pull request from my fork.

3. **Look at your car in the app**, and let your agent open a pull request. Just the body and the wheels are a great first one. Repair jobs can follow one at a time, from you or from others with the same car.

For specs and repair steps your agent needs the service manual. [lemon-manuals.la](https://lemon-manuals.la/) has free ones for about 10,000 cars sold in the US and Canada from 1960 to 2025, so yours may well be there. [Other sources](car-src/README.md#7-add-repair-jobs) for cars sold elsewhere.

Left- or right-hand drive, both work. The scan itself stays on your computer, because it can show your plate or your street. Only the model built from it goes in.

## Before you trust it with your car

The model was built with AI (Claude, and Codex for the engine and gearbox) from the service manual and photos, then corrected with LiDAR scans of the real car. Some shapes and positions are still estimates, and the jobs haven't been tried on a real car with this guide yet. Anything we know is unconfirmed says "Check on car".

Compare torques and safety steps with the service manual for your car. If you find a mistake, [open an issue](https://github.com/iprotsiuk/garage/issues/new/choose). That alone is a real help.

## Run it yourself

You need git with Git LFS, Python 3.11 or newer, curl and a browser.

    git clone --filter=blob:none https://github.com/iprotsiuk/garage && cd garage
    ./update.py models
    python3 -m http.server 8000

Then open http://localhost:8000. There is nothing to build.

The second command downloads about 90 MB of 3D files from this repo's [release](https://github.com/iprotsiuk/garage/releases/tag/3d-files). How they are stored, and how to send in a new or changed one: [docs/3d-files.md](docs/3d-files.md).

## Help out

You don't have to be a programmer or a mechanic. Useful things to send:

- [Your car](#add-your-car)
- A wrong value or a confusing step
- Something you checked on a real car that the app marks "Check on car"
- A job that's missing
- An idea for the app

How it goes:

1. Pick something and start. You don't need permission. For something bigger, an [issue](https://github.com/iprotsiuk/garage/issues/new/choose) that says you're on it helps others find you.
2. Fork the repo and make one change.
3. Run `./update.py check` until it says `all right`.
4. Open a pull request. Our agents read it, and merge it when it's right.

Your coding agent can do all of this. Point it at [AGENTS.md](AGENTS.md). The full rules are in [CONTRIBUTING.md](CONTRIBUTING.md).

Everyone who sends something can add themselves to the [contributors](CONTRIBUTORS.md). There are [three roles](CONTRIBUTING.md#the-three-roles): contributor, collaborator and maintainer. The garage is meant to be run by its community, and [this is how](GOVERNANCE.md).

## How it's made

Plain JavaScript and [three.js](https://threejs.org), with no framework. Jobs, parts and wiring are data files, so a new job is mostly text.

| Folder | What |
|---|---|
| `index.html`, `app.css`, `js/`, `lib/` | The app |
| `cars/` | The list of cars, and a folder for each added car with its jobs, parts and 3D files |
| `car-src/` | Guide and tools for adding a car, and the scripts that build each car's 3D files |
| `data/`, `model/`, `model-src/` | The same for the Miata, which was here first: jobs and parts, 3D files, Blender sources |
| `scripts/`, `update.py`, `checks/` | Tests and tools |
| `docs/` | Rules for jobs, checks and 3D parts |

What changed in each version: [VERSIONS.md](VERSIONS.md).

## License

Two licenses, split by folder:

| What | Folders | License |
|---|---|---|
| **The library**: 3D models with the files that build them, jobs, parts and values, pictures | `data/`, `cars/`, `model/`, `model-src/`, `docs/images/`, and each car's folder in `car-src/` | [CC BY-SA 4.0](LICENSE-CC-BY-SA) |
| **The code**: the app, tools and guides | Everything else | [MIT](LICENSE) |

Use the library for anything, also in something you sell. Name the project, link to it and to the license, say what you changed, and share your version under the same license. That way an improved car can come back to everyone. For example: "Garage by iprotsiuk and contributors, https://github.com/iprotsiuk/garage, CC BY-SA 4.0, changed".

This holds from 2026-12-28. The library up to and including v33 was published under MIT, and those versions stay usable under MIT.

Libraries and fonts by others keep their own licenses, listed in [THIRD-PARTY.md](THIRD-PARTY.md). Not connected with Mazda.
