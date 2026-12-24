<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Agent Guidelines

Rules for AI agents and contributors working in this repository.

### Project structure

The project structure is described in [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md). Read it before starting work and keep it up to date when the structure changes.

### Workflow

- Active development happens in `dev`. Analyze and branch from `dev` unless another branch is named; do not judge the project state by the default branch. Pull requests target `dev`.
- A question or a review request is read-only: answer it without editing code. Report the bugs you find instead of tagging them.

### Rules

- Write comments, documentation, descriptions and Markdown files in English.
- Do not comment obvious code whose logic speaks for itself.
- Mark placeholders and known bugs with `FIXME: <comment>`.
- Mark future tasks and places that require a decision with `TODO: <comment>`.
- Add the migration stage to a tag when the work belongs to one: `TODO: [StageN] <comment>`. Planned work is a `TODO`, even when it is not blocked.
- Use descriptive names and avoid ambiguous ones.

### Checks

Run before finishing a change: `npx tsc --noEmit` and `npm run lint`.

### Debugging BFF errors

- Backend and Identity endpoints come from `.env.local`, which is not in git. `src/lib/config.ts` reads them with `process.env.X!`, so a missing or renamed variable silently becomes `undefined`.
- On a 404, compare the final URL (`BACKEND_URL` + the endpoint variable) with the backend route. The `/api` prefix must appear exactly once.
- In development `src/lib/server/errors.ts` logs every upstream error with its full URL to the `next dev` terminal, not to the browser console.
- When a change adds or renames an environment variable, list it in the summary of the change.

### Architecture reviews

- Read the current code first and cite `file:line`; general best practice alone is not an argument.
- Start with the verdict (keep or change), then explain the mechanism behind it.
- Separate what to change now from what can wait, and name the condition that would make it necessary.
- State the cost of every new service, database or dependency. Prefer the existing stack while it is sufficient.
- Say which conclusions were measured or verified and which come only from reading the code.

### TODO / FIXME reports

- Search the source for both tags and read the known issues and plans in `PROJECT_STRUCTURE.md`. Skip `node_modules` and `.next`.
- Report a table sorted by importance: tag, `file:line`, summary, impact.
- For release readiness, assess business logic only: logic that exists in the code but is disabled by configuration is not a gap.
- List missing functionality that has no tag separately.
