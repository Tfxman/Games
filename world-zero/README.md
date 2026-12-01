# WORLD ZERO — ことばの森

A rebuilt, Japanese-first browser RPG. Learn by reading the scene, noticing details, solving environmental mysteries, and choosing a response from fixed Japanese options.

## New foundation

The previous game implementation has been replaced with a smaller, purpose-built story engine. The new campaign begins in Japanese immediately. English is kept out of the main story and answer list; players can open a small glossary or request a clue when they need support.

### Gameplay

- **Japanese-first immersion:** scene descriptions, character dialogue, objectives, journal labels, feedback, and most interface text are Japanese.
- **Duolingo-inspired fixed choices:** every interaction begins with selectable Japanese answers. No typing, AI, or open-ended text evaluation is required.
- **Meaning after thinking:** answer explanations are shown after a choice, not beside the options.
- **Puzzle-led story:** investigate physical evidence, compare witness statements, infer a trail, read environmental clues, and solve sequence/order puzzles.
- **Choices with context:** plausible distractors are grammatical or meaningful phrases, but do not fit the immediate situation.
- **Optional support:** hints and a compact glossary are available without turning the story into an English walkthrough.
- **Progression:** earn XP, build a response streak, collect clues, and move through three chapters and an ending.
- **Local saves:** progress is stored in the current browser on the current device.

## Play

https://tfxman.github.io/Games/world-zero/

The rebuilt version is currently being prepared on a separate GitHub branch. The public Pages link will continue to show the current published version until the rebuild is merged into `main` and Pages deploys it.

## Technical notes

- One self-contained `index.html`; no build step.
- No AI service, API key, server, or network requests during play.
- Randomness is used only to shuffle answer positions, not to determine puzzle outcomes.
- The campaign currently contains eleven authored scenes across three chapters.
- Responses are curated for each scene; this is not a free-form Japanese grammar parser.
- No speech recognition, audio pronunciation scoring, or multiplayer yet.

## Project files

- `index.html` — rebuilt game
- `scripts/check-prototype.mjs` — checks campaign structure, offline behavior, save restoration, answer shuffling, and JavaScript syntax
- `docs/` — legacy design notes being revised to match this rebuild
