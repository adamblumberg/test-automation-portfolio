# Adam Blumberg: test automation portfolio

I'm a QA and automation leader with 15+ years of experience, including Director of Engineering, QA & Automation at AllTrails. This repository holds hands-on samples of my test automation work.

> **This portfolio is being rebuilt.** This page describes only what is here today. Next up: a written test strategy, and a Playwright and TypeScript suite with a public GitHub Actions pipeline.

## What's here

| Sample | What it covers | Tools |
| --- | --- | --- |
| [Trello API workflow](api-tests/trello/) | Creates a board, lists and a card, moves the card, deletes the board, then confirms the board is gone | Postman, Newman |
| [Demo store checks](ui-tests/store-navigation.spec.js) | 9 browser tests: key pages load, and the logo, a breadcrumb and search work | Playwright, JavaScript |

## Run it

You need [Node.js](https://nodejs.org/) 20 or later.

```bash
git clone https://github.com/adamblumberg/test-automation-portfolio.git
cd test-automation-portfolio
npm install
```

**Browser tests**

```bash
npx playwright install chromium
npm run test:ui
```

To open the report afterwards, run `npx playwright show-report reports/ui`.

**API tests**

These need a free Trello account and your own API key. The [setup steps](api-tests/trello/README.md) take a few minutes.

```bash
npm run test:api
```

## Known limits

- The browser tests run in Chromium only, against a [public demo store](https://ecommerce-playground.lambdatest.io/) that someone else maintains. If the store changes, tests can fail without a change here. The rebuild moves to an app that runs locally at a fixed version.
- Six of the browser tests open a page by its address and check the heading. They don't test the menus that lead there.
- Nothing runs automatically yet.

## Earlier work

The previous version, with Cypress, Selenium (Java and JavaScript) and Jenkins samples, is on the [`archive/v1`](https://github.com/adamblumberg/test-automation-portfolio/tree/archive/v1) branch. It is kept for reference and isn't maintained, and some of its tests no longer pass.

## Contact

[LinkedIn](https://www.linkedin.com/in/ablumberg)
