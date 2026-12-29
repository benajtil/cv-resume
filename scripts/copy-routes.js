// GitHub Pages has no server-side routing, so opening a page such as
// /graphic-design directly returns 404 unless a file exists at that path.
import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["graphic-design"];

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${route}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
