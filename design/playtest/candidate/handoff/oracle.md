# SA-12 • Independent synthetic review

I derived these expectations from guide.txt and cards.json before opening the implementation. These are simulated decisions, with no evidence of human play or elapsed table time.

1. **Held pull** (pp. 2–3, 5). With a clear reach, the whistle brings the hand into reach and immediately triggers the held pull. 13 + 5 meets 18. Tomas crosses with no Resolve and no automatic move clear for the rescuer. After expiry there is no target, roll or expenditure.
2. **Trace** (pp. 4–5). With the drive stopped, 29 against 25 succeeds by four in either configuration. A seated guide holds the opening for someone in position to lead Tomas through without rolling. A displaced guide leaves two outlines and a visible gap. Refit safely with tools or use the whistle. Neither roll by itself moves Tomas.
3. **Courier** (pp. 3, 6). Flight permits no active defense. A separate action or eligible gate-rope counter against a commitment remains possible. A reachable seizure permits an unspent defender to intercept before the roll. Only the defender rolls and may extend or spend. No attacker counter. A miss lets the seizure land.
4. **Severance** (pp. 5–6, W01, W02). Resolve W01 Resonance privately while the channel is still live. The observer notices change only, without identities or passage. Record the signal, discard W01 privately and close. No subsequent draw here. W02 remains Encounter until replacement. Anyone still inside is stranded.
5. **Buy Us Time** (p. 3, A36). A spent actor cannot intervene again. A legal card play can hold a pending threat for one feasible unused ally, consuming that ally's action. Discard the legal card and resolve any remaining threat immediately. No new exchange or extra action. An illegal attempt costs nothing.
6. **Witness** (pp. 2, 4, 6). At final 17 she leaves, with the account still available through the sister. At 18 and 22 grant the introduction alone. At 23 and 24 include the key. The example reaches 24 from 9 + 5 + max(2, 10), leaving two Resolve.

## Comparison after recording the expectations

All six agree with the fixed cases and relevant retests in handoff/rulings.mjs. No conflicting outcome found. I ran both commands from the packet root with Node v24.24.0.

| Case | Independent calculation or state | Comparison |
| --- | --- | --- |
| A1 | 18 in exchange one, one action and one die, zero spent | Agrees |
| B1 | 14 + 5 + 10 = 29, two Resolve left in either position. The ready protector leads Tomas out only in the seated case | Agrees |
| C1 | Flight 9 + 3, canceled first commitment, then +10 = 22. Courier has zero, protector two. For seizure the defender gets 12 + 5 + 10 = 27 or declines spending at 3 + 5 = 8 and loses the ledger | Agrees |
| B2 | One W01 signal before closure, W02 active, zero later draws | Agrees |
| C2 | With a spent intervenor the holder keeps A36 and ignition occurs. Unused ally at familiar controls spends the action, stops the drive and prevents ignition. Inaccessible controls fail eligibility | Agrees |
| WB | Departure, introduction twice, introduction with key twice, in listed order | Agrees |

- `node handoff/oracle.mjs` passed the separate scripted rolls, including raw 15 free chains, declining a free die, paid floor, cancellation costs, commitment limit, stopping on success, witness boundaries and three card fields.
- `node handoff/rulings.mjs` passed six cases, retests and 14 clause controls.

The narrative comparison was manual. The implementation fixes several outcomes directly, including zero later draws. Its clause checks cannot detect every contradictory sentence added elsewhere. This comparison covers these fixtures only. It does not establish how a facilitator will read or run them.
