# Ladnik Law website

[Compare the four homepages](https://1bignoob.github.io/ladniklaw3/preview/)

The site uses static HTML, CSS and JavaScript. It runs from a subfolder or the root of a domain. The checked-in pages are the review build for `/ladniklaw/`. The public copy is built with the base URL of the separate `/ladniklaw3/preview/` directory. The original ladniklaw3 homepage is unchanged.

## Review

| Version | Main action | SL mark |
| --- | --- | --- |
| [A](https://1bignoob.github.io/ladniklaw3/preview/) | Linked photo cards | Small, in navigation |
| [B](https://1bignoob.github.io/ladniklaw3/preview/home/cards-large/) | Linked photo cards | Large, beside the headline |
| [C](https://1bignoob.github.io/ladniklaw3/preview/home/buttons-small/) | Gold and blue buttons | Small, in navigation |
| [D](https://1bignoob.github.io/ladniklaw3/preview/home/buttons-large/) | Gold and blue buttons | Large, beside the headline |

Use the A/B tab at the right edge. It remembers the chosen homepage for the current browser tab when you follow a service link. There is no analytics service, traffic allocation or collection of visitor information in the review tool.

## Maintenance

The generator and validator run in Node.js 20 or later, without an install step. From the project root, edit the firm details, practice content, service areas and FAQs in `src/content.mjs`, the page templates in `src/build.mjs`, and the appearance or navigation in `assets/site.css` and `assets/site.js`. Rebuild the review files with these commands.

```sh
node src/build.mjs
node src/check.mjs
```

For a separate public comparison, build into a clean directory outside the project and copy the resulting site to the matching preview path. Leave the existing public homepage intact.

```sh
node src/build.mjs ../ladnik-preview https://1bignoob.github.io/ladniklaw3/preview/
node src/check.mjs ../ladnik-preview
```

## Firm launch

The GitHub review copies carry a noindex directive. The three extra homepage variants point to the main homepage as canonical. The sitemap covers the 20 main URLs. The production build below selects one version, removes the switcher and alternate pages, and sets the production domain, sitemap and indexing directives. Substitute the chosen letter for A and use a fresh build directory.

```sh
node src/build.mjs ../ladnik-release https://ladniklaw.com/ --production --variant=A
node src/check.mjs ../ladnik-release --production
```

Serve only the new release directory on the firm domain. Confirm how the host redirects the previous URLs without trailing slashes to their corresponding directories. The review version links directly to the current contact form on ladniklaw.com. Production falls back to a phone link and a consultation email until a form handler is available. It never reports that an inquiry has been sent. Test the chosen intake method before changing domains.

## Information and imagery

The address, phone number, legal name, credentials and service descriptions came from the [firm homepage](https://ladniklaw.com/), [attorney profile](https://ladniklaw.com/about), [contact page](https://ladniklaw.com/contact), [immigration services](https://ladniklaw.com/practices/immigration) and [injury services](https://ladniklaw.com/practices/injury), including each of their eight linked service pages. The contact page also names medical malpractice. The service pages include official resources where applicable. Queens and Manhattan are service areas. Brooklyn is the only office shown.

The display name and original circular SL artwork come from ladniklaw3. The attorney portrait comes from the firm's About page. The cityscape, family and crash are generated illustrations. Font licenses are in `assets/`. Have the firm review the display name, services, fees, service areas, legal copy and advertising disclosures before its main-domain launch.
