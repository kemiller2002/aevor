// Characters (PX02, WEB-PX-CHR-001..008, WEB-COPY-006/008). Run without
// script: the roster and dossiers are static pages. The checks cover real
// routes and cross-links, the recurring-character disclosure (no playable
// build implied), at most one approved decorative portrait per dossier, and the
// reading order of the two regions at narrow and wide widths.
import { pageUrl } from "./site.mjs";
import { result, withPage } from "./harness.mjs";

const isDossier = (route) => route.startsWith("characters/") && route !== "characters/";

const rosterState = (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("main .aevor-roster li a")].map((a) => ({
      href: a.href,
      name: a.querySelector(".aevor-roster__name")?.textContent.trim(),
      role: a.querySelector(".aevor-roster__role")?.textContent.trim(),
      hook: a.querySelector(".aevor-roster__hook")?.textContent.trim(),
    })));

const dossierState = (page) =>
  page.evaluate(() => {
    const main = document.querySelector("main");
    const box = (selector) => {
      const r = main.querySelector(selector)?.getBoundingClientRect();
      return r ? { x: Math.round(r.left), y: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY) } : null;
    };
    const regions = [...main.querySelectorAll(".aevor-dossier > *")].map((el) => el.className.split(" ")[0]);
    return {
      h1: [...main.querySelectorAll("h1")].map((h) => h.textContent.trim()),
      eyebrow: main.querySelector(".aevor-opening .forma-eyebrow")?.textContent.trim(),
      sections: [...main.querySelectorAll("h2[id]")].map((h) => h.id),
      images: [...main.querySelectorAll("img, picture, svg image, figure")].map((el) => ({ approved: el.matches("img.aevor-slot-image[data-aevor-asset]"), decorative: el.closest("[aria-hidden='true']") !== null && el.getAttribute("alt") === "" })),
      terms: [...main.querySelectorAll(".aevor-dossier__rail dt")].map((dt) => dt.textContent.trim()),
      disclosure: [...main.querySelectorAll(".aevor-dossier__rail dd")].at(-1)?.textContent.trim() ?? "",
      current: [...main.querySelectorAll('.aevor-dossier__others a[aria-current="page"]')].map((a) => a.href),
      others: [...main.querySelectorAll(".aevor-dossier__others a")].map((a) => a.href),
      actions: [...main.querySelectorAll(".aevor-dossier__body .forma-actions a")].map((a) => a.href),
      regions,
      body: box(".aevor-dossier__body"),
      rail: box(".aevor-dossier__rail"),
      list: box(".aevor-dossier__others"),
    };
  });

// The roster names exactly the generated dossiers, and each entry leads to a
// dossier with that name and role.
const checkRoster = (browser, origin, routes) =>
  withPage(browser, { javaScriptEnabled: false, viewport: { width: 1280, height: 900 } }, async (page) => {
    await page.goto(pageUrl(origin, "characters/"), { waitUntil: "load" });
    const entries = await rosterState(page);
    const expected = routes.filter(isDossier).map((route) => pageUrl(origin, route));
    const sameSet = entries.length === expected.length && expected.every((href) => entries.some((e) => e.href === href));
    const complete = entries.every((e) => e.name && e.role && e.hook);
    const followed = await entries.reduce(async (accP, entry) => {
      const acc = await accP;
      await page.goto(entry.href, { waitUntil: "load" });
      const state = await dossierState(page);
      return [...acc, result("characters-roster-entry", "characters/", entry.name ?? "?", state.h1.length === 1 && state.h1[0] === entry.name && (state.eyebrow ?? "").endsWith(entry.role), JSON.stringify({ entry, h1: state.h1, eyebrow: state.eyebrow }))];
    }, Promise.resolve([]));
    return [
      result("characters-roster-real", "characters/", "1280px", sameSet && complete, JSON.stringify({ entries: entries.length, expected: expected.length })),
      ...followed,
    ];
  });

const checkDossier = (browser, origin, routes, route, width) =>
  withPage(browser, { javaScriptEnabled: false, viewport: { width, height: 900 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const s = await dossierState(page);
    const context = `${width}px`;
    const known = new Set([...routes.map((r) => pageUrl(origin, r))]);
    const readingOrder = s.body && s.rail && s.list && (width >= 1280
      ? s.rail.x > s.body.x && s.list.x === s.rail.x && s.list.y > s.rail.y
      : s.body.bottom <= s.rail.y && s.rail.bottom <= s.list.y);
    return [
      result("dossier-structure", route, context, s.h1.length === 1 && ["person", "notices", "moment"].every((id) => s.sections.includes(id)), JSON.stringify({ h1: s.h1, sections: s.sections })),
      result("dossier-portrait-approved", route, context, s.images.length <= 1 && s.images.every((i) => i.approved && i.decorative), `${JSON.stringify(s.images)}; a dossier may carry one approved, decorative slot image and nothing else`),
      result("dossier-recurring-disclosure", route, context, s.terms.length === 4 && /recurring character/i.test(s.disclosure) && /playable sheet will follow/i.test(s.disclosure), JSON.stringify({ terms: s.terms, disclosure: s.disclosure })),
      result("dossier-current-character", route, context, s.current.length === 1 && s.current[0] === page.url(), JSON.stringify(s.current)),
      result("dossier-real-links", route, context, s.others.length >= 7 && s.actions.length >= 1 && [...s.others, ...s.actions].every((href) => known.has(href)), JSON.stringify([...s.others, ...s.actions].filter((href) => !known.has(href)))),
      result("dossier-reading-order", route, context, s.regions.join(",") === "aevor-dossier__body,aevor-dossier__rail,aevor-dossier__others" && !!readingOrder, JSON.stringify({ regions: s.regions, body: s.body, rail: s.rail, list: s.list })),
    ];
  });

// Characters are reachable from the pages that introduce them.
const checkEntryPoints = (browser, origin) =>
  withPage(browser, { javaScriptEnabled: false, viewport: { width: 1280, height: 900 } }, async (page) => {
    const target = pageUrl(origin, "characters/");
    const linksFrom = async (route) => {
      await page.goto(pageUrl(origin, route), { waitUntil: "load" });
      return page.evaluate((t) => [...document.querySelectorAll("main a[href]")].some((a) => a.href === t), target);
    };
    const home = await linksFrom("");
    const chicago = await linksFrom("world/chicago/");
    return [result("characters-entry-points", "characters/", "home, world/chicago/", home && chicago, JSON.stringify({ home, chicago }))];
  });

export const characterChecks = (browser, origin, routes) =>
  routes.includes("characters/")
    ? [
        () => checkRoster(browser, origin, routes),
        () => checkEntryPoints(browser, origin),
        ...routes.filter(isDossier).flatMap((route) => [390, 1280].map((width) => () => checkDossier(browser, origin, routes, route, width))),
      ]
    : [];
