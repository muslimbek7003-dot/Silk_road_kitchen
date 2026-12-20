# Requirements — Table booking

## Scope
Implement Phase 3 of `specs/roadmap.md`: choose a date, time, and guest count; find a suitable free table from local mock data; show alternate times when the slot is full; and continue toward pre-order. Do not create or persist a confirmed booking in this phase.

## User flow
- Home’s “Book a table” button opens the booking screen inside the Bookings navigation stack, while Home, Menu, and My Bookings remain available.
- Show selectable dates for the next seven calendar days, with readable weekday and date labels.
- Show time choices from 17:00 through 22:00.
- Let the guest choose 1–12 guests. The count cannot be lower than 1 or higher than 12.
- A “Check free table” action checks local table mock data and chooses a free table with enough seats for the selected date and time.
- For the whiteboard scenario, Friday 19:00 for 4 guests must be available. Show the selected date/time, guest count, and assigned table when available.
- Include a deterministic full-slot scenario in mock data: Saturday 19:00 is full for 4 guests, while 18:00 and 20:00 have a suitable table. In this state, explain that no table is free at 19:00 and offer 18:00 and 20:00 as selectable suggestions. Selecting a suggestion updates the time and repeats the availability check.
- After a table is found, “Next: choose dishes” carries the selected date, time, guest count, and table forward and opens a clearly labelled pre-order placeholder. Phase 4 will build the pre-order itself.

## Technical and visual constraints
- Keep menu and table data local in TypeScript; no server and no new dependency.
- Use the existing Expo Router tab navigation and nested stack.
- Follow the `Table` model in `specs/tech-stack.md` and wireframe `docs/wireframes/04-book-a-table.png`.
- Use React Native `StyleSheet`, the existing warm white/deep green/gold palette, body text at least 18 pt, buttons at least 56 px high, and accessible labels for controls.
- Do not save confirmed bookings in this phase. Device persistence and booking confirmation belong to later phases.
