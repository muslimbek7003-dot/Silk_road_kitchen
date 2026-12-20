# Requirements — Home screen

## Scope
Implement Phase 1 of `specs/roadmap.md`: the restaurant app shell, its three main tabs, and the Home screen. Menu and My Bookings are placeholders in this phase; their features belong to later phases.

## User-visible requirements
- The app is a React Native Expo app written in TypeScript and uses Expo Router.
- A persistent bottom tab bar has Home, Menu, and My Bookings destinations.
- The Home screen displays the name “Silk Road Kitchen” and the opening hours “Open daily 11:00–23:00”.
- The Home screen has a simple decorative crossed-box placeholder where a restaurant photo can be added later.
- The Home screen provides “Book a table” and “View menu” buttons. Each opens its matching tab destination.
- The visual style uses a warm white background, deep green, gold accents, and high contrast.
- Body text is at least 18 pt. Buttons are at least 56 px high and have clear labels.
- Styling uses React Native `StyleSheet` without an additional UI library.

## Out of scope
- Menu data, dish details, booking availability, pre-orders, persistence, confirmation, and booking history are implemented in later roadmap phases.
- No restaurant photo asset is required in Phase 1.

## Context
Follow `docs/wireframes/01-home.png` and `docs/wireframes/wireframes-overview.png`. Use the user's approved warm, simple style and the Phase 1 roadmap. The placeholder is intentionally decorative and can later be replaced with a real photo without changing the Home screen flow.
