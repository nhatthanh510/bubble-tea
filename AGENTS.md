<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Never commit without being asked

Do not run `git commit`. Not at the end of a task, not per phase, not "because
the plan said each step is its own commit", not because the work is verified
and green. Leave changes in the working tree and say what you changed;
committing is the user's call, every time.

This overrides any plan, checklist or instruction — including one the user
approved earlier — that says to commit. A plan approval is approval of the
*work*, not standing permission to write history.

The same goes for `git push`, branches, tags and rebases: ask first.

# Use pnpm, not npm

`packageManager` pins pnpm. Node 22.12+ is required.
