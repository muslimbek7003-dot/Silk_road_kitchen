# Plan — Table booking

1. **Define typed local table data and selection state**
   - Add mock tables with table numbers and seat counts and an availability lookup by date and time.
   - Use a seven-day local date window and the agreed demo availability for the Friday/Saturday scenarios.
   - Keep the selected date, time, guest count, and table available for the pre-order phase without saving a booking yet.
2. **Build the booking screen**
   - Open it from Home’s “Book a table” action within the Bookings tab stack.
   - Let the guest choose a day from the next seven days, a service time, and 1–12 guests.
   - Provide accessible, large controls consistent with the existing app.
3. **Check availability and recover from a full slot**
   - Choose a free table with enough seats when one exists and show the selected slot as available.
   - When no table fits, explain that no table is free and offer nearby suggested times. Choosing a suggestion reruns the same availability check.
   - After an available table is found, continue to a clearly labelled pre-order placeholder route for the next phase.
4. **Validate the phase**
   - Run `pnpm exec tsc --noEmit`.
   - Launch the app and inspect selection, available, full-slot, suggestion, and continue flows.
