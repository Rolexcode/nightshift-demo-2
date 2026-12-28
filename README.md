# nightshift-demo-2

Second demo repo for the Night-shift Repair Agent (Fly.io Hack-mas) —
a different bug from `rewind-demo`, so the agent has to actually read
the failure instead of replaying a memorised fix.

## The bug (red on `main` by design)

`src/discount.mjs` implements a tiered discount, amounts in cents:

| Subtotal              | Discount |
| --------------------- | -------- |
| $100.00 or more       | 10% off  |
| $50.00 or more        | 5% off   |
| under $50.00          | none     |

The implementation compares with strict `>` instead of `>=`, so an
order landing **exactly** on a tier boundary gets the lower tier:
$50.00 exactly gets no discount instead of 5% off, and $100.00 exactly
gets 5% instead of 10%. Orders strictly inside a tier are correct,
which is why the boundary tests are the ones that fail:

```
exactly $50.00:  5% off   (5000  => expected 4750, actual 5000)
exactly $100.00: 10% off  (10000 => expected 9000, actual 9500)
```

That failing output is the whole brief: a model reading it (plus the
contract comment in `src/discount.mjs`) can write the fix — change
both comparisons to `>=` — without any other context.

## Run

```sh
npm test   # node --test
```

CI (`.github/workflows/test.yml`) runs the same command on Node 22 on
every push and on manual dispatch. The red CI run is what wakes the
night-shift agent; its repair lands as a PR for a human to merge.
Nothing auto-merges.
