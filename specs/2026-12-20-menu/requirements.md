# Requirements — Menu and dish details

## Scope
Implement Phase 2 of `specs/roadmap.md`: typed mock menu data, a category-grouped menu tab, and dish details with quantity and an add-to-pre-order action.

## Menu data
Create a typed `MenuItem` record with an identifier, name, category, `priceUZS`, and `prepMinutes`. Use these mock items:

| Name | Category | Price | Preparation |
|---|---|---:|---:|
| Plov | Mains | 65 000 UZS | 60 min |
| Lagman | Mains | 48 000 UZS | 30 min |
| Shashlik | Mains | 55 000 UZS | 35 min |
| Achichuk salad | Salads | 18 000 UZS | 10 min |
| Vinaigrette | Salads | 16 000 UZS | 10 min |

Until real dish photos are provided, show a simple decorative photo placeholder on each menu card and dish detail. Keep the data shape ready for a photo to replace each placeholder later. Do not generate or add stock images in this phase.

## User-visible requirements
- The Menu tab shows Mains and Salads as separate groups.
- Each menu card shows a decorative image placeholder, the dish name, and its price formatted with spaced thousands and `UZS`.
- Tapping a card opens details for that dish and leaves the Home, Menu, and My Bookings tab bar available.
- Dish details show its placeholder, name, price, and preparation time.
- Quantity starts at 1. Plus increases it by one; minus decreases it but never below 1.
- “Add to pre-order” adds the selected dish and quantity to an in-memory draft and gives immediate clear feedback.
- The in-memory draft is temporary. This phase does not persist bookings or implement the pre-order summary; those belong to later phases.
- Use React Native `StyleSheet`, the approved deep green/gold/warm white style, body text at least 18 pt, and buttons at least 56 px high. Do not add a UI library.

## Context
Follow `docs/wireframes/02-menu.png`, `docs/wireframes/03-dish-details.png`, and the user flow. Menu items, prices, and preparation times come from the whiteboards and the user's approved demo values.
