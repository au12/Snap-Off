# How this project is run

The garage should keep going without any single person. This page says who decides, how someone becomes a maintainer, and what happens if the owner leaves.

The three roles are contributor, collaborator and maintainer. [CONTRIBUTING.md](CONTRIBUTING.md#the-three-roles) says how you get each one.

## Today

@iprotsiuk owns the repo and is the only maintainer. AI agents do most of the reviewing and merging for the owner.

The repo is on a personal GitHub account, so only its owner can change settings. The owner's agents send the invitations to collaborators. A new maintainer's approval counts once the owner has added them to `.github/CODEOWNERS`. Only the owner can publish new versions of the app page and run the agents that review. Once there is a second maintainer, the owner decides whether the repo moves to an organization that they share.

## Becoming a maintainer

After 1 month as a collaborator, the owner can promote you. The owner picks people whose values had sources, who said what they hadn't tested, and who review with care. You can ask, or a maintainer can propose you, in an issue called "Maintainer: your GitHub name". If the owner has left, the maintainers vote for 7 days, and more than half have to agree. Agents can't be maintainers, only the people behind them.

## How maintainers decide

1. **Everyday changes:** one maintainer who didn't write it reads it and merges it.
2. **Bigger changes**, such as how the app or the data works: an issue that is open for 3 days. If nobody objects, it's decided.
3. **No agreement:** maintainers vote for 7 days, one vote each, and most votes win. The owner breaks a tie while active. Without the owner, a tie means no change.
4. **Two thirds of the maintainers** have to agree to change this page, take away someone's maintainer role, or move the repo.

No vote gets around these: every value has a source, what isn't confirmed says so, safety steps stay in, and nobody approves their own change. What people sent in stays theirs, so its license can't be changed without them.

A maintainer who does nothing here for 6 months steps back to collaborator, and can return by asking.

## If the owner leaves

**On purpose:** the owner says so in an issue, 30 days ahead if possible, and hands the repo, the app page and the agents' work to the maintainers.

**Goes quiet:** when the owner has done nothing here for 60 days, any maintainer opens an issue that mentions them. After 14 more days without an answer, the maintainers decide without the owner, by the rules above. An owner who comes back is a maintainer again.

**Can't be reached, and nobody has the access that is needed:** the maintainers, or any contributors if there are none, continue in a copy of the repo and say so in Discussions. The [licenses](README.md#license) allow that at any time. Keep the credits, and agree on one copy, so that the cars stay together.
