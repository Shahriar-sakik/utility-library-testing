# Utility Library Testing

[![Coverage Status](https://coveralls.io/repos/github/Shahriar-sakik/utility-library-testing/badge.svg?branch=main)](https://coveralls.io/github/Shahriar-sakik/utility-library-testing?branch=main)

[![Unit Tests](https://github.com/Shahriar-sakik/utility-library-testing/actions/workflows/test.yml/badge.svg)](https://github.com/Shahriar-sakik/utility-library-testing/actions/workflows/test.yml)

## About

This repository tests the [JavaScript Utility Library](https://github.com/petri-rantanen/AT00CK37-3004) using SmartCart, a hypothetical online checkout, as the use case.

## Run the tests

Use Node.js 24 and npm. From the repository root, run the following commands.

```sh
npm ci
npm test
npm run coverage
```

Open `coverage/index.html` to inspect individual files. On each push, GitHub Actions runs the tests with coverage and submits `coverage/lcov.info` to Coveralls.

## Tested functions

| Source file | Functions | Checkout use |
| --- | --- | --- |
| `src/math/basicMathUtils.js` | `add`, `subtract`, `multiply` | Add delivery fees, deduct discounts and calculate line totals |
| `src/math/statisticsUtils.js` | `sum` | Calculate the cart subtotal |
| `src/arrays/basicArrayUtils.js` | `isEmpty` | Detect an empty cart |
| `src/validation/numberValidationUtils.js` | `isInteger`, `inRange` | Check quantities and order limits |
| `src/validation/emailValidationUtils.js` | `isEmail` | Check the customer email format |
| `src/dates/compareDateUtils.js` | `isBefore`, `isSameDay` | Check coupon expiry and same-day delivery |

## Coverage scope

The assignment limits direct testing to 10 functions across six files. The Coveralls badge measures coverage across all 47 JavaScript files under `src/`. A passing test run means the tested cases passed. Other functions, including those in the same files, can still have uncovered lines.
