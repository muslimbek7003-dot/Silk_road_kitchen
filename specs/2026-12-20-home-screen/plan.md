# Plan — Home screen

1. **Set up the app shell**
   - Create the Expo React Native TypeScript app structure with Expo Router.
   - Add a persistent tab bar with Home, Menu, and My Bookings destinations.
   - Keep Menu and My Bookings as simple placeholder screens for their later roadmap phases.
2. **Build the Home screen**
   - Show Silk Road Kitchen, opening hours (11:00–23:00), and a bundled dining-room photo with the “Our dining room” caption.
   - Add prominent “Book a table” and “View menu” buttons that navigate to their destinations.
3. **Apply the accessible visual style**
   - Use React Native `StyleSheet` with warm white, deep green, and gold.
   - Keep body text at least 18 pt and tappable buttons at least 56 px high, with strong contrast and clear labels.
4. **Validate the phase**
   - Run `pnpm exec tsc --noEmit`.
   - Launch the app and inspect the Home screen and all three tab destinations on a phone-sized viewport.
