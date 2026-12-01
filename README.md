# V2 Mic Holders - home page announcement

The live 3D section that announces the Illicit Apothecary V2 stereo mic holders (X/Y, NOS, ORTF) on [illicitapothecary.com](https://www.illicitapothecary.com).

- `embed.js` builds the section under the home page hero. It is loaded by one line in the page's header code injection:

  `<script type="module" src="https://cdn.jsdelivr.net/gh/jdg511/V2-Mic-Holders@main/embed.js"></script>`

- It switches itself off after 30 December 2026 (the `ENDS` line at the top of `embed.js`).
- `assets/` holds the 3D stage script, the compact models, and the pictures.

After changing a file here, clear the CDN copy by opening
`https://purge.jsdelivr.net/gh/jdg511/V2-Mic-Holders@main/embed.js` (same idea for any other file).

Copyright Illicit Apothecary. All rights reserved. The models and pictures are here to be shown on the site, not to be reused or printed.
