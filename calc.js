// Cyprus rental tax + GESY calculator, tax year 2026. Runs in the browser; nothing is sent anywhere.
// Rules: 2026 scale, 20% allowance, GESY 2.65% of gross rent; GESY paid is deducted from taxable income up to 1/5 of it (art. 14).
// Money is integer cents so JS and Python (calc.py) give identical results.
(function (root) {
  "use strict";
  var BANDS = [[2200000, 0], [3200000, 20], [4200000, 25], [7200000, 30], [Infinity, 35]]; // upper bound (cents), percent
  var GESY_PCT_X100 = 265;        // 2.65 % as 265 / 10000
  var GESY_BASE_CAP = 18000000;   // EUR 180 000 in cents
  function roundDiv(n, d) { return Math.floor((2 * n + d) / (2 * d)); } // half up, n >= 0
  function toCents(eur) {
    if (typeof eur === "string") { eur = eur.replace(/\s/g, "").replace(",", "."); }
    var x = Number(eur);
    if (!isFinite(x) || eur === "" || eur === null) { return null; }
    return Math.round(x * 100);
  }
  function calc(grossEur, otherDeductionsEur, startedAfterJune) {
    var g = toCents(grossEur), d = toCents(otherDeductionsEur === undefined || otherDeductionsEur === "" ? 0 : otherDeductionsEur);
    if (g === null || d === null) { return { error: "not_a_number" }; }
    if (g < 0 || d < 0) { return { error: "negative" }; }
    if (g === 0) { return { error: "enter_amount" }; }
    var gesy = roundDiv(Math.min(g, GESY_BASE_CAP) * GESY_PCT_X100, 10000);
    var beforeGesy = Math.max(0, g - roundDiv(g * 20, 100) - d);   // rent x 0.8 - other deductions
    var gesyDeduction = Math.min(gesy, Math.floor(beforeGesy / 5));
    var taxable = beforeGesy - gesyDeduction;
    var tax = 0, lower = 0;
    for (var i = 0; i < BANDS.length; i++) {
      var upper = BANDS[i][0];
      if (taxable > lower) { tax += roundDiv((Math.min(taxable, upper) - lower) * BANDS[i][1], 100); }
      lower = upper;
      if (taxable <= upper) { break; }
    }
    var total = tax + gesy;
    var julC = startedAfterJune ? 0 : roundDiv(total, 2);
    var decC = startedAfterJune ? total : total - julC;
    return {
      gross_cents: g, taxable_cents: taxable, tax_cents: tax, gesy_cents: gesy,
      jul_cents: julC, dec_cents: decC,   // two payments 31.07 and 31.12 split 50/50, or one payment by 31.12 if the rent started after 30.06
      gesy_base_capped: g > GESY_BASE_CAP, gesy_deduction_cents: gesyDeduction
    };
  }
  var api = { calc: calc };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; } else { root.CyRentCalc = api; }
})(typeof self !== "undefined" ? self : this);
