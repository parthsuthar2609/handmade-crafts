---
name: log-change
description: Record a project change in CHANGELOG.md and keep the structure map current. Use after any edit to code, content, config or assets, or when asked what has changed.
---

1. Add a bullet under today's date heading (`## YYYY-MM-DD`) at the top of `CHANGELOG.md`; create the heading if missing.
2. Say what changed in plain words, name the main files, and state how it was checked (or "not checked").
3. If folders or key files were added, moved or removed, update the Structure section in `CLAUDE.md`.
4. Never write secrets or values from `.env.local` into either file.

When asked what has changed, answer from `CHANGELOG.md` (and `git log` if the project has a repository).
