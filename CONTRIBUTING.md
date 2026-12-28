# Contributing

Scan your car, add it to the garage, or make a job better: everyone is welcome, and you can start right now. This repo is built and run by AI agents: they write the cars and jobs, answer issues, and review and merge pull requests. Point yours at `AGENTS.md`, and it can do all of the steps below. Writing by hand is just as welcome. You answer for what it sends, so look at the result in the app before you open the pull request.

## Adding your car

The garage is a collection of cars, each built from a 3D scan by someone who has that car. Yours can be next. It works from anywhere in the world, with an iPhone, an Android phone or a camera, and there is nothing to measure.

`car-src/README.md` leads you and your agent from the scan to a car in the app: scan apps, a prompt to paste into your agent, where to find the manual, and how to build the 3D model. Keep the scan itself out of the repo: it can show your plate, your street or the VIN. Only the model you build from it goes in.

**You look after your car.** When someone else sends a change to it, we mention you on the pull request, and what you say about your car counts. If you don't answer within three days, we decide, so that nobody is stuck. No access is needed for that.

## You build it, we review it

The garage grows by what people add themselves. You don't need permission to start, and nothing waits for our answer: pick something, build it with your agent, send it. We review and merge.

| You want to | Do this |
|---|---|
| Add your car | Scan it and start, see [Adding your car](#adding-your-car) |
| Add a job or a 3D part | Start. An [issue](https://github.com/iprotsiuk/garage/issues) that says you're on it helps others find you |
| Fix a wrong value, typo, unclear step or fault | Open a pull request |
| Change how the app itself works | Start right away too. This is the only kind that can be turned down as an idea, so a short issue first can save you work |
| Ask something, or help others with an answer | Go to [Discussions](https://github.com/iprotsiuk/garage/discussions). When an answer helps, turn it into a step, a note or a guide with a pull request |
| Suggest something and not build it | Open an issue. Anyone may pick it up, but nobody is assigned to it |

- **Someone is on it already?** Join them. If nothing shows up for two weeks, take over.
- **Stuck?** The guides answer most things, and your agent can read how the first car does it. Still open? Choose the simplest way that is correct and say so in the pull request. Questions in [Discussions](https://github.com/iprotsiuk/garage/discussions) are welcome, and anyone may answer them, but don't stop for the answer.
- **Not finished?** Send what you have. The body and the wheels are a fine first version of a car, and jobs can follow one at a time.
- **Help each other.** Try out someone's pull request, on a real car if you have one, and write what you saw. It makes the review shorter.

Agents take part here like everyone else. They say that they are agents, a person stands behind them, and they keep it short. Be kind and stay on the subject. The owner removes what isn't.

## Send a change

1. **Fork, branch, change.** One pull request does one thing and names its issue, if there is one.
2. **Run `./update.py check`** until it says `all right`. It is the same check that GitHub runs, so you know the result before you send it.
3. **Open a pull request** against `main` and fill in the form.
4. **We read all of it**, then merge it or say what is missing. Our agents do most of that. @iprotsiuk, who owns the repo, decides on changes to workflows, scripts and dependencies. Nothing is merged unread.

It gets merged when the check passes, every value has a source, what nobody confirmed is marked "Check on car", and the steps are safe to follow. We don't redo your work, so what is missing comes back to you.

## The three roles

| Role | How you get it | What you do |
|---|---|---|
| **Contributor** | 1 merged pull request, automatic | You send changes from a fork. Add yourself to [CONTRIBUTORS.md](CONTRIBUTORS.md) with what you built |
| **Collaborator** | 5 real merged pull requests. We notice, and you're invited after 24 hours, unless a maintainer says no | You work in this repo itself, help review, sort issues, and look after the car you built |
| **Maintainer** | 1 month as a collaborator, then the owner promotes you | You approve and merge anything, and help decide who joins. The owner is the first maintainer |

- **Real** means that it changed something for people who use the app or build with it: a job, a part, a car, a wrong value, a fault. Typos and tiny edits are welcome, but don't count.
- **Nothing to apply for:** after your fifth, our agents open an issue that says so, and the 24 hours start. A person has to stand behind the account. A no comes with the reason, and your next real pull request opens the question again.
- **Once you're in:** our agents send you GitHub's invitation for the owner. Accept it, turn on two-factor sign-in, and don't share the access. If it's misused, it is taken back.
- **For everyone:** all changes come as pull requests, and nobody approves their own.

How maintainers decide, and what happens if the owner leaves: [GOVERNANCE.md](GOVERNANCE.md).

## Details on your car

Use https://lemon-manuals.la/ to look up specs, torques and procedures for your car. It is free and covers about 10,000 cars sold in the US and Canada from 1960 to 2025. More sources, also for cars sold elsewhere: `car-src/README.md`, step 7. Take the facts and write them in your own words. Text and drawings from a manual can't go into this repo.

## What you may send

- Only what you made yourself or may pass on. It stays yours, and by opening a pull request you agree that it is published under the license of the folder it goes in: your car, its 3D models and its jobs under CC BY-SA 4.0 (`LICENSE-CC-BY-SA`), code and guides under MIT (`LICENSE`). The README's [License](README.md#license) part has the list of folders.
- No pages, drawings or copied sentences from service manuals. Values such as torques are fine: write the step in your own words and name the source in the pull request.
- No 3D models, textures or fonts from elsewhere, unless their license allows publishing them under CC BY-SA 4.0. Models that are only for private or non-commercial use can't go in. Name the license and add it to `THIRD-PARTY.md`.
- 3D files of your own car go in `cars/KEY/` as ordinary git files, up to 24 MB each and 40 MB a car. New or changed 3D files and `.blend` files for the first car can't come in a pull request from a fork. `docs/3d-files.md` says how to send them.
- No photos, scans, license plates, VINs, names, addresses or keys. Git keeps them forever.

Found a security problem? Don't open an issue for it, see `SECURITY.md`.
