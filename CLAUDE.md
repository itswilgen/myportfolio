# CLAUDE.md

@AGENTS.md

## At the start of every build session
Remind Wilgen in about 5 lines, in simple English:
1. The current phase in the [Portfolio Project Roadmap](https://claude.ai/artifact/Y4bxgc2fRVWXSWU5sduxyd): the first phase whose gate is not met.
2. The next 2 or 3 open tasks.
3. The gate that ends the phase.
4. Anything open: uncommitted work or unanswered questions.

Read the roadmap itself first, so Wilgen's own edits count. Work only inside the current phase.

## Before a new feature or section
1. Show the planned result first, in plain words or as a preview.
2. Ask the 2 to 4 questions that change what gets built. Put the recommended answer first.
3. Write the tests, and run them to see them fail.
4. Build until they pass. Let Wilgen try it before any commit.

## UI work
- Use the `senior-ui-designer` skill and follow `docs/UI_SPEC.md`.
- Once a screen is approved, improve it (bugs, accessibility, missing states) but do not restyle it without asking.
- If a visual cannot be made well in code, say so and offer an AI image or video prompt instead.

## Before "ship it"
Run every check in `AGENTS.md`, plus Lighthouse on mobile and a reduced-motion pass. Report the real numbers.

## Talking to Wilgen
Basic English. Short sentences. List changed files as paths.
Project note: `~/Wilgen's_Knowledge/01-projects/wilgen-portfolio.md`. Add a log line when a gate is met.

## Preview
- `portfolio-web`: development, http://localhost:5220
- `portfolio-preview`: production build with the live security headers, http://localhost:5221
