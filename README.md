# red-test-starter

A tiny web shop with Playwright's own starter project: its test, its three browsers and its GitHub workflow. It exists to try why-is-my-test-red (https://github.com/why-is-my-test-red/playwright) the way a new user would, so some of its builds fail on purpose. Prices are in euros.

```bash
npm ci
npx playwright install
npx playwright test
```

The shop runs on http://localhost:3000.

Run one test with npx playwright test -g total.
