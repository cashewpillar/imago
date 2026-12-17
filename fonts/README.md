# Fonts

Self-hosted so no page blocks on a third party. Latin and Latin Extended subsets, as variable woff2 where the family has one.

- `fonts.css` holds every `@font-face`. A page links it once; the browser only downloads the faces the page actually uses.
- Pages in the root: `<link rel="stylesheet" href="fonts/fonts.css">`. Pages in a subfolder: `../fonts/fonts.css`.

| Font | Licence |
|---|---|
| DM Sans, Syne, Inter, Space Grotesk, Kalam, Work Sans, IBM Plex Mono, IBM Plex Sans | SIL Open Font License 1.1 |

- Source: Google Fonts.
- To add a family: download its Latin and Latin Extended woff2, add the `@font-face` rules to `fonts.css`.
