# Requirements — Pre-order and booking confirmation

## Scope
Implement Phase 4 of `specs/roadmap.md`: connect a table selection to a pre-order, calculate totals, enforce the two-hour cutoff, collect guest contact details, and show a booking confirmation. Do not add AsyncStorage persistence in this phase.

## Guest details
- Before confirmation, collect the guest’s name and phone number, as shown in the UML Customer model.
- Require a non-empty name and a phone number with at least seven digits before confirmation.

## Pre-order summary
- The booking selection from Phase 3 supplies date, time, guest count, and table number.
- Show each selected dish name, quantity, unit price, and subtotal. Show the total with spaces between thousands and the `UZS` suffix.
- The whiteboard example of 1 Plov and 2 Achichuk salads totals 101 000 UZS.
- Let the guest increase or decrease each dish quantity. A quantity cannot fall below 1; a remove action may remove a dish from the draft.
- Provide a clear route to the Menu tab to add more dishes. After a dish is added from its detail screen, provide a clear return to the pre-order summary.
- An empty pre-order is valid. The guest may confirm a table without dishes.

## Two-hour cutoff
- A dish may be added or changed only when the selected booking starts more than two hours from the device’s current local time.
- At or inside two hours, disable add/change/remove actions and explain that pre-orders close two hours before the booking.
- Guests may still confirm the table within two hours, with no pre-order. If dishes were selected earlier and the cutoff has passed, show them read-only and include them in the summary without allowing changes.
- The cutoff must be enforced both on the pre-order screen and when “Add to pre-order” is tapped from dish details.

## Confirmation
- “Confirm booking” creates a confirmation number and shows a confirmation screen.
- The confirmation screen shows guest name and phone, date, time, guest count, table number, each pre-ordered dish and quantity, and the UZS total. With no dishes, show that no pre-order was added and a total of 0 UZS.
- Confirmation and draft data remain in memory only for this phase; closing the app may clear them. AsyncStorage and My Bookings persistence are Phase 5.

## Technical and visual constraints
- Use the existing local TypeScript menu/table data and in-memory contexts; no server and no new dependency.
- Use React Native `StyleSheet`, the existing warm white/deep green/gold palette, body text at least 18 pt, buttons at least 56 px high, and accessible control labels.
- Follow `docs/wireframes/05-pre-order.png`, `docs/wireframes/06-booking-confirmed.png`, the UML class diagram, and user flow.
