import { test } from "node:test";
import assert from "node:assert/strict";
import { discountedTotal } from "../src/discount.mjs";

test("below $50.00: no discount (4999 => 4999)", () => {
  assert.equal(discountedTotal(4999), 4999);
});

test("exactly $50.00: 5% off (5000 => 4750)", () => {
  assert.equal(discountedTotal(5000), 4750);
});

test("exactly $100.00: 10% off (10000 => 9000)", () => {
  assert.equal(discountedTotal(10000), 9000);
});

test("above $100.00: 10% off (20000 => 18000)", () => {
  assert.equal(discountedTotal(20000), 18000);
});
