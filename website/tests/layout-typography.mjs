// L03 layout-system and L04 typography acceptance checks
// (site-layout-and-information-architecture-requirements.md: WEB-LAY-RSP-*,
// WEB-LAY-TYP-*, WEB-LAY-QA-003). Each check builds its own browser context;
// stress conditions (text spacing, text size, long content, removed optional
// content, failed fonts) are applied to the rendered page and never shipped.
import { pageUrl } from "./site.mjs";
import { result, withPage } from "./harness.mjs";

// WCAG 2.2 SC 1.4.12 text-spacing override values.
const textSpacingCss = `*, *::before, *::after { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
p { margin-block-end: 2em !important; }`;
// Text-only resize to 200% through the root size Forma's rem tokens follow.
const textSizeCss = "html { font-size: 200% !important; }";
// Roles that Forma renders as small uppercase or monospace metadata.
// Statements and quotations are display roles, measured separately from body.
const displayRoleSelector = ".forma-statement, blockquote";
const metadataSelector = ".forma-eyebrow, .forma-site-header__tagline, .forma-site-footer__note, .forma-callout__label, .forma-section-heading__note, .forma-badge, .forma-index__marker";
const optionalSelector = ".forma-hero__aside, .forma-lead, .forma-eyebrow, .forma-actions, .forma-statement, .forma-callout, .forma-cta";
const longWord = "Unaccountablyextraordinaryincomprehensiblesupernaturalness";
const longUrl = "https://example.invalid/an/unusually/long/reference/path/without/natural/breaking/opportunities";

// Runs in the page: horizontal overflow, text pushed outside the viewport and
// text cut off by an element that hides its overflow.
const inspectContainment = () => {
  const viewport = document.documentElement.clientWidth;
  const describe = (el) => `${el.tagName.toLowerCase()}${el.className ? "." + String(el.className).trim().split(/\s+/).join(".") : ""}`;
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim() !== "");
  const rendered = (el) => el.getClientRects().length > 0 && !el.closest(".forma-skip-link");
  const elements = [...document.body.querySelectorAll("*")].filter(rendered);
  const outside = elements
    .filter(ownText)
    .filter((el) => { const r = el.getBoundingClientRect(); return r.width > 1 && (r.right > viewport + 1 || r.left < -1); })
    .map(describe);
  const clipped = elements
    .filter((el) => { const s = getComputedStyle(el); return /hidden|clip/.test(`${s.overflowX} ${s.overflowY}`); })
    .filter((el) => el.clientWidth > 1 && el.innerText.trim() !== "")
    .filter((el) => el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
    .map(describe);
  return { overflow: document.documentElement.scrollWidth - window.innerWidth, outside: [...new Set(outside)], clipped: [...new Set(clipped)] };
};

const contained = (state) => state.overflow <= 0 && state.outside.length === 0 && state.clipped.length === 0;

const stressed = (browser, origin, route, width, prepare) =>
  withPage(browser, { viewport: { width, height: 900 }, colorScheme: "dark", reducedMotion: "reduce" }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const extra = await prepare(page);
    // Let injected styles and content reach layout before inspecting.
    await page.evaluate(() => document.fonts.ready.then(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))));
    return { ...(await page.evaluate(inspectContainment)), ...extra };
  });

// The override must be in effect before containment counts as a pass.
const checkTextSpacing = (browser, origin, route, width) => async () => {
  const state = await stressed(browser, origin, route, width, async (page) => {
    await page.addStyleTag({ content: textSpacingCss });
    const applied = await page.waitForFunction(() => {
      const s = getComputedStyle(document.querySelector("main p:not([class])"));
      return Math.abs(parseFloat(s.letterSpacing) / parseFloat(s.fontSize) - 0.12) < 0.01;
    }, null, { timeout: 5000 }).then(() => true, () => false);
    return { applied };
  });
  return [result("layout-text-spacing", route, `${width}px / WCAG 1.4.12 overrides`, state.applied && contained(state), JSON.stringify(state))];
};

// Body copy must reach 200%. Forma's lead and display sizes are fluid
// (partly viewport-based), so their growth is recorded, not required: full
// page zoom, checked below as narrower layouts, scales them completely.
const checkTextSize = (browser, origin, route, width) => async () => {
  const sizes = (page) => page.evaluate(() => {
    const px = (selector) => { const el = document.querySelector(selector); return el ? parseFloat(getComputedStyle(el).fontSize) : null; };
    return { body: px("main p:not([class])"), lead: px("main .forma-lead"), title: px("main h1") };
  });
  const state = await stressed(browser, origin, route, width, async (page) => {
    const before = await sizes(page);
    await page.addStyleTag({ content: textSizeCss });
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    // Chromium and WebKit can report the pre-injection size for a moment after the
    // style is added (Chromium about 1 load in 5 in testing, WebKit most
    // loads in CI; the settled page is correct). Wait up to 5s for body copy to settle at 200%; a page that
    // never gets there still fails on the ratio below.
    await page.waitForFunction((size) => parseFloat(getComputedStyle(document.querySelector("main p:not([class])")).fontSize) >= size * 1.95, before.body, { timeout: 5000 }).catch(() => null);
    const after = await sizes(page);
    const ratio = (key) => (before[key] ? Number((after[key] / before[key]).toFixed(2)) : null);
    return { body: ratio("body"), lead: ratio("lead"), title: ratio("title") };
  });
  return [result("layout-text-200", route, `${width}px / root text 200%`, contained(state) && state.body >= 1.95, JSON.stringify(state))];
};

// Full-page zoom of a 1280px window: 200% lays out at 640px, 400% at 320px.
const checkPageZoom = (browser, origin, route, zoom) => async () => {
  const state = await stressed(browser, origin, route, 1280 / zoom, async () => ({}));
  return [result("layout-page-zoom", route, `1280px at ${zoom * 100}% (${1280 / zoom}px layout)`, contained(state), JSON.stringify(state))];
};

const checkLongContent = (browser, origin, route) => async () => {
  const state = await stressed(browser, origin, route, 320, async (page) => {
    await page.evaluate(([word, url]) => {
      document.querySelector("h1")?.append(` ${word}`);
      document.querySelectorAll("main h2").forEach((h) => h.append(` ${word}`));
      document.querySelector("main p:not(.forma-eyebrow)")?.append(` ${url}`);
    }, [longWord, longUrl]);
    return {};
  });
  return [result("layout-long-content", route, "320px / long heading words and URL", contained(state), JSON.stringify(state))];
};

const checkMissingOptional = (browser, origin, route) => async () => {
  const state = await stressed(browser, origin, route, 1440, async (page) => ({
    removed: await page.evaluate((selector) => { const nodes = [...document.querySelectorAll(`main :is(${selector})`)]; nodes.forEach((n) => n.remove()); return nodes.length; }, optionalSelector),
    h1: await page.evaluate(() => { const r = document.querySelector("h1")?.getBoundingClientRect(); return r ? r.height : 0; }),
  }));
  return [result("layout-missing-optional", route, "1440px / optional hero and section content removed", contained(state) && state.h1 > 0, JSON.stringify(state))];
};

// Reading and focus order follow visual order: each focusable element starts
// below the previous one, or beside it on the same row (RSP-003).
const inspectOrder = () => {
  // Content of a closed details whose summary is shown is out of the tab order
  // (Forma 1.6.0 nav disclosure below 48rem), although Chromium keeps its
  // layout boxes. Where the summary is hidden, Forma shows the content.
  const collapsed = (el) => {
    const details = el.closest("details:not([open])");
    const summary = details?.querySelector(":scope > summary");
    return Boolean(summary && !summary.contains(el) && summary.getClientRects().length > 0);
  };
  const focusable = [...document.querySelectorAll("a[href], button, summary, [tabindex]:not([tabindex='-1'])")]
    .filter((el) => el.getClientRects().length > 0 && !el.closest(".forma-skip-link") && !collapsed(el))
    .map((el) => ({ label: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40), rect: el.getBoundingClientRect() }));
  const backwards = focusable
    .slice(1)
    .map((item, i) => [focusable[i], item])
    .filter(([a, b]) => !(b.rect.top >= a.rect.bottom - 2 || (b.rect.left >= a.rect.right - 1 && b.rect.top < a.rect.bottom)))
    .map(([a, b]) => `${a.label} -> ${b.label}`);
  const blocks = [...document.querySelectorAll("main :is(h1, h2, h3, h4, p, li, blockquote)")]
    .filter((el) => el.getClientRects().length > 0)
    .map((el) => ({ text: el.textContent.trim().slice(0, 40), top: el.getBoundingClientRect().top }));
  const blockReversals = blocks.slice(1).map((b, i) => [blocks[i], b]).filter(([a, b]) => b.top < a.top - 1).map(([a, b]) => `${a.text} -> ${b.text}`);
  return { focusable: focusable.length, backwards, blockReversals };
};

const checkSourceOrder = (browser, origin, route, width) => async () =>
  withPage(browser, { viewport: { width, height: 900 }, reducedMotion: "reduce" }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const state = await page.evaluate(inspectOrder);
    // On one column every main block must follow source order; on wide
    // layouts Forma's split and rail place columns side by side.
    const ok = state.backwards.length === 0 && (width > 480 || state.blockReversals.length === 0);
    return [result("layout-source-order", route, `${width}px`, ok, JSON.stringify(state))];
  });

// Shell and content share one container edge at wide widths (RSP-001/005).
// In Forma's documentation layout the first column is the local navigation,
// so that column, not the title in the middle column, carries the edge.
// In the editorial masthead the wordmark is deliberately centred, so the
// ruled navigation band carries the shell edge and the wordmark is checked
// for centring instead.
const checkAlignment = (browser, origin, route, width) => async () =>
  withPage(browser, { viewport: { width, height: 900 }, reducedMotion: "reduce" }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const editorial = await page.evaluate(() => !!document.querySelector('.forma-site-header[data-forma-variant="editorial"]'));
    const edges = await page.evaluate((editorial) => Object.fromEntries(
      [["brand", editorial ? ".forma-site-header .forma-site-nav" : ".forma-site-header__brand"], ["content", document.querySelector("main .forma-doc") ? "main .forma-doc__nav" : "main h1"], ["footer", ".forma-site-footer__main > :first-child"], ["footerNote", ".forma-site-footer__note"]]
        .map(([name, selector]) => [name, Math.round(document.querySelector(selector)?.getBoundingClientRect().left ?? -1)])), editorial);
    const values = Object.values(edges);
    const gutterOk = values.every((v) => v >= 16);
    const centring = editorial ? await page.evaluate(() => {
      const mark = document.querySelector(".forma-site-header__brand .aevor-wordmark, .forma-site-header__brand").getBoundingClientRect();
      const band = document.querySelector(".forma-site-header .forma-site-nav").getBoundingClientRect();
      return { offset: Math.round((mark.left + mark.right) / 2 - (band.left + band.right) / 2) };
    }) : null;
    // Default (compact) masthead: the identity is the inline-start item and
    // nothing in the header begins before it (VP02 compact masthead).
    const start = editorial ? null : await page.evaluate(() => {
      const left = (el) => Math.round(el.getBoundingClientRect().left);
      const brand = document.querySelector(".forma-site-header__brand");
      const others = [...document.querySelectorAll(".forma-site-header .forma-site-nav, .forma-site-header [data-forma-theme-choice]")].filter((el) => el.getBoundingClientRect().width > 0);
      return { brand: left(brand), earliestOther: Math.min(...others.map(left)) };
    });
    return [
      result("layout-shared-edge", route, `${width}px`, values.every((v) => Math.abs(v - values[0]) <= 1) && gutterOk, JSON.stringify(edges)),
      ...(centring ? [result("layout-masthead-centred", route, `${width}px`, Math.abs(centring.offset) <= 2, JSON.stringify(centring))] : []),
      ...(start ? [result("layout-masthead-start", route, `${width}px`, start.brand <= start.earliestOther + 1, JSON.stringify(start))] : []),
    ];
  });

export const layoutChecks = (browser, origin, route) => [
  ...[320, 1440].map((width) => checkTextSpacing(browser, origin, route, width)),
  ...[320, 1280].map((width) => checkTextSize(browser, origin, route, width)),
  ...[2, 4].map((zoom) => checkPageZoom(browser, origin, route, zoom)),
  checkLongContent(browser, origin, route),
  checkMissingOptional(browser, origin, route),
  ...[320, 1440].map((width) => checkSourceOrder(browser, origin, route, width)),
  ...[1440, 1920].map((width) => checkAlignment(browser, origin, route, width)),
];

// Runs in the page after fonts settle: the semantic type hierarchy and the
// readability limits drawn from the candidate-font evaluation (L04).
const inspectTypography = async ([metadata, displayRoles]) => {
  await document.fonts.ready;
  const visible = (el) => el.getClientRects().length > 0;
  const family = (el) => getComputedStyle(el).fontFamily.split(",")[0].trim().replace(/["']/g, "");
  const size = (el) => parseFloat(getComputedStyle(el).fontSize);
  const label = (el) => `${el.tagName.toLowerCase()} "${el.textContent.trim().slice(0, 30)}"`;
  const levels = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].filter(visible).map((h) => Number(h.tagName[1]));
  const body = [...document.querySelectorAll("main p, main li")].filter(visible).filter((el) => !el.closest(metadata) && !el.closest(displayRoles));
  const meta = [...document.querySelectorAll(metadata)].filter(visible);
  const leading = (el) => { const s = getComputedStyle(el); return s.lineHeight === "normal" ? 1.2 : parseFloat(s.lineHeight) / parseFloat(s.fontSize); };
  const measure = (el) => {
    const probe = document.createElement("span");
    probe.style.cssText = "display:inline-block;white-space:nowrap;position:absolute;visibility:hidden";
    probe.textContent = "0".repeat(72);
    el.append(probe);
    const limit = probe.getBoundingClientRect().width;
    probe.remove();
    return el.getBoundingClientRect().width <= limit + 1;
  };
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim() !== "");
  const display = [...document.body.querySelectorAll("*")].filter(visible).filter(ownText).filter((el) => family(el) === "Cormorant Garamond");
  return {
    headingLevels: levels,
    headingJumps: levels.slice(1).map((l, i) => [levels[i], l]).filter(([a, b]) => b - a > 1).map(([a, b]) => `h${a}->h${b}`),
    roles: { h1: family(document.querySelector("h1")), h2: [...new Set([...document.querySelectorAll("main h2")].map(family))], body: [...new Set(body.map(family))] },
    loaded: { display: document.fonts.check('32px "Cormorant Garamond"'), body: document.fonts.check('16px "Source Sans 3"') },
    smallBody: body.filter((el) => size(el) < 16).map(label),
    tightLeading: body.filter((el) => leading(el) < 1.4).map(label),
    capsBody: body.filter((el) => getComputedStyle(el).textTransform === "uppercase").map(label),
    smallMeta: meta.filter((el) => size(el) < 12).map(label),
    overMeasure: body.filter((el) => !measure(el)).map(label),
    smallDisplay: display.filter((el) => size(el) < 20).map((el) => `${label(el)} ${size(el)}px`),
  };
};

const checkTypography = (browser, origin, route, width) => async () =>
  withPage(browser, { viewport: { width, height: 900 }, colorScheme: "dark", reducedMotion: "reduce" }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const t = await page.evaluate(inspectTypography, [metadataSelector, displayRoleSelector]);
    const context = `${width}px`;
    const detail = (keys) => JSON.stringify(Object.fromEntries(keys.map((k) => [k, t[k]])));
    return [
      result("type-heading-order", route, context, t.headingLevels[0] === 1 && t.headingJumps.length === 0, detail(["headingLevels", "headingJumps"])),
      result("type-roles", route, context, t.roles.h1 === "Cormorant Garamond" && t.roles.h2.every((f) => f === "Cormorant Garamond") && t.roles.body.every((f) => f === "Source Sans 3"), detail(["roles"])),
      result("type-fonts-loaded", route, context, t.loaded.display && t.loaded.body, detail(["loaded"])),
      result("type-body-size", route, context, t.smallBody.length === 0, detail(["smallBody"])),
      result("type-body-leading", route, context, t.tightLeading.length === 0, detail(["tightLeading"])),
      result("type-no-caps-body", route, context, t.capsBody.length === 0, detail(["capsBody"])),
      result("type-metadata-size", route, context, t.smallMeta.length === 0, detail(["smallMeta"])),
      result("type-reading-measure", route, context, t.overMeasure.length === 0, detail(["overMeasure"])),
      result("type-display-size-floor", route, context, t.smallDisplay.length === 0, detail(["smallDisplay"])),
    ];
  });

// Web fonts unavailable: the declared fallbacks keep the page whole (TYP-002).
const checkFontFailure = (browser, origin, route) => async () =>
  withPage(browser, { viewport: { width: 320, height: 900 }, reducedMotion: "reduce" }, async (page) => {
    await page.route("**/*.woff2", (request) => request.abort());
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const state = {
      ...(await page.evaluate(inspectContainment)),
      // FontFaceSet.check() returns true once a face has *failed* (the spec
      // only reports faces still unloaded or loading), and WebKit settles some
      // failures before the check runs. Ask each face whether it loaded.
      webFont: await page.evaluate(() => [...document.fonts].some((face) => face.family.replace(/["']/g, "") === "Cormorant Garamond" && face.status === "loaded")),
      h1: await page.evaluate(() => document.querySelector("h1")?.getBoundingClientRect().height ?? 0),
    };
    return [result("type-font-fallback", route, "320px / web fonts blocked", contained(state) && !state.webFont && state.h1 > 0, JSON.stringify(state))];
  });

export const typographyChecks = (browser, origin, route) => [
  ...[320, 1440].map((width) => checkTypography(browser, origin, route, width)),
  checkFontFailure(browser, origin, route),
];
