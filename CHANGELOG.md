# Changelog

Newest first. One entry per change: what changed, which files, and whether it was checked.

## 2026-12-22
- Added the database backend: models for products, orders, messages and subscribers; products read from MongoDB
  with a fallback to the built-in list; `npm run db:seed`; checkout now requires valid product options.
  Checked: type check, lint, build and local requests without a database. Not checked against a real MongoDB.
- Fixed the README line that was saved in the wrong text encoding; set the GitHub remote. Checked: README diffs as text.
- Set up Git with a first commit of the whole project. Checked: `.env.local` is not tracked.
- Added `.claude/launch.json` to start the dev server. Checked: home page loads.
- Added `CLAUDE.md` (project map), this changelog and project skills in `.claude/skills/`.
