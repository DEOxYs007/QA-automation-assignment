# Exploratory Findings

Exploration date: 2026-12-04. Target: `https://www.saucedemo.com`.

## Finding 1 — problem_user uses the same product photo for every item

- **Severity:** P2 (visual accuracy; shopping remains usable).
- **Account:** `problem_user` / `secret_sauce`.
- **Steps:** Sign in as `problem_user`; view the Products inventory.
- **Expected:** Each product card shows an image of the named product.
- **Actual:** All six cards show the same pug image. Their names, descriptions and prices remain different. The six image elements also resolve to the same `/assets/sl-404-Cq1a9k9X.jpg` resource.
- **Reproduced:** Yes, in a second inspection of the image sources.
- **Evidence:** [`problem_user-inventory.png`](evidence/problem_user-inventory.png).
- **Regression coverage:** `tests/ui/problem-user.spec.ts` checks that the six product images are distinct. It is marked as an expected failure until the app issue is fixed; a future unexpected pass flags the fix for review.

## Finding 2 — performance_glitch_user has a repeatable slow login

- **Severity:** P3 observation; no functional failure found.
- **Account:** `performance_glitch_user` / `secret_sauce`.
- **Steps:** Sign in and wait for the Products heading.
- **Expected:** The page reaches inventory promptly. No response-time target was supplied.
- **Actual:** Inventory became available in 5.46 s and 5.57 s in two runs. The same flow took 0.48 s and 0.43 s for `standard_user`. The inventory and interactions worked after the delay.
- **Assessment:** The delay is reproducible, but this specially named account appears intended to inject a performance slowdown. With no defined response-time target and no failed workflow, this is recorded as an observation rather than an application defect.
- **Evidence:** [`performance_glitch_user-inventory.png`](evidence/performance_glitch_user-inventory.png); timing measurements are recorded in this report.
