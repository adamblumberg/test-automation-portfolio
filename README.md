# Adam Blumberg: test automation portfolio

I'm a QA and automation leader with 15+ years of experience, including Director of Engineering, QA & Automation at AllTrails. This repository holds hands-on samples of my test automation work.

[![Tests](https://github.com/adamblumberg/test-automation-portfolio/actions/workflows/tests.yml/badge.svg?branch=master)](https://github.com/adamblumberg/test-automation-portfolio/actions/workflows/tests.yml)

> **This portfolio is being rebuilt.** This page describes only what is here today. Next up: more Planka tests, and a written test strategy.

## What's here

| Sample | What it covers | Tools | Runs automatically |
| --- | --- | --- | --- |
| [Planka tests](tests/) | Signing in to [Planka](https://github.com/plankanban/planka), an open-source project board, with a right and a wrong password | Playwright, TypeScript, Docker | Yes |
| [Pipeline](.github/workflows/tests.yml) | Checks types, starts Planka, runs its tests and saves the report | GitHub Actions | Yes |
| [Trello API workflow](api-tests/trello/) | Creates a board, lists and a card, moves the card, deletes the board, then confirms the board is gone | Postman, Newman | No, it needs a private key |
| [Demo store checks](ui-tests/store-navigation.spec.js) | 9 browser tests: key pages load, and the logo, a breadcrumb and search work | Playwright, JavaScript | No, the site is run by someone else |

## Run it

You need [Node.js](https://nodejs.org/) 20 or later and [Docker](https://docs.docker.com/get-started/get-docker/).

```bash
git clone https://github.com/adamblumberg/test-automation-portfolio.git
cd test-automation-portfolio
npm ci
npx playwright install chromium
```

**Planka tests**

```bash
npm run app:start
npm test
npm run app:stop
```

The first start downloads Planka, so it takes longer. While it is running, you can open it at http://localhost:3000 and sign in with `demo` / `demo`. To see the test report, run `npx playwright show-report reports/ui`.

**Other samples**

- `npm run test:store` runs the demo store checks.
- `npm run test:trello` runs the Trello workflow after you [add your own key](api-tests/trello/README.md).

## The pipeline

It runs on every pull request and every change to the main branch. If the type check or Planka's start fails, the tests don't run and the run turns red.

1. **Check types:** catches coding mistakes before anything slow starts.
2. **Start Planka:** a fresh, empty copy at a fixed version.
3. **Run the tests:** in Chromium, with no retries, so an unreliable test shows up as a failure.
4. **Save the report:** kept for 14 days, including screenshots and a trace of any failure. Open a run on the [Actions page](https://github.com/adamblumberg/test-automation-portfolio/actions) to download it.

## Known limits

- All browser tests run in Chromium only.
- The demo store checks use a [public site](https://ecommerce-playground.lambdatest.io/) that can change at any time. Six of them open a page by its address and check the heading. They don't test the menus that lead there.

## AI help

I use AI tools in this repository. Claude wrote the first version of the setup, the pipeline and the two sign-in tests. It also rewrote my earlier demo store checks and the script that runs the Trello workflow. Commits made with Claude name it as co-author.

## Earlier work

The previous version, with Cypress, Selenium (Java and JavaScript) and Jenkins samples, is on the [`archive/v1`](https://github.com/adamblumberg/test-automation-portfolio/tree/archive/v1) branch. It is kept for reference and isn't maintained, and some of its tests no longer pass.

## Contact

[LinkedIn](https://www.linkedin.com/in/ablumberg)
