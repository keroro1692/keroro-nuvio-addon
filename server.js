const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, "manifest.json"), "utf8"));
const PORT = process.env.PORT || 7000;

function send(res, data) {
  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, max-age=60"
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);

  if (req.method !== "GET") return send(res, { error: "Method not allowed" });
  if (pathname === "/manifest.json") return send(res, manifest);

  if (pathname.startsWith("/catalog/series/keroro-episodios")) {
    // Los episodios se añadirán cuando exista un catálogo verificable y autorizado.
    return send(res, { metas: [] });
  }

  if (pathname.startsWith("/meta/series/keroro:")) {
    return send(res, { meta: null });
  }

  if (pathname.startsWith("/stream/series/keroro:")) {
    // No se proporcionan enlaces de reproducción sin autorización verificable.
    return send(res, { streams: [] });
  }

  res.writeHead(404, { "Access-Control-Allow-Origin": "*" });
  res.end("Not found");
});

server.listen(PORT, () => {
  console.log(`Keroro Nuvio addon listening on port ${PORT}`);
});
