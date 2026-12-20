# Requirements — Food photos

## Scope
Replace the five decorative dish placeholders with local photos in Menu cards and dish-detail screens. Keep the existing image component able to show its placeholder fallback.

## Photo selection
Use these free Unsplash photos:

| Dish | Source |
|---|---|
| Plov | [A plate of food with meat, rice and tomatoes](https://unsplash.com/photos/a-plate-of-food-with-meat-rice-and-tomatoes-a85Px4ZCSK4) |
| Lagman | [Bowl of beef noodle soup with scallions](https://unsplash.com/photos/bowl-of-beef-noodle-soup-with-scallions-miKf7cxk53o) |
| Shashlik | [Meat skewers grilling over hot coals](https://unsplash.com/photos/meat-skewers-grilling-over-hot-coals-YJhsnGRnK0U) |
| Achichuk salad | [Cucumber and tomato salad dish on table](https://unsplash.com/photos/cucumber-and-tomato-salad-dish-on-table-7gnbT2Xu9QY) |
| Vinaigrette | [Beetroot salad with creamy dressing and herbs](https://unsplash.com/photos/beetroot-salad-with-creamy-dressing-and-herbs-_wOtm7Z8p5Q) |

These are stock photos. The Lagman and Vinaigrette photos are representative images and may not match the restaurant’s exact recipes or presentation.

## Technical and visual constraints
- Store optimized image files locally in `assets/images/dishes/`; do not load photos from the network at runtime.
- Use existing React Native `Image` rendering and `StyleSheet`; add no UI library or new runtime package.
- Preserve the current image crop, menu layout, and dish-detail layout.
- Add a small source/photographer credit file in the image asset folder.
- Keep each image’s `photo` field optional so the crossed-box placeholder continues to work for missing photos.
