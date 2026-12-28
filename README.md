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
gets 5% instead of 10%.

## Run

```sh
npm test   # node --test
```

CI (`.github/workflows/night-shift.yml`) runs the same command on
Node 22 on every push and on manual dispatch. On failure it signs
(delivery id + timestamp + body, HMAC-SHA256 with the
`NIGHTSHIFT_WEBHOOK_SECRET` Actions secret) and POSTs to the
Night-shift agent's Sprite webhook; the agent pulls the exact failing
commit, a model writes a bounded fix, tests re-run, and after human
approval a fix-only PR opens. Nothing auto-merges.
