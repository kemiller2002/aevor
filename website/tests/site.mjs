// Shared, side-effect-free helpers for the Aevor website browser checks.
// The site is served under a project subpath to reproduce GitHub Pages
// project-relative hosting (https://<owner>.github.io/<repo>/...).
import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, normalize, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

// AEVOR_DIST selects another build directory under website/, such as the
// development-only cinematic specimen (dist-vp02). Default: dist.
const buildDir = process.env.AEVOR_DIST ?? "dist";
export const distRoot = fileURLToPath(new URL(`../${buildDir}/`, import.meta.url));
// The site base recorded by the generator (see website/generate.fsx).
export const buildInfo = JSON.parse(await readFile(new URL(`../${buildDir}/build-info.json`, import.meta.url), "utf8"));
export const basePath = buildInfo.siteBase;
// "site" (the deployed cinematic composition, OD-WEB-011), "editorial" (the
// previous deployed design), "cinematic" (VP02 development specimen) or
// "preview" (the former nested preview). All but editorial share the cinematic
// composition's checks.
export const composition = buildInfo.composition ?? "editorial";
export const isCinematicComposition = ["cinematic", "preview", "site"].includes(composition);

export const widths = [320, 375, 390, 768, 1024, 1440, 1920];
export const themes = ["dark", "light"];

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".wasm": "application/wasm",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

const listFiles = async (dir) =>
  (await readdir(dir, { withFileTypes: true }))
    .map((entry) => ({ entry, path: join(dir, entry.name) }))
    .reduce(
      async (accP, { entry, path }) => [
        ...(await accP),
        ...(entry.isDirectory() ? await listFiles(path) : [path]),
      ],
      Promise.resolve([]),
    );

// Every generated directory index page of this build is a route: "",
// "world/", "play/", ... Taken from the generator's inventory, so a nested
// build (the preview under preview/cinematic/) is not tested as part of its
// parent; every listed page must exist.
export const discoverRoutes = async () => {
  const files = new Set((await listFiles(distRoot)).map((file) => relative(distRoot, file).split(sep).join("/")));
  const routes = buildInfo.routes.map((r) => r.output).filter((o) => o.endsWith("index.html"));
  const missing = routes.filter((o) => !files.has(o));
  if (missing.length) throw new Error(`build-info lists missing pages: ${missing.join(", ")}`);
  return routes.map((o) => o.slice(0, -"index.html".length)).sort();
};

export const routeName = (route) => (route === "" ? "home" : route.replace(/\/$/, "").replaceAll("/", "-"));

const resolveRequest = async (urlPath) => {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  if (!decoded.startsWith(basePath)) return null;
  const local = normalize(join(distRoot, decoded.slice(basePath.length)));
  if (!local.startsWith(distRoot)) return null;
  const info = await stat(local).catch(() => null);
  if (info?.isDirectory()) return join(local, "index.html");
  return info?.isFile() ? local : null;
};

const notFoundPage = async () => readFile(join(distRoot, "404.html")).catch(() => Buffer.from("Not found"));

export const startServer = () =>
  new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      const file = await resolveRequest(req.url ?? "/");
      const [status, body, type] = file
        ? [200, await readFile(file), contentTypes[extname(file)] ?? "application/octet-stream"]
        : [404, await notFoundPage(), contentTypes[".html"]];
      res.writeHead(status, { "content-type": type });
      res.end(body);
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ origin: `http://127.0.0.1:${port}`, close: () => new Promise((r) => server.close(r)) });
    });
  });

export const pageUrl = (origin, route) => `${origin}${basePath}${route}`;
