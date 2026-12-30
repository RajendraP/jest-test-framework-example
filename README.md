# Jest practice

A runnable CommonJS project for exercising Jest's core features. The order
calculation is a teaching example, not production payment code.

## Setup

Install Node.js and npm; this project has been tested with Node.js 24. From
this directory, install the locked dependencies and run the tests:

```bash
npm ci
npm test
```

`npm ci` replaces `node_modules` using `package-lock.json`. Run `npm audit`
to inspect dependency advisories; review proposed changes before using
`npm audit fix --force`.

## Test reports

This project uses the following test reports:

| Report | Tool | Command | Output |
| --- | --- | --- | --- |
| JSON | Jest | `npm run test:json` | `reports/jest-results.json` |
| HTML | jest-html-reporters | `npm run test:html` | `reports/jest-report.html` |
| JUnit XML | jest-junit | `npm run test:junit` | `reports/junit.xml` |
| Allure HTML | allure-jest and Allure Report | `npm run test:allure`, then `npm run allure:generate` | `allure-report/index.html` |
| Coverage HTML | Jest | `npm run test:coverage` | `coverage/lcov-report/index.html` |

Use `npm run allure:open` to view the Allure report; its generator requires
Java. Alternatively, `npm run allure:serve` generates and opens a temporary
report. Allure results accumulate in `allure-results/`; remove that directory
before a run for fresh results. `allure:generate` replaces `allure-report/`.
The JSON, HTML, and JUnit commands overwrite their previous reports. The HTML
test report is separate from the HTML coverage report. The regular `npm test`
command does not generate these reports. Coverage measures executed code, not
test quality.

### Start with fresh reports

From this directory on macOS or Linux, remove generated reports, then run the
report commands you need:

```bash
rm -rf coverage reports allure-results allure-report
npm run test:coverage
npm run test:json
npm run test:html
npm run test:junit
npm run test:allure
npm run allure:generate
```

These commands rerun the tests for each report. Report directories are ignored
by Git. To reinstall dependencies as well, run `npm ci` before the report
commands.

## Exercises

The example implementation is in `src/order.js`; its tests are in
`test/order.test.js`. Open both files while working through the exercises:

1. **Test runner:** Run `npm test`. Run one group with
   `npm test -- --testNamePattern="checkout"`, or rerun tests as you edit with
   `npm test -- --watchAll`.
2. **Built-in assertions:** Find `toBe`, `toEqual`, `toThrow`, and
   `toHaveBeenCalledWith` in the tests. Change an expected value and observe
   the failure, then restore it.
3. **Built-in mocking:** `jest.fn()` replaces the shipping service.
   `mockResolvedValue` and `mockRejectedValue` control its responses;
   call assertions check how it was used.
4. **Test grouping:** `describe` groups subtotal and checkout tests.
   `beforeEach` gives each checkout test a fresh mock.
5. **Asynchronous testing:** Checkout tests use `async`/`await` with
   `resolves` and `rejects` to check successful and failed promises.
6. **Code coverage:** Run `npm run test:coverage`. Remove a test temporarily,
   rerun the command, and inspect the uncovered lines in the HTML report.
7. **BDD:** The checkout group uses `describe` and `it` to express observable
   behavior. Jest's `it` and `test` are equivalent; BDD is an approach to
   describing behavior, not a separate Jest mode.
8. **TDD:** Practice the red-green-refactor cycle below. Jest runs the tests;
   TDD is the development process of writing a failing test first.

### TDD exercise: a discount

1. Add this test inside the subtotal group in `test/order.test.js`:

   ```js
   test('subtracts a discount from a subtotal', () => {
     expect(applyDiscount(1000, 200)).toBe(800);
   });
   ```

2. Add `applyDiscount` to the destructured import at the top of the test
   file, then run `npm test`. The test fails because the function does not
   exist yet: **red**.
3. Implement and export `applyDiscount(subtotalCents, discountCents)` in
   `src/order.js`, then rerun the tests: **green**.
4. Improve the implementation or add edge-case tests while keeping the suite
   passing: **refactor**.

## References

- [Getting started](https://jestjs.io/docs/getting-started)
- [Matchers](https://jestjs.io/docs/using-matchers)
- [Mock functions](https://jestjs.io/docs/mock-functions)
- [Asynchronous tests](https://jestjs.io/docs/asynchronous)
- [CLI options](https://jestjs.io/docs/cli)
- [Allure Jest](https://allurereport.org/docs/jest/)
- [jest-junit](https://github.com/jest-community/jest-junit)
- [jest-html-reporters](https://github.com/Hazyzh/jest-html-reporters)
