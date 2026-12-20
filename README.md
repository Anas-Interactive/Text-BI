# TextBI

TextBI is a free, browser-based design studio for creating device wallpapers, custom logos, YouTube channel banners, and text-and-photo artwork. Edit titles, colors, fonts, and backgrounds, then export a full-size PNG or JPEG without installing software.

**Suggested GitHub repository description:**
Free wallpaper, YouTube banner, and text logo maker. Design device artwork online and export PNG or JPEG.

## Features

- **Wallpaper:** Use the current browser device's screen size and pixel ratio, capped at 8192 px on the longest edge.
- **Logo:** Create a 1024 × 1024 px design, including transparent PNG backgrounds.
- **YouTube Banner:** Design at 2560 × 1440 px with a preview guide for YouTube's central safe area.
- **Responsive editing:** Keep the desktop preview pinned beside the controls while scrolling through settings. New and imported titles fit the canvas automatically; manual resizing can extend beyond the canvas without wrapping or distorting the color groups. Short names use balanced color groups.
- **Custom designs:** Choose sample or local backgrounds; adjust title, typeface, colors, and banner subtitle.
- **Image framing:** Reposition and zoom/crop image backgrounds; a small base crop keeps both position sliders useful, and zoom adds more crop room.
- **Undo and redo:** Reverse recent editor changes with the toolbar or Ctrl/Cmd+Z and Ctrl/Cmd+Y shortcuts.
- **Text layers:** Add, duplicate, delete, reorder, and independently position titles and subtitles. Drag layers in the preview with the grab cursor, or use exact coordinates and position sliders.
- **Layout and effects:** Align text, snap dragged layers to the center or a 5% grid, toggle the YouTube safe-area guide, and customize fills, outlines, shadows, and letter spacing. Two-color split paints separate letter groups; Gradient blends colors smoothly.
- **Image blending:** Choose Normal, Screen, Overlay, Multiply, or Hard Light for image backgrounds in every design mode; preview and export use the same blend.
- **Image-filled text:** Clip the wallpaper photo to the title, adjust its opacity, and choose a transparent, solid, or gradient outside background.
- **Project files:** Save a portable JSON project and reopen it later, including uploaded image data. Start a new project to reset the canvas and clear its undo/redo history; save first if you want to keep a copy.
- **Autosave and recovery:** The latest draft is stored locally in the browser and restored when you return to the editor.
- **Design styles:** Choose seven customizable color, background, and font presets.
- **Favorite styles:** Star presets and get one-click shortcuts on the next visit. Favorites stay in this browser and are separate from project files.
- **Mobile editing:** Use the sticky, two-column project toolbar and touch-friendly image controls on narrow screens.
- **Private local editing:** Uploaded files are processed in the browser and are not sent to a TextBI server.
- **PNG and JPEG export:** Review an enlarged preview of the full-size render, pixel dimensions, and file size before downloading. Transparent logo backgrounds are preserved in PNG; JPEG uses a white background instead.
- **Design showcase:** Browse and download 60 real editor exports across wallpaper, logo, and YouTube banner canvases, and filter samples by format or effect.

## Use TextBI

Open the published app, choose a design mode, edit the title and style, and select **Export Image**. The export preview is scaled to fit; the listed pixel dimensions are retained in the downloaded image. Wallpaper mode detects the device's screen size and pixel ratio, updates for orientation or display changes, and caps the longest output edge at 8192 px. Use the icon-only **Undo** and **Redo** buttons or Ctrl/Cmd+Z and Ctrl/Cmd+Y to step through changes. Add, duplicate, reorder, drag, or use the position sliders for text layers; the editor arranges related controls in responsive cards beside the sticky preview on wide screens. Star a built-in design style to keep a one-click shortcut in browser-local favorites. The editor autosaves a local draft and attempts to recover it when reopened. Select **Save** to download a portable JSON project file; use **Open** to restore it on another visit or device. Select **New** to clear the current design and its undo/redo history; save first if you want to keep a copy. Project files include uploaded images and should be treated like any other file you save or share. Adjust image position and zoom with Image framing controls when an image background is active; a small base crop keeps both axes usable and zoom adds more room for precise framing. For a logo, choose **Transparent PNG** under Canvas Background when you need transparency. For YouTube art, keep important text inside the optional safe-area guide.

Supported uploads are PNG, JPEG, WebP, and GIF files up to 20 MB. The searchable image picker offers 29 free Unsplash photos across nature, landscapes, flowers, water, travel, architecture, food, cities, and night skies. Photographer links point to source pages where available; the other credits link to the license. Twelve photos are bundled locally, while the rest load from Unsplash.

## Run browser tests

Install the JavaScript test dependency and Chromium once, then run the regression suite:

```powershell
npm ci
npx playwright install chromium
npm test
```

The suite checks favorite persistence and keyboard activation, PNG/JPEG dimensions and transparency, banner export performance, responsive overflow, page metadata, internal links, and local example images. GitHub Actions runs the same tests on pushes and pull requests.

The 60-file design showcase was exported through the actual editor. Some examples use the editor's sample images; others use bundled Unsplash photos matched to the design subject. To regenerate it after changing editor rendering or sample definitions, install Playwright Chromium as above and run `npm run showcase:generate`; the command writes compressed image exports and `assets/showcase/samples.json`.

## Run browser tests

Install the JavaScript test dependency and Chromium once, then run the regression suite:

```powershell
npm ci
npx playwright install chromium
npm test
```

The suite checks favorite persistence and keyboard activation, PNG/JPEG dimensions and transparency, banner export performance, responsive overflow, page metadata, internal links, and local example images. GitHub Actions runs the same tests on pushes and pull requests.

## Search visibility

TextBI has separate, useful landing pages for YouTube banners, text logos, and text-behind-image artwork, plus practical guides for wallpaper text and image-filled text. The [showcase](./showcase/index.html) adds 60 real editor exports and lets visitors find examples by tool, format, or effect. Each page has a canonical URL, descriptive metadata, and crawlable links to related tools. The editor supports direct mode links such as `?mode=wallpaper`, `?mode=banner`, and `?mode=logo`. Candidate query clusters are recorded in [SEO_KEYWORD_MAP.md](./SEO_KEYWORD_MAP.md); they are not measured search volumes or guaranteed ranking terms.

After publishing SEO changes, submit the sitemap to Google Search Console and Bing Webmaster Tools, request indexing for the canonical home page and landing pages, and verify the pages in URL Inspection or Bing's URL Inspection tool. TextBI also publishes an IndexNow key and submits canonical URLs when this repository is updated. Search engines decide indexing and ranking independently; no sitemap submission, IndexNow notification, or metadata change guarantees inclusion or a position.

The site includes Google Search Console verification metadata, Open Graph and large-image Twitter social cards using `social-card.png`, structured data, and a sitemap. Its canonical URLs use:

`https://anasjdev.github.io/TEXTBI/`

The editor and landing pages also link to a branded SVG favicon. After publishing content changes, verify ownership in Google Search Console, submit `sitemap.xml`, and use URL Inspection to request a recrawl of changed pages. Google chooses when or whether to display a favicon in search results. GitHub Pages project sites share the host-root `robots.txt` at `https://anasjdev.github.io/robots.txt`; this project repository cannot publish its own host-root robots file. Manage that file from the account's root Pages site if crawl directives are needed. Search engines decide crawling, indexing, and ranking independently; metadata and keyword targeting cannot guarantee inclusion or a position. No live rank tracker, search-volume data, or analytics integration is included.

## Release notes

See [RELEASE_NOTES.md](./RELEASE_NOTES.md) for the current unreleased draft. It has no version or tag assigned.
