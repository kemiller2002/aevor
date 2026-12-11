// VP02 performance evidence: cold first-view transfer, LCP and CLS.
// Lab conditions (emulation, not a physical device): Chromium, 390x844,
// DPR 3, cold cache, CDP throttling of 150ms RTT, 1.6Mbps down, 750Kbps up,
// 4x CPU slowdown. Three runs per route and theme; reports median and worst.
// Usage: AEVOR_DIST=dist-vp02 node vp02-perf.mjs [route ...]
// Note: the local server has no compression, so transfer equals file size
// (a worst case relative to a compressing host).
import { writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { composition, pageUrl, routeName, startServer, themes } from "./site.mjs";

const runs = 3;
const routes = process.argv.length > 2 ? process.argv.slice(2).map((r) => (r === "home" ? "" : r)) : [""];
const conditions = { latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8, cpu: 4 };
const outDir = fileURLToPath(new URL(`./results/vp02/perf/`, import.meta.url));

const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const worst = (xs) => Math.max(...xs);

// Runs in the page before any script: records LCP and CLS.
const observe = () => {
  window.__vitals = { lcp: 0, cls: 0, lcpElement: null };
  new PerformanceObserver((list) => list.getEntries().forEach((e) => {
    window.__vitals.lcp = e.startTime;
    window.__vitals.lcpElement = e.element ? `${e.element.tagName.toLowerCase()}.${[...e.element.classList].join(".")}` : null;
  })).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => list.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__vitals.cls += e.value; }))
    .observe({ type: "layout-shift", buffered: true });
};

const measure = (browser, origin) => async ({ route, theme, run }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, colorScheme: theme, isMobile: true, hasTouch: true });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: conditions.latency, downloadThroughput: conditions.downloadThroughput, uploadThroughput: conditions.uploadThroughput });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: conditions.cpu });
  const finished = [];
  const types = new Map();
  cdp.on("Network.responseReceived", (e) => types.set(e.requestId, e.type));
  cdp.on("Network.loadingFinished", (e) => finished.push({ id: e.requestId, bytes: e.encodedDataLength }));
  await page.addInitScript(observe);
  await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  const vitals = await page.evaluate(() => window.__vitals);
  const byType = finished.reduce((acc, { id, bytes }) => ({ ...acc, [types.get(id) ?? "Other"]: (acc[types.get(id) ?? "Other"] ?? 0) + bytes }), {});
  await context.close();
  return { route, theme, run, transferBytes: finished.reduce((s, f) => s + f.bytes, 0), imageBytes: byType.Image ?? 0, byType, requests: finished.length, lcpMs: Math.round(vitals.lcp), lcpElement: vitals.lcpElement, cls: Math.round(vitals.cls * 1000) / 1000 };
};

const main = async () => {
  await mkdir(outDir, { recursive: true });
  const server = await startServer();
  const browser = await chromium.launch();
  const jobs = routes.flatMap((route) => themes.flatMap((theme) => Array.from({ length: runs }, (_, i) => ({ route, theme, run: i + 1 }))));
  const results = await jobs.reduce(async (accP, job) => [...(await accP), await measure(browser, server.origin)(job)], Promise.resolve([]));
  await browser.close();
  await server.close();
  const groups = routes.flatMap((route) => themes.map((theme) => {
    const rs = results.filter((r) => r.route === route && r.theme === theme);
    const stat = (k) => ({ median: median(rs.map((r) => r[k])), worst: worst(rs.map((r) => r[k])) });
    return { route, theme, transferBytes: stat("transferBytes"), imageBytes: stat("imageBytes"), lcpMs: stat("lcpMs"), cls: stat("cls"), lcpElement: rs[0].lcpElement };
  }));
  const label = (process.env.AEVOR_DIST ?? "dist").replaceAll("/", "-");
  await writeFile(`${outDir}${label}.json`, JSON.stringify({ composition, conditions, browser: "chromium", device: "emulated 390x844 DPR3", runs, results, groups }, null, 2));
  groups.forEach((g) => console.log(`${routeName(g.route)} ${g.theme}: transfer ${(g.transferBytes.median / 1024).toFixed(0)}KiB (worst ${(g.transferBytes.worst / 1024).toFixed(0)}) images ${(g.imageBytes.worst / 1024).toFixed(0)}KiB LCP ${g.lcpMs.median}ms (worst ${g.lcpMs.worst}) CLS ${g.cls.median} (worst ${g.cls.worst}) lcp=${g.lcpElement}`));
};

await main();
