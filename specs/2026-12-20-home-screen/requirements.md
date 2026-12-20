# Requirements — Home screen

## Scope
Implement Phase 1 of `specs/roadmap.md`: the restaurant app shell, its three main tabs, and the Home screen. Menu and My Bookings features belong to later roadmap phases.

## User-visible requirements
- The app is a React Native Expo app written in TypeScript and uses Expo Router.
- A persistent bottom tab bar has Home, Menu, and My Bookings destinations.
- The Home screen displays the name “Silk Road Kitchen” and the opening hours “Open daily 11:00–23:00”.
- The Home screen displays the bundled dining-room photo in a rounded image frame with a readable “Our dining room” label.
- The Home screen provides “Book a table” and “View menu” buttons. Each opens its matching destination.
- The visual style uses a warm white background, deep green, gold accents, and high contrast.
- Body text is at least 18 pt. Buttons are at least 56 px high and have clear labels.
- Styling uses React Native `StyleSheet` without an additional UI library.

## Out of scope
- Menu data, dish details, booking availability, pre-orders, persistence, confirmation, and booking history are implemented in later roadmap phases.
- The dining-room image is illustrative and is not a photo of the actual Silk Road Kitchen location.

## Context
Follow `docs/wireframes/01-home.png` and `docs/wireframes/wireframes-overview.png`. Use the user's approved warm, simple style and the Phase 1 roadmap. The illustrative local image can later be replaced with a photo of the actual dining room.
