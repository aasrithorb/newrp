import { build } from "esbuild";
import {
  readFileSync,
  writeFileSync,
  cpSync,
  readdirSync,
  mkdirSync,
} from "node:fs";
const read = (file) => readFileSync(file, "utf8");
const guides = Object.fromEntries(
  readdirSync("src/guides").map((file) => [
    file.slice(0, -5),
    read("src/guides/" + file),
  ]),
);
const pages = JSON.parse(read("src/pages.json"));
const styles = new Set(Object.values(pages).flatMap((page) => page.styles));
const css = [...styles]
  .map((name) => read("styles/" + name + ".css"))
  .join("\n")
  .replace(/url\(\.\.\/([^\)]+\.woff2)\)/g, (_, name) => {
    const font = readFileSync("public/" + name).toString("base64");
    return "url(data:font/woff2;base64," + font + ")";
  });
mkdirSync("dist/styles", { recursive: true });
cpSync("public", "dist", { recursive: true });
writeFileSync("dist/styles/app.css", css);
await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  jsx: "automatic",
  format: "iife",
  define: { "process.env.NODE_ENV": '"production"' },
  outfile: "dist/app.js",
  plugins: [
    {
      name: "guide-pages",
      setup(build) {
        build.onResolve({ filter: /articles\.js$/ }, () => ({
          path: "articles",
          namespace: "guides",
        }));
        build.onLoad({ filter: /.*/, namespace: "guides" }, () => ({
          contents: JSON.stringify(guides),
          loader: "json",
        }));
      },
    },
  ],
});
writeFileSync("dist/index.html", read("src/template.html"));
console.log("Built " + Object.keys(pages).length + " pages in dist/");
