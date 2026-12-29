# Ladnik Law website

[Compare the four homepages](https://1bignoob.github.io/ladniklaw/)

The site uses static HTML, CSS and JavaScript. It runs from a subfolder or the root of a domain. The checked-in pages are the review build for `/ladniklaw/`. GitHub Pages publishes the repository root of the `gh-pages` branch. The source and built pages live together on `main`.

## Review

[Start on mobile](https://1bignoob.github.io/ladniklaw/mobile/) · [Start on desktop](https://1bignoob.github.io/ladniklaw/preview/) · [Compare desktop and mobile](https://1bignoob.github.io/ladniklaw/preview/?view=compare&v=A) · [Compare A and D on two phones](https://1bignoob.github.io/ladniklaw/preview/?view=compare&v=A&vs=D)

[Start the quick tour](https://1bignoob.github.io/ladniklaw/preview/?tour=1) to demonstrate the controls. The tour starts automatically on the first visit to either viewer in a browser. Choose **Next**, **Back** or **Skip tour**, or use the arrow keys and Escape. Replay it with **Quick tour** in the sidebar or the question mark on a phone. Append `tour=1` to a preview link to start the guide even after a previous visit. This flag is removed from the address once the viewer opens.

The walkthrough demonstrates the four views, page and screen menus, design choices, QR code and full view. Its last step expands the working site in place and reveals the A/B bar. Finishing or skipping returns to the selected preview settings. Outside the tour, the full view arrow opens a separate tab.

The Mobile step highlights the phone and scrolls the current page once. Scroll with the mouse wheel or drag inside the phone to take over. The tour restores the starting position when you leave the step. Reduced motion disables automatic scrolling. The viewer reads the scroll range of a same-origin frame, so the site needs no tour links or scrolling code.

[Try the tour at the main address](https://1bignoob.github.io/ladniklaw/?tour=1). The viewer opens in place, removes the demo flag and keeps the main address visible. Finishing or skipping leaves the preview controls available. A fresh visit to the plain address still opens homepage A.

The mobile presets use CSS pixels. They are iPhone Pro (402 × 874), iPhone Pro Max (440 × 956), Android (360 × 800) and Small phone (375 × 667). Existing iPhone and Max links still work.

Use the monitor or phone icon in the A/B bar on any page to open the viewer. The device menu keeps the current page, design and typewriter setting when you switch screens. Follow links inside the preview or use **Page**. In **Compare**, choose **Desktop + mobile** or a second design under **Compare with**.

**Copy link** shares the current page, designs, device sizes and typing setting. **Open on phone** shows a QR code for the selected page on a real phone. The viewer uses the live site at different screen sizes. An actual device also shows the effects of its browser controls and rendering engine.

| Version | Main action | SL mark | Portrait |
| --- | --- | --- | --- |
| [A](https://1bignoob.github.io/ladniklaw/) | Split photo cards | Small, in navigation | [City street](https://1bignoob.github.io/ladniklaw/#stanislav-ladnik) |
| [B](https://1bignoob.github.io/ladniklaw/home/cards-large/) | Split photo cards | Large, beside the headline | [Office](https://1bignoob.github.io/ladniklaw/home/cards-large/#stanislav-ladnik) |
| [C](https://1bignoob.github.io/ladniklaw/home/buttons-small/) | Gold and blue buttons | Small, in navigation | [Studio](https://1bignoob.github.io/ladniklaw/home/buttons-small/#stanislav-ladnik) |
| [D](https://1bignoob.github.io/ladniklaw/home/buttons-large/) | Gold and blue buttons | Large, beside the headline | [Skyline](https://1bignoob.github.io/ladniklaw/home/buttons-large/#stanislav-ladnik) |

The About page uses the portrait from the homepage selected in the current tab. A direct visit in a fresh tab defaults to A. The production build uses the selected portrait on both pages.

Select A, B, C or D directly in the A/B bar. It sits at the right edge on desktop. On mobile the preview opens at the site header so you see the full first screen. Swipe down slightly at the top to reveal the 32-pixel row above the navbar, or [open the controls directly](https://1bignoob.github.io/ladniklaw/#ab). The bar remembers the chosen homepage for the current browser tab when you follow a service link. There is no analytics service, traffic allocation or collection of visitor information in the review tool.

The typewriter icon is the first button in the A/B bar. The effect starts off. Select the icon to preview the rotating headline, then refresh or switch homepages to replay it from the beginning. The gold button indicates that the effect is on. The choice is saved in this browser for this project until you turn it off or clear site data. With reduced motion enabled, each phrase appears in full for three seconds without a blinking cursor.

## Maintenance

The generator and validator run in Node.js 20 or later, without an install step. From the project root, edit the firm details, practice content, service areas and FAQs in `src/content.mjs`, the page templates in `src/build.mjs`, and the appearance or navigation in `assets/site.css` and `assets/site.js`. Rebuild the review files with these commands.

```sh
node src/build.mjs
node src/check.mjs
```

When a review build is ready, commit the regenerated pages and assets on `main`, then fast-forward `gh-pages` to that tested commit. GitHub Pages automatically publishes pushes to `gh-pages`.

To open the viewer automatically on a first visit to the plain address, build the review with `node src/build.mjs --first-visit-preview` and run the checks. Subsequent visits open homepage A. Full-view links, QR links and links to specific sections bypass the automatic tour. The launch build excludes the welcome script.

Register each new homepage once in `src/designs.mjs` with a unique uppercase ID, folder path, layout, logo size and portrait. Run the same build and checks. The A/B bar, device previews and comparison options all use that list. Shared pages come from the page list in `src/build.mjs`. The viewer template is in `src/review.mjs`, with styles and behavior in `assets/preview-ui.css` and `assets/preview-ui.js`. QR codes are generated locally using the code credited in `assets/preview-qr-license.txt`.

Edit the walkthrough in `assets/preview-tour.js` and `assets/preview-tour.css`. The tour uses the generated design list and saves a first-visit flag in browser storage scoped to this project. The firm’s release build excludes the tour and all preview assets.

## Firm launch

The GitHub review copies carry a noindex directive. The alternate homepage variants point to the main homepage as canonical. The sitemap covers the 20 main URLs. The production build below selects one version, removes the switcher, viewers and alternate pages, and sets the production domain, sitemap and indexing directives. Substitute the chosen letter for A and use a fresh build directory.

```sh
node src/build.mjs ../ladnik-release https://ladniklaw.com/ --production --variant=A
node src/check.mjs ../ladnik-release --production
```

Serve only the new release directory on the firm domain. Confirm how the host redirects the previous URLs without trailing slashes to their corresponding directories. The review version links directly to the current contact form on ladniklaw.com. Production falls back to a phone link and a consultation email until a form handler is available. It never reports that an inquiry has been sent. Test the chosen intake method before changing domains.

## Information and imagery

The address, phone number, legal name, credentials and service descriptions came from the [firm homepage](https://ladniklaw.com/), [attorney profile](https://ladniklaw.com/about), [contact page](https://ladniklaw.com/contact), [immigration services](https://ladniklaw.com/practices/immigration) and [injury services](https://ladniklaw.com/practices/injury), including each of their eight linked service pages. The contact page also names medical malpractice. The service pages include official resources where applicable. Queens and Manhattan are service areas. Brooklyn is the only office shown.

The display name and original circular SL artwork come from ladniklaw3. All four portraits are AI-assisted edits of the attorney photograph from the firm's About page. The cityscape, family and crash are generated illustrations. Font licenses are in `assets/`. Have the firm review the display name, portraits, services, fees, service areas, legal copy and advertising disclosures before its main-domain launch.
