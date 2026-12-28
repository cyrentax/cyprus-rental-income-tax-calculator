# Cyprus rental income tax calculator (tax year 2026)

This is the calculation code behind [cyrentax.com](https://cyrentax.com/), published so that anyone can check the numbers.

It estimates income tax and the GESY contribution on long-term rent from property in Cyprus for a non-resident landlord. Short-term lets (Airbnb, Booking) are not covered.

## Rules in the code

- A 20% allowance on gross rent, then any further deductions you enter.
- GESY at 2.65% of gross rent, on a base capped at €180,000 a year.
- GESY you pay is deducted from taxable income, up to one fifth of it.
- 2026 scale: 0% to €22,000; 20% to €32,000; 25% to €42,000; 30% to €72,000; 35% above.
- Two payments, on 31 July and 31 December. If the rent starts after 30 June, one payment by 31 December.

## Use it

```js
const { calc } = require("./calc.js");
const r = calc(30000);
console.log(r.tax_cents / 100, r.gesy_cents / 100); // 241 795
```

Amounts are whole cents. Run the check with `node test.js`.

Official sources and plain-language guides: [calculator and guides](https://cyrentax.com/), [на русском](https://cyrentax.com/ru/).

This is general information, not tax advice. Check gov.cy and the Cyprus Tax Department. CyRentax is not a government service.
