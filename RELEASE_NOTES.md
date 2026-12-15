# Release notes draft

**Status:** Unreleased draft — version/tag not assigned.

## Added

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

- Updated page metadata and WebApplication structured data to describe the banner-maker and logo-maker features clearly.
- Refreshed the responsive editor layout, keyboard access, focus visibility, and reduced-motion behavior.
- Fit titles to the available preview width on mobile and desktop, balance color groups for short titles, and disable the unused second group for one-character titles.
- Kept uploaded images local to the browser and reject unsupported or oversized uploads with a visible message.
