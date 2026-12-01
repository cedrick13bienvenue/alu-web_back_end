# Unittests in JS

## Description
Unit and integration testing in Node.js: test suites with Mocha, the Node
`assert` module and Chai's `expect`, spies and stubs with Sinon, hooks,
async tests with `done`, skipping tests, and integration tests against a
small Express server.

## Resources
- [Mocha documentation](https://mochajs.org/)
- [Chai](https://www.chaijs.com/api/)
- [Sinon](https://sinonjs.org/)
- [Express](https://expressjs.com/en/guide/routing.html)
- [Request](https://www.npmjs.com/package/request)

## Learning Objectives
By the end of this project, you should be able to explain, without Google:
- How to use Mocha to write a test suite
- How to use different assertion libraries (Node or Chai)
- How to present long test suites
- When and how to use spies and stubs
- What hooks are and when to use them
- How to unit test async functions
- How to write integration tests with a small node server

## Requirements
- All code executed on Ubuntu 18.04 using Node 12.x.x
- All files end with a new line
- Code uses the `.js` extension
- `npm run test *.test.js` passes with no warnings or errors

## Setup
```
npm install
```

## Tasks
| File | Description |
| --- | --- |
| `0-calcul.js` | `calculateNumber(a, b)` - rounds both numbers and adds them |
| `1-calcul.js` | `calculateNumber(type, a, b)` - `SUM`, `SUBTRACT`, or `DIVIDE` (`'Error'` on divide by 0) |
| `2-calcul_chai.js` | Same as `1-calcul.js`, tested with Chai |
| `utils.js` | `Utils.calculateNumber` |
| `3-payment.js` | `sendPaymentRequestToApi` - tested with a spy |
| `4-payment.js` | Same, tested with a stub and a console spy |
| `5-payment.js` | Same, tested with `beforeEach`/`afterEach` hooks |
| `6-payment_token.js` | `getPaymentTokenFromAPI` - tested with `done` |
| `7-skip.test.js` | Skips the failing test with `it.skip` |
| `8-api/` | Express server on port 7865 with `GET /` |
| `9-api/` | Adds `GET /cart/:id` (numeric ids only) |
| `10-api/` | Adds `GET /available_payments` and `POST /login` |

## Usage
```
npm test 0-calcul.test.js
npm run test *.test.js

cd 10-api && npm install
node api.js
npm test api.test.js
```
The `*-api` integration tests expect `node api.js` to be running in that
folder.
