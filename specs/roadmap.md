# Roadmap

Phases are small slices of the app that can be built and checked on their own. Keep the persistent Home, Menu, and My Bookings tabs available wherever the wireframes show them.

## Phase 1 — Home screen
- [x] Replace the example Expo screen with the restaurant app shell
- [x] Add the Home, Menu, and My Bookings tab bar
- [x] Show Silk Road Kitchen, a decorative photo placeholder, opening hours (11:00–23:00), and large “Book a table” and “View menu” buttons
- [x] Use the agreed deep green, gold, warm white, high-contrast style; body text is at least 18 pt and buttons at least 56 px high

## Phase 2 — Menu
- [x] Add typed mock menu items with photos, category, UZS price, and preparation time
- [x] Group menu items by category and show photo, name, and price
- [x] Add dish details with photo, preparation time, quantity control, and an “Add to pre-order” action

## Phase 3 — Book a table
- [x] Let the guest choose date, time, and guest count
- [x] Find a table with enough seats that is free for the selected time
- [x] Show availability clearly; when no table is free, suggest another time and allow the guest to check again
- [x] Continue to pre-order after an available table is found

## Phase 4 — Pre-order
- [x] Show the booking date, time, and guest count with selected dishes, quantities, and total in UZS
- [x] Let the guest add dishes from the menu and adjust quantities
- [x] Enforce Malika's cutoff: a pre-order can be added or changed only until two hours before the booking
- [x] Confirm the booking, create a confirmation number, and show the booking summary with each dish and quantity

## Phase 5 — My Bookings
- [x] Persist bookings and pre-orders on the device with AsyncStorage
- [x] Show upcoming and past bookings with status, guest count, table, and pre-order details
- [x] Let the guest cancel an upcoming booking and reflect its cancelled status
- [x] Load saved records from AsyncStorage when the app starts
- [ ] Confirm saved bookings remain visible after closing and reopening the app

Later (not planned yet): online payment, reviews, loyalty points, a real backend, and a separate kitchen screen.
