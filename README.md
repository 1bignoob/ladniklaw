# Ladnik Law website

[Open the client preview](https://1bignoob.github.io/ladniklaw/) · [Replay the tour](https://1bignoob.github.io/ladniklaw/?tour=1) · [Compare two phones](https://1bignoob.github.io/ladniklaw/preview/?view=compare&v=A&vs=D)

This repository contains the static HTML review site, its page generator, styles, scripts and optimized images. GitHub Pages publishes the root of the `gh-pages` branch. The matching source and generated pages are kept on `main`.

## Review a design

The first visit to the plain project address opens a guided preview in place. The viewer and home page share one tour flag in this browser. Choose **Skip tour** or finish the steps to keep reviewing. Reload the plain address to open homepage A in full view. Direct links to a design, QR links and section anchors bypass the welcome screen. Replay with **Quick tour** in the viewer or use the tour link above.

| Full view | Branding | Navigation |
| --- | --- | --- |
| [A](https://1bignoob.github.io/ladniklaw/?v=A) | Uppercase wordmark and name | Sticky, two-column Practice Areas menu. Hover over Asylum & Humanitarian Relief or select Federal court for four more topics. |
| [B](https://1bignoob.github.io/ladniklaw/home/cards-large/) | Small caps with a second seal beside the name and an uppercase slogan | Immigration lists the four federal topics together in an indented section. |
| [C](https://1bignoob.github.io/ladniklaw/home/buttons-small/) | Round portrait, uppercase name and small caps slogan | Sticky header with three practice menus. A rounded gold outline follows the hovered link. |
| [D](https://1bignoob.github.io/ladniklaw/home/buttons-large/) | New York Harbor, small caps name and uppercase slogan | Immigration Law and Personal Injury |

The SL seal and Law Group lettering share a single line in all four headers. [Source Serif 4](https://fonts.google.com/specimen/Source+Serif+4) is served locally for the wordmark and the attorney’s name. The firm’s full name remains in the contact information and footer. Desktop menus also work with Enter and Escape. On smaller screens open the navigation and tap a heading to see its links.

All four versions use the same two practice buttons. Earlier review links still work. The A/B bar stays at the right edge on desktop. Scroll up to reveal the compact bar on a phone. The headline animation starts on by default. Its toggle remembers your choice in this browser. Each of the eight single-line slogans pauses for three seconds. Reduced motion shows whole slogans without typing. The selected design follows navigation within the tab. Shared content has one canonical URL per topic.

## Compare and annotate

- Open the [desktop viewer](https://1bignoob.github.io/ladniklaw/preview/) or [phone viewer](https://1bignoob.github.io/ladniklaw/mobile/). Use the page selector to reach any of the 32 public-facing pages. The phone preview is interactive. **Rotate** switches the selected phone between portrait and landscape. In Compare, it rotates every phone shown. Copy link keeps the view, size, rotation, design choices, page and typewriter setting.
- Choose **Edit** below the preview. Click a blank spot to place a sticky, click existing text to edit it or choose **Add note** to place a note over text. Drag a logo, heading, menu item or button. Use **Move** and the arrows for precise changes. Positions save per preview width. Links stay inactive during editing. You can still reorder sections. The first pane is editable in Compare. The headline pauses for edits. **Done** returns to the published version. Choose **Edit** again to see the saved draft.
- Drafts are local to this browser and grouped by project, design and page. Clearing browser data removes them. Avoid case details and confidential information. **Download all drafts** exports a JSON file for review. Links and QR codes only share the site and preview settings. There is no remote draft database, login or automatic publishing from the editor.
- **Reset edits** beside **Quick tour** clears changed wording, moved elements and sticky notes on all pages and designs. It keeps page notes, section order and preview settings. Choose **Done** first if you’re editing.
- **Global reset** at the end of the full-page A/B bar clears all Ladnik drafts, notes and settings in this browser. It returns to design A with the typewriter on and the tour open. Both resets ask for confirmation. Choose **Download all drafts** in Edit first if you want a copy.

## Build and validate

Use Node.js 20 or later from the repository root. There are no npm dependencies.

```sh
node src/build.mjs
node src/check.mjs
```

The review build contains 32 canonical pages, three alternate homepages, two viewers and nine forwarding pages for old bookmarks. The checks cover internal references, page counts, canonical metadata, the sitemap, JSON-LD, image paths and the review controls. Serve the root under `/ladniklaw/` to test the initial tour. Use a separate browser profile for a fresh visit.

| Change | Files |
| --- | --- |
| Office details, other services, locations and FAQs | `src/content.mjs` |
| Immigration topics, category names and reference links | `src/immigration.mjs`, `src/immigration-topics.mjs` and `src/court-topics.mjs` |
| Blog articles and sample dates | `src/articles.mjs` |
| Design registry, header menus and portraits | `src/designs.mjs` |
| Site templates, slogans and metadata | `src/build.mjs` |
| Site appearance, navigation and typing | `assets/site.css` and `assets/site.js` |
| Interior page images | `src/images.mjs` contains descriptions. Put a full-size WebP and a matching `-sm.webp` in `assets/` using the final URL segment or the page’s explicit image name. |
| Viewer, tour, QR code and draft editor | `src/review.mjs` and `assets/preview-*` |

Register each new design with a unique ID and path. The A/B bar, device previews and comparison menus read the same registry. The phone tour scrolls the preview document through the viewer. It needs same-origin access. QR codes are generated locally using the library credited in `assets/preview-qr-license.txt`.

Commit regenerated files to `main` and fast-forward `gh-pages` to the same tested commit for a review deployment.

## Firm launch

The GitHub review copies request no indexing. A release build selects one design and leaves out the A/B bar, tour, alternate previews, viewer and editor. Use a fresh directory and the approved design ID.

```sh
node src/build.mjs ../ladnik-release https://ladniklaw.com/ --production --variant=A
node src/check.mjs ../ladnik-release --production
```

The [firm website](https://ladniklaw.com/), [profile](https://ladniklaw.com/about) and [contact page](https://ladniklaw.com/contact) provide the office details and credentials. The supplied immigration headings are the page names. The seven initial headings, Asylum & Humanitarian Relief and Deportation, Removal & Immigration Detention Defense appear under Immigration Law. The four federal links open sections of Federal Immigration Litigation. The detention page covers all seven of its listed subjects in order. Each service and article links to supporting materials. The blog uses sample publication dates one week apart.

The SL artwork comes from the earlier site. Portraits are AI-assisted variations of the firm photograph. Each editorial photograph appears once across the site. The New York scenes, family, crash, courthouse, ceremony and paperwork photos are generated illustrations. Font licenses are in `assets/`. Before a firm launch, confirm the brand, photographs, services, fees, advertising disclosures, legal copy and actual article dates with the attorney. Review previous site redirects and verify the intake method. The review site links to the current firm contact form. A release uses phone and email until a form handler is available.
