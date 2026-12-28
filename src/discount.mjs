// Tiered discount contract (amounts in cents):
//   subtotal >= 10000  ($100.00 or more)  -> 10% off
//   subtotal >=  5000  ($50.00 or more)   ->  5% off
//   otherwise                             ->  no discount
// The discount is applied once, to the whole subtotal, and the result is
// rounded to the nearest cent.
// (buggy version on main)
export function discountedTotal(subtotalCents) {
  if (!Number.isInteger(subtotalCents) || subtotalCents < 0) {
    throw new TypeError("subtotalCents must be a non-negative integer (cents)");
  }
  let rate = 0;
  if (subtotalCents > 10000) rate = 0.10;
  else if (subtotalCents > 5000) rate = 0.05;
  return Math.round(subtotalCents * (1 - rate));
}
