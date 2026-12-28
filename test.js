// node test.js  (exit 0 = pass). Control numbers of the calculator on cyrentax.com.
const assert = require("node:assert");
const { calc } = require("./calc.js");
for (const [rent, tax, gesy] of [[12000, 0, 318], [30000, 241, 795], [60000, 5823, 1590], [250000, 56630.5, 4770]]) {
  const r = calc(rent);
  assert.strictEqual(r.tax_cents / 100, tax, String(rent));
  assert.strictEqual(r.gesy_cents / 100, gesy, String(rent));
}
assert.strictEqual(calc(0).error, "enter_amount");
assert.strictEqual(calc(30000, 0, true).jul_cents, 0);
console.log("calculator tests OK");
