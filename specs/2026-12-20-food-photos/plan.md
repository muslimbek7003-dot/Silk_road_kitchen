# Plan — Food photos

1. **Add local food-photo assets**
   - Bundle one optimized Unsplash image for each of the five mock menu items so the menu works offline.
   - Record the photographer and source page beside the assets.
   - The noodle soup and beet salad images are representative stock photos, not exact Silk Road Kitchen dishes.
2. **Connect photos to the menu**
   - Map the five images to Plov, Lagman, Shashlik, Achichuk salad, and Vinaigrette in local TypeScript data.
   - Keep the existing crossed placeholder as a fallback when an item has no photo.
   - Preserve the current card crop and large dish-detail photo layout.
3. **Validate the change**
   - Run `pnpm exec tsc --noEmit`.
   - Launch the app and inspect the Menu cards and dish details.
