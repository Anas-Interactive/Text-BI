# Release notes draft

**Status:** Unreleased draft — version/tag not assigned.

## Added

- Added editable text layers with add, duplicate, delete, reorder, drag-to-position, numeric coordinates, alignment, grid snapping, and per-layer fill, outline, shadow, opacity, font, and letter-spacing settings.
- Added an image-filled wallpaper text-mask option with adjustable image opacity over the original text colors, transparent/solid/gradient outside backgrounds, and selectable image blending, plus a top-bar shortcut that scrolls to image export.
- Clarified that the live design area is an editable canvas with direct text positioning.
- Added custom TTF, OTF, WOFF, and WOFF2 font uploads, included in saved projects and browser drafts.
- Added a New project action that optionally prompts users to save first and resets the canvas, autosave draft, and undo/redo history.
- Added browser-local favorites for the built-in design styles, with one-click shortcuts and no account or project-file dependency.
- Added real TextBI export examples to the editor and related landing pages, with optimized local image assets and descriptive alternative text.
- Added local browser draft autosave and recovery, plus PNG/JPEG export previews with actual pixel dimensions, file size, and transparent-logo handling.
- Replaced the visible Undo/Redo labels with icon-only controls while retaining accessible names and keyboard shortcuts.
- Added bounded undo/redo history with keyboard shortcuts, image positioning and zoom/crop controls matched in PNG exports, and importable/exportable project JSON files.
- Added seven customizable design presets while preserving the original sample images, plus a sticky mobile project toolbar and larger touch targets.
- Added focused landing pages for YouTube banners, text logos, and text-behind-image designs, plus a mapped set of candidate search queries.
- Added canonical page coverage in the sitemap, breadcrumb structured data, and direct links from the landing pages into the selected editor modes.
- Added focused on-page guidance for free YouTube banner and logo creation, including canvas dimensions, export details, and setup steps.
- Added wallpaper-with-text and image-filled-text guides with accurate device-size and export-format details.
- Added a responsive gallery of 60 real TextBI exports across wallpaper, text-logo, and YouTube banner formats, with sample downloads, feature tags, category/format filters, and search.
- Added a searchable, category-filtered library of 29 free Unsplash background photos with photographer/source and license links; 12 photos are bundled locally.
- Refined the 60-example gallery to preserve the editor's actual starter design and mix its sample imagery with subject-matched Unsplash photos, varied palettes, and built-in presets.
- Reworked the homepage examples into a balanced, responsive gallery teaser and linked the sample collection from the homepage and guide directory.
- Added Playwright browser regression tests for favorites, exports, dimensions, SEO metadata, links, images, and mobile overflow, with GitHub Actions execution.
- Added dedicated logo and YouTube banner design modes while retaining the text-behind-image editor.
- Replaced the first editor tab with Wallpaper mode, which detects the device's physical screen resolution and exports at that size.
- Added a branded SVG favicon linked from the editor and all three SEO landing pages.
- Added horizontal and vertical text-position sliders alongside precise numeric controls, improved pointer dragging with a clear grab/grabbing cursor, and grouped the editor controls into responsive cards.
- Added a 1024 × 1024 px logo canvas with transparent PNG background support.
- Added a 2560 × 1440 px YouTube banner canvas with a safe-area preview guide and optional subtitle.
- Added editable font styles, color backgrounds, and mode-aware canvas size labels.
- Added canonical, Open Graph and Twitter preview metadata, Google Search Console verification metadata, WebApplication structured data, and a sitemap.

## Fixed

- Applied selected fonts to the visible text glyphs, enabled dragging text above background images, and synchronized position sliders with dragging and numeric edits.
- Made PNG generation wait for valid image data and report load/export failures instead of silently continuing.
- Added cross-origin image loading for sample photos and high-resolution, correctly sized canvas exports.
- Matched export font families, text baseline, opacity, and image blend mode to the live preview, and corrected gradient direction.
- Updated the export preview and downloaded file to use the same rendered canvas.
- Matched exported outline width and color to the selected layer's computed text-stroke style.
- Scaled text shadow blur and offset with the export canvas so shadow softness matches the live preview at every wallpaper or design resolution.
- Preserved the current autosaved project until a fresh editor state has been restored successfully.
- Matched the YouTube banner safe-area guide to the exact 1546 × 423 px central area and clarified which content should stay inside it.
- Pointed canonical, Open Graph, structured-data, and sitemap URLs to the Anas Interactive deployment.
- Restored Image Blend control behavior in Logo and YouTube Banner while keeping preview and export compositing identical.
- Darkened Logo and YouTube Banner sample or uploaded image backgrounds consistently in preview and export while preserving the Text Behind Image treatment.
- Standardized the product name to TextBI across page titles, descriptions, structured data, and crawlable copy.
- Added explicit WebSite and organization entity metadata, language/accessibility details, and documented Google/Bing sitemap submission steps.
- Added sitemap autodiscovery, verified last-modified dates, and main WebPage entities for all four indexable pages.
- Added IndexNow verification and canonical URL submission support for faster Bing discovery.
- Added a focused design-guide cluster for YouTube banner dimensions, transparent logos, and text-behind-image tips, with concise metadata and internal links.
- Matched the dedicated page titles, H1s, descriptions, and structured data to high-intent generic searches for banner size, transparent logos, and text-behind-image tools.
- Made the primary headings explicitly include the feature names: free logo maker, YouTube banner maker, and text-behind-image maker.

## Improved

- Kept the desktop preview pinned beside the full-height controls while scrolling, and fit new or imported titles to their canvas while preserving intentional manual overflow without text reflow.
- Expanded page descriptions and structured application features to accurately cover all three editor modes, and documented Search Console follow-up and GitHub Pages robots.txt constraints.
- Updated page metadata and WebApplication structured data to describe the banner-maker and logo-maker features clearly.
- Refreshed the responsive editor layout, keyboard access, focus visibility, and reduced-motion behavior.
- Balanced color groups for short titles and disabled the unused second group for one-character titles.
- Explained the difference between letter-group split colors and smooth gradients, and clarified how image positioning and zoom framing work.
- Kept image position sliders usable in both directions with a small base crop and matching export framing.
- Enlarged the export preview so text effects are easier to compare with the editor canvas.
- Kept uploaded images local to the browser and reject unsupported or oversized uploads with a visible message.
