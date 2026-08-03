<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Verify locally before pushing

`main` is connected to Vercel, so every push deploys straight to the live
site. Nothing reaches `main` until it has been proven on `localhost:3001`.

Required before any `git push`, in this order:

1. `npx tsc --noEmit` — must exit 0.
2. `npx eslint app components lib data` — no new errors. Pre-existing ones
   are listed below; do not add to them.
3. `npm run build` — must compile.
4. **Exercise the actual change on `localhost:3001`.** Not a test file, the
   real thing: load the page, click the button, submit the form, read the
   response. A green build is not evidence that a feature works.
5. For anything touching `/api/*`, hit the endpoint directly and check both
   the success path and at least one failure path.

Only then commit and push. If a change cannot be verified locally, say so
explicitly and explain what is untestable, rather than pushing and hoping.

## Secrets

Credentials live in `.env.local`, which is gitignored and MUST NOT be
committed, printed, or echoed into terminal output. `.env.example` documents
the variable names only. Before any push that touches env handling, confirm
no secret appears in `git diff --cached`.

## Known pre-existing lint errors

Four `react-hooks/set-state-in-effect` errors exist in `CountUp.tsx`,
`Cursor.tsx`, `Preloader.tsx`, and `StackPanel.tsx`. `npm run lint`
therefore exits non-zero. Treat that as the current baseline, not as
permission to add more.
