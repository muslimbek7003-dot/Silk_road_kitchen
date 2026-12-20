# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and keep the app code clear. |
| Framework | React Native with Expo | One codebase supports Android and iPhone. |
| Navigation | Expo Router with tabs | File-based routing and persistent Home, Menu, and My Bookings tabs follow the wireframes. |
| Data | Mock data in TypeScript files | Menu items and tables are local for the first version; no server is used. |
| Saving bookings | `@react-native-async-storage/async-storage` | Bookings remain on the device after the app closes. |
| Styling | React Native `StyleSheet` | Avoids an extra UI library and keeps styles simple. Use a warm white background, deep green and gold accents, high contrast, body text at least 18 pt, and buttons at least 56 px high. |

## Data model
The data model follows `docs/uml/class-diagram.png`:

- `Customer`: `name: string`, `phone: string`; can make bookings.
- `Booking`: `date: string`, `time: string`, `guests: number`, `status: BookingStatus`; belongs to one customer, reserves one table, may have one pre-order, and supports `confirm()` and `cancel()`.
- `BookingStatus`: `requested`, `confirmed`, or `cancelled`.
- `Table`: `number: number`, `seats: number`; supports `isFree(date, time): boolean`.
- `PreOrder`: belongs to one booking, contains order items, and supports `total(): number`, `startCookingTime(): string`, and `addItem(menuItem, quantity)`.
- `OrderItem`: `quantity: number`, refers to one menu item, and supports `subtotal(): number`.
- `MenuItem`: `name: string`, `category: string`, `priceUZS: number`, `prepMinutes: number`.

All displayed prices use UZS formatting such as `65 000 UZS`. Bookings and their pre-orders are serialized to AsyncStorage. Menu and table data remain mock TypeScript data.

## Running the app
Run `npx expo start`, scan the QR code with Expo Go, or press `w` to open the app in a web browser.

## What we are not using
- No backend server or database in the first version
- No online payment, reviews, loyalty points, or separate kitchen screen
- No additional UI library
