# red-test-starter

A tiny web shop with Playwright's own starter project: its test, its three browsers and its GitHub workflow. It exists to try why-is-my-test-red (https://github.com/s-petrov8/why-is-my-test-red) the way a new user would, so some of its builds fail on purpose.

```bash
npm ci
npx playwright install
npx playwright test
```

The shop runs on http://localhost:3000.

Run one test with npx playwright test -g total.
