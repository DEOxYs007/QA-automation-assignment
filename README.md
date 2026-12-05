# QA Automation Assignment

This project contains automated checks for the Sauce Demo website and the Restful Booker API. It uses Playwright with TypeScript.

## Requirements

- Node.js 20 or newer and npm
- Internet access to the two public demo systems
- Do not load-test either public service

## Setup (Windows PowerShell)

```powershell
cd H:\qa-assignment
npm install
npx playwright install chromium
```

## Run

```powershell
npm test
npm run test:ui
npm run test:api
npm run test:legacy
npm run test:smoke
npm run test:regression
npm run lint
```

Repeat the corrected legacy tests under parallel workers:

```powershell
npx playwright test tests/legacy --repeat-each=10 --workers=4
```

Set optional endpoints with `$env:UI_BASE_URL` and `$env:API_BASE_URL` before running.

## How the tests are organized

- Reusable page classes hold the common website actions, such as signing in, sorting products, and opening the cart.
- Every test gets its own browser session and signs in separately. This prevents one test's cart from changing another test's result.
- Tests use Playwright's role and label locators where possible, plus Sauce Demo's product-page selectors. Assertions wait for the expected result instead of relying on fixed pauses.
- The API helper groups the booking requests in one place. The booking test creates a record, reads and updates it, then deletes it even if an earlier check fails.
- The usernames and passwords are the public demo credentials supplied in the assignment.
- Local tests do not retry automatically. GitHub Actions may retry failures twice to help diagnose temporary issues.

## The four corrected legacy tests

1. **login works** — a fixed 3-second sleep and boolean visibility check were timing-sensitive and could fail on slow networks. Replaced with awaited interaction and a retrying visible assertion.
2. **add item to cart** — module-level shared count leaked across tests, XPath was brittle, the click was not awaited, and a nullable badge was not safely asserted. Removed shared state, used a stable button locator, and asserted the rendered badge.
3. **cart has two items** — used the glitch account, rewrote a shared count, and asserted `count >= 0`, which always passes. Uses a fresh standard account context and checks the badge and exactly two cart rows.
4. **sort by price low to high** — only checked that results existed. It now compares displayed numeric prices to their sorted order.

Two practices to prevent these issues: keep each test's data and browser context isolated; use awaited user-facing actions and assertions that can fail when the behavior is wrong.

## Exploratory checks

Exploration with `problem_user` confirmed that all six product cards display the same pug image. The evidence, reproduction steps, severity and a regression test are in [BUG_REPORT.md](BUG_REPORT.md). The `performance_glitch_user` login took 5.46 s and 5.57 s in two runs, compared with 0.48 s and 0.43 s for `standard_user`; the workflow still completed. Because that account is designed to simulate a performance glitch and no response-time target was specified, this is documented as an observation, not a confirmed defect.

## Notes and limitations

- Live exploratory results are limited to the two named accounts and the date above; public demo behavior can change.
- The public Restful Booker service can be unstable or rate-limited. Invalid-payload behavior is expected to reject the request; verify the exact status against current API behavior.
- Tests target only public demo systems and make individual requests. They are not load tests.

## AI assistance

OpenAI Codex assisted with the initial framework, tests, documentation, and test runs. I ran the login and cart/checkout tests myself and studied how those checks work. I am continuing to review the remaining code so I can explain the full project.
