import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const port = Number(process.env.PORT || 4178);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8"
};

const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    const fileName = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
    const fullPath = normalize(join(root, fileName));

    if (!fullPath.startsWith(root)) {
      throw new Error("Invalid path");
    }

    const data = await readFile(fullPath);
    res.writeHead(200, { "content-type": types[extname(fullPath)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Soft Orbit running at http://127.0.0.1:${port}`);
});
