# Plan — Pre-order and booking confirmation

1. **Define order totals and the cutoff rule**
   - Calculate each order item subtotal and the order total in UZS from the approved mock menu prices.
   - Use the selected booking date/time and the device’s local clock to determine whether at least two hours remain.
   - Keep the existing in-memory dish draft connected to the selected table.
2. **Build the pre-order screen**
   - Show the selected date, time, guest count, and table.
   - Collect the guest name and phone number before confirmation.
   - Show selected dish names, quantities, unit prices, subtotals, and total; allow quantity changes/removal and adding dishes from Menu.
   - Disable dish additions and changes inside the two-hour cutoff; allow an optional booking without dishes and explain the cutoff.
3. **Confirm the booking**
   - Allow confirmation with or without dishes after valid guest details are supplied.
   - Create a confirmation number and show a confirmation summary with contact details, date, time, guests, table, dishes and quantities when present, and total.
   - Keep the confirmation in memory for this phase. Phase 5 will add AsyncStorage persistence and My Bookings records.
4. **Validate the phase**
   - Run `pnpm exec tsc --noEmit`.
   - Launch the app and inspect totals, quantity changes, cutoff behavior, and confirmation states.
