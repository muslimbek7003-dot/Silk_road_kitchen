# Plan — My bookings and local persistence

1. **Add device storage**
   - Install the already-approved AsyncStorage package using Expo’s compatible package command.
   - Load saved booking records when the app starts and save confirmed/cancelled records on changes.
   - Keep typed booking and order data, including guest name, phone, and status.
2. **Build My Bookings**
   - Replace the placeholder with Upcoming and Past sections.
   - Show date/time, confirmation status, guest count, table, pre-order dish names and quantities, and total.
   - Put future confirmed bookings in Upcoming; put elapsed and cancelled bookings in Past.
   - Show a useful empty state when no records exist.
3. **Cancel upcoming bookings**
   - Offer a cancel action for upcoming confirmed bookings only.
   - Ask for confirmation, then save status `cancelled` and display the record under Past.
4. **Validate the phase**
   - Run `pnpm exec tsc --noEmit`.
   - Launch the app, confirm a booking, inspect My Bookings, cancel a booking, and verify the state after reopening.
