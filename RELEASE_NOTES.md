# Release notes draft

**Status:** Unreleased draft — version/tag not assigned.

## Added

- Added bounded undo/redo history with keyboard shortcuts, image positioning and zoom/crop controls matched in PNG exports, and importable/exportable project JSON files.
- Added four customizable design presets while preserving the original sample images, plus a sticky mobile project toolbar and larger touch targets.
- Added focused landing pages for YouTube banners, text logos, and text-behind-image designs, plus a mapped set of candidate search queries.
- Added canonical page coverage in the sitemap, breadcrumb structured data, and direct links from the landing pages into the selected editor modes.
- Added focused on-page guidance for free YouTube banner and logo creation, including canvas dimensions, export details, and setup steps.
- Added dedicated logo and YouTube banner design modes while retaining the text-behind-image editor.
- Added a 1024 × 1024 px logo canvas with transparent PNG background support.
- Added a 2560 × 1440 px YouTube banner canvas with a safe-area preview guide and optional subtitle.
- Added editable font styles, color backgrounds, and mode-aware canvas size labels.
- Added canonical, Open Graph and Twitter preview metadata, Google Search Console verification metadata, WebApplication structured data, and a sitemap.

## Fixed

- Made PNG generation wait for valid image data and report load/export failures instead of silently continuing.
- Added cross-origin image loading for sample photos and high-resolution, correctly sized canvas exports.
- Matched export font families, text baseline, opacity, and image blend mode to the live preview, and corrected gradient direction.
- Updated the export preview and downloaded file to use the same rendered canvas.

## Improved

- Kept the desktop preview pinned beside the full-height controls while scrolling, and fit new or imported titles to their canvas while preserving intentional manual overflow without text reflow.
- Expanded page descriptions and structured application features to accurately cover all three editor modes, and documented Search Console follow-up and GitHub Pages robots.txt constraints.
- Updated page metadata and WebApplication structured data to describe the banner-maker and logo-maker features clearly.
- Refreshed the responsive editor layout, keyboard access, focus visibility, and reduced-motion behavior.
- Balanced color groups for short titles and disabled the unused second group for one-character titles.
- Kept uploaded images local to the browser and reject unsupported or oversized uploads with a visible message.
