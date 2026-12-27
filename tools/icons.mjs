// Draws the app icons: the centre circle of a pitch with an orange ball on the spot. node tools/icons.mjs
// Needs Playwright's Chromium.
import { createRequire } from "node:module";
import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const root = path.resolve(import.meta.dirname, "..");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#0b5236"/><path d="M0 0h20v100H0zM40 0h20v100H40zM80 0h20v100H80z" fill="#0e5e3e"/><g fill="none" stroke="#f2f7f2" stroke-width="4"><path d="M0 50h100"/><circle cx="50" cy="50" r="27"/></g><circle cx="50" cy="50" r="13" fill="#ff7a3d"/></svg>`;
const b = await chromium.launch();
for (const size of [180, 192, 512]) {
  const p = await b.newPage({ viewport: { width: size, height: size } });
  await p.setContent(`<style>*{margin:0}svg{display:block;width:100vw;height:100vh}</style>${svg}`);
  await p.screenshot({ path: path.join(root, `icons/icon-${size}.png`) });
}
await b.close();
