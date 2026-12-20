# Validation — Table booking

- [x] `pnpm exec tsc --noEmit` completes without TypeScript errors.
- [x] “Book a table” routes to the booking screen; the nested booking stack keeps the three main tabs mounted.
- [x] The local Expo web preview responds with HTTP 200 at `/bookings/book`.
- [x] The screen defines selectable dates across seven days and times from 17:00 through 22:00.
- [x] Guest count is bounded from 1 to 12 in the control logic.
- [x] Friday 19:00 for 4 guests resolves to a table with enough seats.
- [x] Saturday 19:00 resolves to no table; 18:00 and 20:00 resolve to a suitable table.
- [x] The next-step route receives the selected date, time, guests, and table through shared in-memory state.
- [x] Source uses the agreed palette, `StyleSheet`, 18 pt text for body/control details, and 56 px or taller controls.
- [ ] Visually inspect the screen and tap through the available, full-slot, suggestion, and handoff states in a browser/device.

Interactive checks are pending because the browser control surface could not start in this environment. TypeScript and local route startup checks passed.
