# Validation — My bookings and local persistence

- [x] `pnpm exec tsc --noEmit` completes without TypeScript errors.
- [x] Empty storage loads as an empty list and the screen shows a clear empty state.
- [x] Confirmed bookings are added to local state and written to AsyncStorage before the confirmation route opens.
- [x] Upcoming records show date/time, confirmed status, guests, table, pre-order dish names and quantities, and UZS total.
- [x] A no-dish booking displays “No pre-order” and 0 UZS.
- [x] Cancellation requires an inline confirmation choice and changes the record to cancelled before saving it.
- [x] Cancelled records and elapsed bookings are classified under Past and have no cancellation action.
- [x] Invalid saved data is caught and a readable storage message is shown while the app remains usable.
- [x] AsyncStorage 2.2.0 is installed as the Expo SDK-compatible module.
- [x] The local Expo preview responds with HTTP 200 at `/bookings`.
- [ ] Confirm saved and cancelled records remain visible after closing and reopening on Android/iPhone.
- [ ] Visually tap through the history and cancellation flow in a browser/device.

Device restart and interactive checks remain pending because only the local preview endpoint was available in this environment.
