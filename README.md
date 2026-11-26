# CLI flags are ignored by projects

```sh
npm install

# without projects: only "no assertions" fails (expected)
npx vitest run --config vitest.no-projects.config.js --maxConcurrency=2 --execArgv=--no-warnings --expect.requireAssertions

# with projects: the flags are ignored
npx vitest run --maxConcurrency=2 --execArgv=--no-warnings --expect.requireAssertions
```
