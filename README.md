# NCRS Editor, SurvivalDub version (Spanish)

This is a **modified version** of the [NeedCoolerShoes editor](https://github.com/NeedCoolerShoes/editor),
the skin editor of [NeedCoolerShoes](https://needcoolershoes.com). All credit for the editor goes to its authors.

SurvivalDub modified it in August 2026 and uses it at [survivaldub.com/skins](https://survivaldub.com/skins).
It is based on the original commit
[`b17b690`](https://github.com/NeedCoolerShoes/editor/commit/b17b690c205041da79651c60c51129084753c69d) (2 July 2026).

## What we changed

- **Translation:** most of the desktop interface is in Spanish (tools, layers, palettes, import and export).
- **Body part buttons** (`src/ui/tools/part_toggles.js`): they show a preview of the current skin instead of fixed images.
- **Starting skin** (`src/editor/main.js`): the editor tries to open with `/skins/steve.png` as the first layer. Known issue: a new project has no layer yet at that point, so the image is not applied. Our page adds a blank layer afterwards.
- **Fullscreen** (`src/ui/main.js`): the button asks for browser fullscreen on every layout, and the editor covers the whole window.
- **Styles** (`src/ui/config/main.js`, `src/ui/config/tabs/import/quick_search.js`): wider side panel, and changes to the tab buttons and the gallery search.
- `package-lock.json`: dependency versions used in our build.

This source was recreated in December 2026 to match the build used on our site.
We compared both builds: the editor code and texts match. Only generated names and the order of some library code differ.

`/skins/steve.png` is not included in this repository. The site that hosts the editor has to provide it.

## Building the library

```
npm ci --ignore-scripts
npx vite build --config vite-lib.config.js
```

The result is in `dist/` (`ncrs-editor.js` and `ncrs-editor.umd.cjs`).

## License

GPLv3 or later, the same as the original. See [LICENSE.md](LICENSE.md).

---

The original README follows.

## NCRS Editor

This is the repo for the current editor for [NeedCoolerShoes](https://needcoolershoes.com).

It is GPLv3 or later.

It uses [Lit](https://lit.dev) for web component based UI.

### Running
1. Have NPM and NodeJS installed on your system
2. Open the cloned repository's directory in your Console
3. run `npm install`
4. run `npm run dev`
5. The localhost URL should appear in the console, copy that into your browser's URL bar