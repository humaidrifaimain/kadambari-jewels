# Hero artwork

- Home: original `public/images/hero-bust.jpg`, reframed in CSS to retain the marble face and the medallion. The desktop foreground layer uses the same source.
- Connoisseur’s Collection: `public/images/connoisseur-pedestal-hero.jpg`, created with built-in image generation from the approved composition and existing still life. This is editorial art, not a photo of the pieces available to buy.
- Athena’s product page: original `public/images/product-athena-main.jpg` with a tighter display crop. The approved mockup shows a different necklace image. Exact matching requires the approved original product photo, not a new rendering of the item.

## Collection art prompt

Create a single photorealistic landscape 3:2 editorial still life for the hero only, using the still life under the title in the approved screenshot for composition and the existing photo for material and atmosphere. Use a straight-on camera, nearly level with the top of a weathered Ionic capital, with two equal front-facing stone volutes and a low, wide silhouette. Stage a quiet row of upright antique gold rings and a pale oval cameo. Drape a fine chain across the left volute and a wide fall of ivory silk down the right. Use a narrow visible top plane, not a tabletop angle. Center the art, filling the middle 74% of the canvas; leave 12% above the topmost jewellery and dissolve the base into darkness. Use directional light from the upper right, muted brown-grey patina and old gold with ruby accents, a subtly textured soot-dark background, and near-black edges. No text, watermark, graphics, or layout.

## About and Sold Archive

Both new file assets are editorial illustrations made with built-in image generation. Neither represents a specific catalogue SKU.

- `public/images/hero-about-atelier.jpg`: Landscape 3:2; conservator’s hands inspecting a small ruby and gold pendant with a loupe on a walnut bench, warm side light, mostly dark left third for live type, no text or classical pedestal.
- `public/images/hero-sold-archive.jpg`: Landscape 3:2; open walnut specimen drawer with a few spaced gold amulets, a carnelian intaglio and a blank provenance tag on charcoal velvet, dark upper space for live type, no hands, pedestal, or text.

The homepage carousels retain keyed slide images as they move. The active piece uses the same native React view-transition name as its product gallery; the source route and the detail route should both display the current catalogue photo, with an ordinary navigation fallback if native view transitions are unavailable. Confirm the repository’s duplicated placeholder catalogue images before publishing.
