// Browser acceptance checks for every generated route.
// Usage: node browser-acceptance.mjs ; env BROWSER=chromium|firefox|webkit.
// Writes results/acceptance-<browser>.json and exits non-zero on any failure.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import * as playwright from "playwright";
import { basePath, buildInfo, composition, isCinematicComposition, discoverRoutes, pageUrl, startServer, themes, widths } from "./site.mjs";
import { clickAndArrive, openNavDisclosure, pointerClickAndArrive, result, withPage } from "./harness.mjs";
import { layoutChecks, typographyChecks } from "./layout-typography.mjs";
import { themeChoiceChecks } from "./theme-choice.mjs";
import { characterChecks } from "./characters.mjs";
import { visitorToPlayChecks } from "./visitor-to-play.mjs";

const require = createRequire(import.meta.url);
const axeSource = await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const browserName = process.env.BROWSER ?? "chromium";
const resultsDir = fileURLToPath(new URL("./results/", import.meta.url));

// Approved palette; OD-WEB-014 fixes the actual page to Midnight regardless of OS.
const expectedSurface = { dark: "rgb(23, 28, 34)", light: "rgb(241, 232, 214)" };
const axeTags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

const checkTheme = (browser, origin, route) => async (theme) =>
  withPage(browser, { colorScheme: theme, viewport: { width: 1280, height: 900 } }, async (page, consoleErrors) => {
    const response = await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    await page.addScriptTag({ content: axeSource });
    const axe = await page.evaluate(async (tags) => {
      const run = await window.axe.run(document, { runOnly: { type: "tag", values: tags } });
      return run.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s) e.g. ${v.nodes[0]?.target}`);
    }, axeTags);
    const surface = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    return [
      result("http-200", route, theme, response?.status() === 200, String(response?.status())),
      result("axe-wcag22aa", route, theme, axe.length === 0, axe.join("; ")),
      result("theme-surface", route, theme, surface === expectedSurface.dark, surface),
      result("console-clean", route, theme, consoleErrors.length === 0, consoleErrors.join("; ")),
    ];
  });

const checkWidth = (browser, origin, route) => async (width) =>
  withPage(browser, { viewport: { width, height: 800 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    return [result("no-horizontal-overflow", route, `${width}px`, overflow <= 0, `overflow ${overflow}px`)];
  });

// WEB-PLAY-017, WEB-IMAG-034: the overview itself shows a readable card from
// each deck, without JavaScript. A link to another page is not sufficient.
const cardState = () => {
  const section = document.querySelector('section[aria-labelledby="decks"]');
  return [...(section?.querySelectorAll(".aevor-overview-card-pair .aevor-card") ?? [])].map((card) => {
    const box = (el) => el.getBoundingClientRect();
    const face = card.querySelector(".aevor-card__face");
    const lines = card.querySelector(".aevor-card__lines");
    const mark = card.querySelector(".aevor-card__mark");
    return {
      deck: card.dataset.aevorDeck,
      title: card.querySelector(".aevor-card__title").textContent.trim(),
      text: lines.textContent.replace(/\s+/g, " "),
      visible: box(card).width > 0 && box(card).height > 0 && box(card).left >= -1 && box(card).right <= innerWidth + 1,
      fit: box(lines).bottom <= box(face).bottom + 1 && face.scrollWidth <= face.clientWidth + 1 && box(face).bottom <= box(mark).top + 1,
    };
  });
};
const checkOverviewCards = (browser, origin, width, theme) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: theme, viewport: { width, height: 900 } }, async (page) => {
    const route = "play/";
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const state = await page.evaluate(cardState);
    const world = state.find((c) => c.deck === "world");
    const agency = state.find((c) => c.deck === "agency");
    const context = `${width}px / ${theme} / no script`;
    return [
      result("overview-cards-both-decks", route, context,
        state.length === 2 && world?.title === "The Missing Piece" && agency?.title === "A Moment of Clarity" &&
        world.text.includes("+3 to finding out something you don’t know") && agency.text.includes("The GM points out a connection between two things you already know"), JSON.stringify(state)),
      result("overview-cards-readable", route, context, state.length === 2 && state.every((c) => c.visible && c.fit), JSON.stringify(state)),
    ];
  });

const checkKeyboard = (browser, origin, route) =>
  withPage(browser, { viewport: { width: 1280, height: 900 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    const first = await page.evaluate(() => {
      const el = document.activeElement;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        className: el.className,
        href: el.getAttribute("href"),
        visible: rect.width > 0 && rect.height > 0 && rect.top >= 0,
        outlined: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0,
        shadowed: style.boxShadow !== "none",
      };
    });
    await page.keyboard.press("Enter");
    const mainFocused = await page.evaluate(() => document.activeElement?.id === "main-content");
    return [
      result("skip-link-first", route, "keyboard", first.href === "#main-content" && first.visible, JSON.stringify(first)),
      result("focus-indicator", route, "keyboard", first.outlined || first.shadowed, JSON.stringify(first)),
      result("skip-link-moves-focus", route, "keyboard", mainFocused),
    ];
  });

const checkNoScript = (browser, origin, route) =>
  withPage(browser, { javaScriptEnabled: false, viewport: { width: 390, height: 800 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const state = await page.evaluate(() => ({
      h1: document.querySelector("h1")?.textContent?.trim() ?? "",
      navLinks: document.querySelectorAll("nav a[href]").length,
      mainText: document.querySelector("main")?.innerText.trim().length ?? 0,
    }));
    return [result("no-script-content", route, "javascript disabled", state.h1 !== "" && state.navLinks >= 3 && state.mainText > 200, JSON.stringify(state))];
  });

// L01: exercise the actual header without JS, at both ends of the layout
// range and in both themes. All advertised destinations must be generated.
const checkNavigation = (browser, origin, routes, route, width, theme) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: theme, viewport: { width, height: 900 } }, async (page) => {
    const context = `${width}px / ${theme} / no script`;
    const initial = pageUrl(origin, route);
    await page.goto(initial, { waitUntil: "load" });
    // Collapsed disclosure (phone widths): links hidden until the toggle is
    // activated, then every destination is shown. Without script.
    const disclosure = await openNavDisclosure(page, { keyboard: width < 400 });
    const brand = page.getByRole("link", { name: "Aevor home", exact: true });
    const nav = page.getByRole("navigation", { name: "Primary", exact: true });
    const links = nav.locator("a[href]");
    const state = await nav.evaluate((element) => [...element.querySelectorAll("a[href]")].map((a) => {
      const rect = a.getBoundingClientRect();
      const style = getComputedStyle(a);
      return { href: a.href, current: a.getAttribute("aria-current"), label: a.textContent.trim(),
        width: rect.width, height: rect.height, left: rect.left, right: rect.right,
        visible: style.visibility === "visible" && style.display !== "none" && rect.top >= 0 && rect.bottom <= innerHeight,
        underlined: parseFloat(style.borderBottomWidth) > 0 && style.borderBottomColor !== "rgba(0, 0, 0, 0)" };
    }));
    const info = buildInfo;
    const expected = info.navigation.map((item) => pageUrl(origin, item.path));
    const current = state.filter((item) => item.current === "page" || item.current === "true");
    const expectedSection = info.routes.find((item) => item.path === route)?.section;
    const checks = [
      result("header-brand-home", route, context, await brand.count() === 1 && await brand.isVisible()),
      result("header-real-destinations", route, context, state.length === expected.length && new Set(state.map((s) => s.href)).size === state.length && state.every((s, i) => s.href === expected[i] && routes.includes(info.navigation[i].path) && s.label === info.navigation[i].label), JSON.stringify(state)),
      result("header-current-page", route, context, expectedSection == null ? current.length === 0 : current.length === 1 && current[0].href === pageUrl(origin, expectedSection) && current[0].current === (expectedSection === route ? "page" : "true") && current[0].underlined, JSON.stringify(current)),
      result("header-visible-touch-targets", route, context, state.every((s) => s.visible && s.width >= 44 && s.height >= 44 && s.left >= 0 && s.right <= width), JSON.stringify(state)),
      ...(disclosure ? [result("header-disclosure-opens", route, context, !disclosure.before.open && disclosure.before.linksVisible === 0 && disclosure.after.open && disclosure.after.linksVisible === disclosure.after.links, JSON.stringify(disclosure))] : []),
    ];
    for (let i = 0; i < state.length; i++) {
      await openNavDisclosure(page);
      const reached = await pointerClickAndArrive(page, links.nth(i), state[i].href);
      // Return directly so same-route clicks and browser history differences
      // do not prevent the remaining destinations from being checked.
      await page.goto(initial, { waitUntil: "load" });
      checks.push(result("header-link-navigation", route, context, reached, state[i].href));
    }
    checks.push(result("header-home-navigation", route, context, await clickAndArrive(page, brand, pageUrl(origin, ""))));
    if (route !== "") {
      await page.goBack({ waitUntil: "load" });
      checks.push(result("header-browser-back", route, context, page.url() === initial));
    }
    return checks;
  });

// L02: inspect actual footer composition and exercise all destinations,
// including the secondary-only route and the branded error page.
const checkFooter = (browser, origin, route, width, theme) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: theme, viewport: { width, height: 900 } }, async (page) => {
    const context = `${width}px / ${theme} / no script`;
    const initial = pageUrl(origin, route);
    const response = await page.goto(initial, { waitUntil: "load" });
    const footer = page.getByRole("contentinfo");
    const nav = footer.getByRole("navigation", { name: "Explore Aevor", exact: true });
    const links = nav.getByRole("link");
    const info = buildInfo;
    const expected = info.footerNavigation.map((item) => ({ href: pageUrl(origin, item.path), label: item.label }));
    const state = await footer.evaluate((element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return { tone: element.getAttribute("data-forma-tone"), background: style.backgroundColor,
        width: rect.width, text: element.innerText, links: [...element.querySelectorAll("nav a[href]")].map((a) => {
          const box = a.getBoundingClientRect();
          return { href: a.href, label: a.textContent.trim(), current: a.getAttribute("aria-current"),
            width: box.width, height: box.height, left: box.left, right: box.right };
        }) };
    });
    const current = state.links.filter((item) => item.current === "page");
    const currentExpected = expected.some((item) => item.href === initial);
    const checks = [
      result("footer-landmark", route, context, await footer.count() === 1 && await nav.count() === 1 && await nav.isVisible()),
      result("footer-real-destinations", route, context, state.links.length === expected.length && new Set(state.links.map((s) => s.href)).size === expected.length && state.links.every((s, i) => s.href === expected[i].href && s.label === expected[i].label), JSON.stringify(state.links)),
      result("footer-current-page", route, context, currentExpected ? current.length === 1 && current[0].href === initial : current.length === 0),
      result("footer-adaptive-surface", route, context, state.tone === "surface" && state.background !== expectedSurface.light, state.background),
      result("footer-reflow-targets", route, context, state.width <= width && state.links.every((s) => s.width >= 24 && s.height >= 24 && s.left >= 0 && s.right <= width), JSON.stringify(state.links)),
      result("footer-no-status-note", route, context, !state.text.includes("Development preview") && !state.text.includes("not yet published")),
      result("footer-source-page", route, context, response?.status() === (route === "no-such-page/" ? 404 : 200)),
    ];
    for (let i = 0; i < state.links.length; i++) {
      await links.nth(i).focus();
      const focused = await links.nth(i).evaluate((a) => document.activeElement === a);
      // Activate from the keyboard. The site uses smooth scrolling, so a
      // pointer click issued while focus() is still scrolling the footer
      // into view never sees a stable element in Chromium or WebKit.
      await Promise.all([page.waitForURL(expected[i].href, { waitUntil: "load" }), links.nth(i).press("Enter")]);
      checks.push(result("footer-link-navigation", route, context, focused && page.url() === expected[i].href, expected[i].href));
      // WebKit can abort a navigation during a lazy image fetch. Network
      // idle may already have fired before load. Check the actual images
      // in view and fail if one is missing. Poll outside the no-script page.
      const deadline = Date.now() + 10000;
      const pending = () => page.evaluate(() => [...document.images].filter(img => {
        const box = img.getBoundingClientRect();
        return box.width && box.height && box.top < innerHeight && box.bottom > 0 &&
          (!img.complete || !img.naturalWidth);
      }).map(img => img.currentSrc || img.src));
      let images = await pending();
      while (images.length && Date.now() < deadline) {
        await new Promise(resolve => setTimeout(resolve, 50));
        images = await pending();
      }
      checks.push(result("footer-destination-images", route, context, !images.length, images.join(", ")));
      await page.goto(initial, { waitUntil: "load" });
    }
    return checks;
  });

// Visual remediation: assert that actual interior pages now use the editorial
// layout and real contextual destinations, not just an empty shell.
const checkEditorial = (browser, origin, route, width, theme) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: theme, viewport: { width, height: 900 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const context = `${width}px / ${theme}`;
    const root = page.locator(".forma-doc");
    const nav = root.locator(".forma-doc__nav");
    const content = root.locator(".forma-doc__content");
    const aside = root.locator(".forma-doc__aside");
    const [n, c, a] = await Promise.all([nav.boundingBox(), content.boundingBox(), aside.boundingBox()]);
    const local = await nav.locator("a").evaluateAll((links) => links.map((link) => ({ href: link.href, current: link.getAttribute("aria-current") })));
    const current = local.filter((link) => link.current === "page");
    const isWorld = route.startsWith("world/");
    const checks = [
      result("editorial-regions", route, context, await root.count() === 1 && !!n && !!c && !!a),
      result("editorial-responsive-composition", route, context, !!n && !!c && !!a && (width >= 1440 ? n.x + n.width <= c.x + 1 && c.x + c.width <= a.x + 1 : n.y + n.height <= c.y + 1 && c.y + c.height <= a.y + 1), JSON.stringify({ n, c, a })),
      result("editorial-real-local-nav", route, context, local.length >= 3 && (isWorld ? current.length === 1 && current[0].href === page.url() : local.every((link) => link.href.startsWith(page.url() + "#")))),
    ];
    for (const item of local) {
      // Follow a real destination without requiring a runtime.
      const index = local.indexOf(item);
      checks.push(result("editorial-link", route, context, await clickAndArrive(page, nav.locator("a").nth(index), item.href), item.href));
      await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    }
    return checks;
  });

// PX01 (WEB-PX-LAY-002/003): interior pages use the compact masthead; at
// 390x844 the masthead plus local navigation stays at least 25% shorter than
// the pre-PX01 baseline (493px on world/hidden-knowledge/, measured
// 2026-12-11 with tests/measure-top.mjs), and the title and lead are in the
// first viewport. Home keeps the full masthead.
const compactFootprintLimit = Math.floor(493 * 0.75);
// Cinematic mobile masthead: 56-72px (WEB-MOB, deviation D1 resolved by the
// Forma 1.6.0 nav disclosure). The preview's notice sits above the header, so
// the masthead's own height is checked against 72px and everything above the
// content against a quarter of the viewport (WEB-MOB-007).
const cinematicMastheadLimit = 72;
const firstQuarter = Math.floor(844 / 4);
const checkMastheadDensity = (browser, origin, route) =>
  withPage(browser, { viewport: { width: 390, height: 844 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const state = await page.evaluate(() => {
      const box = (selector) => document.querySelector(selector)?.getBoundingClientRect() ?? null;
      const header = box(".forma-site-header");
      const local = box("main .forma-doc__nav");
      const lead = box("main h1 ~ .forma-lead");
      return {
        density: document.querySelector(".forma-site-header")?.getAttribute("data-aevor-masthead"),
        top: Math.round(Math.max(header?.bottom ?? 0, local?.bottom ?? 0) + scrollY),
        headerBottom: Math.round((header?.bottom ?? 0) + scrollY),
        headerHeight: Math.round(header?.height ?? 0),
        h1Top: Math.round((box("main h1")?.top ?? 0) + scrollY),
        leadBottom: lead ? Math.round(lead.bottom + scrollY) : null,
      };
    });
    const interior = route !== "";
    // Cinematic composition (VP02): one compact masthead on every route,
    // 56-72px at 390x844 (mobile cinematic requirements), measured on the
    // header alone; title and lead still in the first viewport.
    const cinematic = isCinematicComposition;
    const limit = cinematic ? cinematicMastheadLimit : interior ? compactFootprintLimit : null;
    const ok = cinematic
      ? state.headerHeight <= limit && state.headerBottom <= firstQuarter && state.h1Top < 844 && (state.leadBottom === null || state.leadBottom <= 844)
      : interior
        ? state.density === "compact" && state.top <= compactFootprintLimit && state.h1Top < 844 && (state.leadBottom === null || state.leadBottom <= 844)
        : state.density === "full";
    return [result("masthead-density", route, "390x844", ok, JSON.stringify({ ...state, composition, limit, ...(cinematic ? { firstQuarter } : {}) }))];
  });

const checkReducedMotion = (browser, origin, route) =>
  withPage(browser, { reducedMotion: "reduce", viewport: { width: 1280, height: 900 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
    return [result("reduced-motion-static", route, "prefers-reduced-motion", running === 0, `${running} running animation(s)`)];
  });

const checkNotFound = (browser, origin) =>
  withPage(browser, { viewport: { width: 1280, height: 900 } }, async (page) => {
    const response = await page.goto(`${origin}${basePath}no-such-page/`, { waitUntil: "load" });
    const navLinks = await page.evaluate(() => document.querySelectorAll("nav a[href]").length);
    return [result("branded-404", "no-such-page/", "missing route", response?.status() === 404 && navLinks >= 3, `status ${response?.status()}, nav ${navLinks}`)];
  });

const sequence = (thunks) => thunks.reduce(async (accP, thunk) => [...(await accP), ...(await thunk())], Promise.resolve([]));

// Owner-approved opening copy: verify the actual home hero, not a dormant template.
const checkHomePromise = (browser, origin, width) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: "dark", viewport: { width, height: 844 } }, async (page) => {
    await page.goto(pageUrl(origin, ""), { waitUntil: "load" });
    const s = await page.evaluate(() => {
      const hero = document.querySelector('section[aria-labelledby="hero-title"]');
      const title = hero?.querySelector("h1");
      const lead = hero?.querySelector(".forma-lead");
      const action = hero?.querySelector(".forma-actions a");
      const rect = title?.getBoundingClientRect();
      return { title: title?.textContent.trim(), lead: lead?.textContent.trim(),
        copy: hero?.textContent, action: !!action && action.getBoundingClientRect().width > 0,
        fits: !!rect && rect.left >= -1 && rect.right <= innerWidth + 1 && title.scrollWidth <= title.clientWidth + 1 };
    });
    return [result("home-approved-promise", "", `${width}px / no script`,
      s.title === "The world is older, stranger and greater than you know." && s.lead === "Humanity is not alone in reality, nor is it the first to explore its secrets." &&
      s.copy.includes("Discover forgotten knowledge, encounter ancient intelligences and venture beyond the boundaries of human understanding. What you discover may change what you believe is possible.") && s.fits && s.action, JSON.stringify(s))];
  });

// Combat and magical examples are actual readable static pages. Check both
// new destinations and their source-linked examples without requiring script.
const checkNewExamples = (browser, origin, route, width) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: "dark", viewport: { width, height: 844 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const check = await page.evaluate(() => {
      const text = document.querySelector("main").innerText;
      const hasLink = suffix => [...document.querySelectorAll("main a[href]")].some(a => a.getAttribute("href").endsWith(suffix));
      return { text, overflow: document.documentElement.scrollWidth - innerWidth,
        combat: hasLink("play/combat/"), story: hasLink("stories/the-door-to-villefranche/"),
        procedures: hasLink("world/hidden-knowledge/#procedures"),
        cards: [...document.querySelectorAll(".aevor-combat .aevor-card__title")].map(e => e.textContent.trim()),
        rolls: [...document.querySelectorAll("[data-combat-example]")].map(e => e.textContent.trim()),
        exchanges: ["exchange-one","exchange-two","exchange-three"].every(id => !!document.getElementById(id)),
        magic: ["silent-flame","thermal-displacement","material-recollection","echo-of-passage","adjacent-door"].every(id => !!document.getElementById(id)) };
    });
    let ok = check.overflow <= 0;
    if (route === "play/") ok &&= check.combat && check.story && check.procedures && check.text.includes("A fight is more than a contest of damage.");
    if (route === "play/combat/") ok &&= check.exchanges && check.cards.join("|") === "Fortune Smiles|Against the Odds" &&
      check.rolls.join("|") === "16 + 5 + 9 = 30.|13 + 2 + 3 = 18.|6 + 2 + 10 = 18.|11 + 2 + 5 = 18.|7 + 5 = 12.|15 + 5 + 3 = 23.|14 + 5 = 19.|11 + 5 + 3 + 3 = 22." &&
      check.text.includes("from 3 to 2") && check.text.includes("Playtest Edition 1");
    if (route === "world/hidden-knowledge/") ok &&= check.magic && check.story;
    if (route === "characters/isaiah-brooks/") ok &&= check.story;
    if (route === "stories/the-door-to-villefranche/") ok &&= check.text.includes("Impossible geometry.") && check.text.includes("Francs.") &&
      check.text.includes("Villefranche") && check.text.includes("not a rules example") && check.procedures;
    return [result("combat-magic-fiction-examples", route, `${width}px / no script`, ok, JSON.stringify({...check,text:check.text.slice(0,250)}))];
  });

const checksFor = (browser, origin, routes) => (route) => [
  ...themes.map((theme) => () => checkTheme(browser, origin, route)(theme)),
  ...(route === "" ? [320, 390, 1440].map(width => () => checkHomePromise(browser, origin, width)) : []),
  ...widths.map((width) => () => checkWidth(browser, origin, route)(width)),
  () => checkKeyboard(browser, origin, route),
  () => checkNoScript(browser, origin, route),
  ...(["play/","play/combat/","world/hidden-knowledge/","characters/isaiah-brooks/","stories/the-door-to-villefranche/"].includes(route) ? [320,390,1440].map(width => () => checkNewExamples(browser, origin, route, width)) : []),
  ...(route === "play/" ? [320, 390, 1440].flatMap((width) => themes.map((theme) => () => checkOverviewCards(browser, origin, width, theme))) : []),
  () => checkReducedMotion(browser, origin, route),
  () => checkMastheadDensity(browser, origin, route),
  ...((route.startsWith("world/") || route === "play/") ? [320, 1440].flatMap((width) => themes.map((theme) => () => checkEditorial(browser, origin, route, width, theme))) : []),
  ...[320, 1440].flatMap((width) => themes.map((theme) => () => checkNavigation(browser, origin, routes, route, width, theme))),
  ...[320, 1440].flatMap((width) => themes.map((theme) => () => checkFooter(browser, origin, route, width, theme))),
  ...layoutChecks(browser, origin, route),
  ...typographyChecks(browser, origin, route),
];

const main = async () => {
  const server = await startServer();
  const browser = await playwright[browserName].launch();
  const allRoutes = await discoverRoutes();
  // ROUTES=play/,world/ limits a local run to some routes ("home" is the root). CI runs them all.
  const only = process.env.ROUTES?.split(",").map((r) => (r === "home" ? "" : r));
  const routes = only ? allRoutes.filter((r) => only.includes(r)) : allRoutes;
  // The nested preview has no 404 of its own: the host serves the deployed
  // site's branded 404 for every missing path, and that page is checked in
  // the editorial run.
  const hasOwnNotFound = composition !== "preview";
  const notFoundChecks = hasOwnNotFound
    ? [() => checkNotFound(browser, server.origin), ...themes.map((theme) => () => checkFooter(browser, server.origin, "no-such-page/", 320, theme))]
    : [];
  const results = await sequence([...routes.flatMap(checksFor(browser, server.origin, allRoutes)), ...notFoundChecks, ...themeChoiceChecks(browser, server.origin, routes), ...characterChecks(browser, server.origin, allRoutes), ...(only ? [] : visitorToPlayChecks(browser, server.origin))]);
  await browser.close();
  await server.close();
  const failures = results.filter((r) => !r.ok);
  await mkdir(resultsDir, { recursive: true });
  await writeFile(`${resultsDir}acceptance-${browserName}${process.env.AEVOR_DIST ? `-${process.env.AEVOR_DIST.replaceAll("/", "-")}` : ""}.json`, JSON.stringify({ browser: browserName, version: browser.version(), routes, results }, null, 2));
  failures.forEach((f) => console.log(`FAIL ${f.check} [${f.route || "home"} | ${f.context}] ${f.detail}`));
  console.log(`${browserName}: ${results.length - failures.length}/${results.length} checks passed across ${routes.length} routes.`);
  process.exitCode = failures.length === 0 ? 0 : 1;
};

await main();

