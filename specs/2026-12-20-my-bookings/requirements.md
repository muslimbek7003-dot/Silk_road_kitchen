# Requirements — My bookings and local persistence

## Scope
Implement Phase 5 of `specs/roadmap.md`: persist confirmed bookings and pre-orders on the device, show upcoming/past bookings, and allow cancellation of upcoming bookings. Use the AsyncStorage dependency already named in `specs/tech-stack.md`; do not add a server.

## Persistence
- Install the Expo-compatible `@react-native-async-storage/async-storage` package.
- Save booking confirmation number, customer name and phone, date, time, guest count, table number, status, pre-order items with dish names and quantities, and total UZS.
- Load the saved records when the app starts. A confirmation added in Phase 4 must appear in My Bookings and remain after closing and reopening the app.
- Save a cancellation status change to AsyncStorage so it remains cancelled after reopening.
- Handle an empty storage state with a clear message. If saved JSON cannot be read, show a useful message and keep the app usable.

## My Bookings screen
- Show separate Upcoming and Past sections.
- Future confirmed bookings appear under Upcoming; bookings whose date/time has passed and cancelled bookings appear under Past.
- Each card shows date, time, status, guest count, table number, pre-order dishes with their quantities (or “no pre-order”), and total in UZS.
- Upcoming confirmed bookings have a “Cancel booking” action. Selecting it asks for confirmation before changing status.
- Cancelled or elapsed bookings are read-only and appear under Past.
- Preserve the existing My Bookings tab and accessible navigation.

## Technical and visual constraints
- Use `AsyncStorage`, the existing TypeScript booking model, and local state; no backend.
- Use React Native `StyleSheet`, the existing warm white/deep green/gold palette, body text at least 18 pt, buttons at least 56 px high, and accessible labels.
- Follow `docs/wireframes/07-my-bookings.png`, the UML booking status, and the user flow.
