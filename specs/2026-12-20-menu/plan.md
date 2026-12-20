# Plan — Menu and dish details

1. **Add typed mock menu data**
   - Define the menu item fields used by the class diagram: name, category, UZS price, and preparation time.
   - Add the five dishes and approved demo preparation times from the whiteboards and stakeholder decisions.
   - Use decorative photo placeholders until real dish photos are provided.
2. **Build the menu tab**
   - Group menu items into Mains and Salads.
   - Show each item's photo placeholder, name, and formatted price.
   - Open a dish detail screen when a menu card is selected; keep the main tab bar available.
3. **Build dish details and the add action**
   - Show the selected dish's name, placeholder image, price, and preparation time.
   - Provide a quantity control starting at 1; decrementing below 1 is not allowed.
   - Add the selected item and quantity to a temporary in-memory pre-order draft and show clear confirmation feedback.
4. **Validate the phase**
   - Run `npx tsc --noEmit`.
   - Launch the app and inspect the menu list, category grouping, details, quantity control, and tab navigation.
