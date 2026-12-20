# Validation — Pre-order and confirmation

- [x] `pnpm exec tsc --noEmit` completes without TypeScript errors.
- [x] Pre-order screen displays the selected date, time, guest count, and table.
- [x] Name and phone are required; phone validation requires at least seven digits.
- [x] Dish names, quantities, unit prices, subtotals, and total are calculated from menu data; 1 Plov + 2 Achichuk salads equals 101 000 UZS.
- [x] Quantity changes are bounded at 1, and dishes can be removed while pre-orders are open.
- [x] Menu detail has a return-to-pre-order action after a dish is added in a booking flow.
- [x] The two-hour rule is checked in the pre-order screen and again in the menu dish action; within the cutoff, dishes are read-only and table confirmation remains available.
- [x] Confirmation captures contact details and the complete table/order summary, including the no-dish case.
- [x] Confirmation and order data stay in memory; persistence is deferred to Phase 5.
- [x] The local Expo preview responds with HTTP 200 at both pre-order and confirmation routes.
- [ ] Visually inspect and tap through totals, editing, cutoff, and both confirmation states in a browser/device.

Interactive checks remain pending because the browser control surface could not start in this environment. TypeScript and local route startup checks passed.
