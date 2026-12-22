---
name: check-project
description: Verify the site still works after changes. Use before reporting a change as done or before deploying.
---

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm run build` (before deploying; stop the dev server you started first)
4. Start the `dev` configuration in `.claude/launch.json` and open the pages you changed.
5. Report failures with their output. Say which steps were skipped.
