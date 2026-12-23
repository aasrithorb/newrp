import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { extname, resolve, sep } from "node:path";
import { readFile } from "node:fs/promises";
const root = resolve(fileURLToPath(new URL("./dist/", import.meta.url)));
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".md": "text/markdown; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    const file = resolve(root, "." + path, extname(path) ? "" : "index.html");
    if (!file.startsWith(root + sep)) throw Error();
    const data = await readFile(file);
    res.writeHead(200, {
      "Content-Type": types[extname(file)] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(
      extname(file) === ".html"
        ? data
            .toString()
            .replace(
              /<script>if\(location.protocol.*?<\/script>/,
              '<base href="/">',
            )
        : data,
    );
  } catch {
    res.writeHead(404);
    res.end("File not found");
  }
}).listen(port, "127.0.0.1", () =>
  console.log("Hyperparameter is running at http://127.0.0.1:" + port),
);
