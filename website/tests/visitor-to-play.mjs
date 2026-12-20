// Visitor to play (WEB-ENG-01..04, 09, 10, 15..18): the narrated sample
// scene, the Play Aevor paths and the invitation. Everything runs without
// script. Expectations come from visitor-to-play.matrix.json, which is
// written apart from the generator, so a path that stops leading somewhere
// different, a leaked outcome or a missing way back fails here.
//
// Part of browser-acceptance.mjs; also runs alone: node visitor-to-play.mjs
// (writes results/visitor-to-play-<browser>.json with the observed matrix).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { buildInfo, distRoot, isCinematicComposition, pageUrl } from "./site.mjs";
import { clickAndArrive, result, withPage } from "./harness.mjs";

export const matrix = JSON.parse(await readFile(new URL("./visitor-to-play.matrix.json", import.meta.url), "utf8"));

const noScript = (width, height = 844) => ({ javaScriptEnabled: false, colorScheme: "dark", viewport: { width, height } });
const isNew = (route) => route.startsWith("start/");
const newRoutes = () => buildInfo.routes.map((r) => r.path).filter(isNew);
const html = (route) => readFile(`${distRoot}${route}index.html`, "utf8");
const mainText = (page) => page.evaluate(() => document.querySelector("main").innerText.replace(/\s+/g, " ").trim());
const words = (text) => new Set(text.toLowerCase().match(/[a-z’']+/g) ?? []);
const overlap = (a, b) => { const [x, y] = [words(a), words(b)]; return [...x].filter((w) => y.has(w)).length / Math.min(x.size, y.size); };
const sceneLink = (page, text) => page.locator("main .aevor-choices a").filter({ hasText: new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`) });

// One visitor, one path: home, one activation to the first decision, two
// decisions, an ending. Then every way out of the ending.
const walkPath = (browser, origin) => (path) => () =>
  walk(browser, origin, path).catch((error) => ({
    // A path that cannot be walked at all (a choice that leads nowhere) is a
    // failure of that path, reported like any other.
    observed: { ...path, h1: "", story: "", outcome: [], opening: "" },
    checks: [result("v2p-path-reaches-ending", path.route, `${path.id} ${path.first} > ${path.second} / no script`, false, String(error).split("\n")[0])],
  }));

const walk = (browser, origin, path) =>
  withPage(browser, noScript(390), async (page) => {
    const url = (route) => pageUrl(origin, route);
    const stepRoute = path.route.split("/").slice(0, 3).join("/") + "/";
    await page.goto(url(matrix.entry.from), { waitUntil: "load" });
    const entered = await clickAndArrive(page, page.locator("main .aevor-scene-hero .forma-actions a").filter({ hasText: matrix.entry.linkText }), url(matrix.entry.route));
    const opening = await mainText(page);
    const first = await clickAndArrive(page, sceneLink(page, path.first), url(stepRoute));
    const step = await page.evaluate(() => ({ choices: [...document.querySelectorAll("main .aevor-choices a")].map((a) => a.textContent.trim()), back: [...document.querySelectorAll("main a")].some((a) => a.getAttribute("href").endsWith("start/scene/#decide")) }));
    const second = await clickAndArrive(page, sceneLink(page, path.second), url(path.route));
    const ending = await page.evaluate(() => ({
      h1: document.querySelector("h1").textContent.trim(),
      story: [...document.querySelectorAll("main .aevor-encounter > .forma-prose:first-child p")].map((p) => p.textContent.trim()).join(" "),
      terms: [...document.querySelectorAll("main .aevor-outcome dt")].map((d) => d.textContent.trim()),
      outcome: [...document.querySelectorAll("main .aevor-outcome dd")].map((d) => d.textContent.trim()),
      label: document.querySelector("main .aevor-encounter__label")?.textContent ?? "",
      text: document.querySelector("main").innerText,
    }));
    const follow = async (text, expected) => {
      await page.goto(url(path.route), { waitUntil: "load" });
      return clickAndArrive(page, page.locator("main a").filter({ hasText: text }).first(), expected);
    };
    const back = await follow("Back to your second decision", url(stepRoute) + "#decide");
    const retry = await follow("Start the scene again", url(matrix.entry.route));
    const share = await follow("from the start", url(matrix.entry.route));
    const character = await follow("Who would you bring?", url("characters/") + "#others-could-title");
    const session = await follow("Bring it to a table", url("start/"));
    await page.goto(url(stepRoute), { waitUntil: "load" });
    await page.goto(url(path.route), { waitUntil: "load" });
    await page.goBack({ waitUntil: "load" });
    const history = page.url() === url(stepRoute);
    const context = `${path.id} ${path.first} > ${path.second} / no script`;
    return {
      observed: { ...path, h1: ending.h1, story: ending.story, outcome: ending.outcome, opening },
      checks: [
        result("v2p-one-activation-to-first-decision", "", context, entered && opening.includes("What do you do?") && opening.includes("The little brass knob turns.")),
        result("v2p-path-reaches-ending", path.route, context, first && second && step.choices.length === 2 && step.back, JSON.stringify({ first, second, step })),
        result("v2p-ending-states-three-things", path.route, context, JSON.stringify(ending.terms) === JSON.stringify(["What changed", "What stays unknown", "What another person might do"]) && ending.outcome.every((d) => d.length > 40) && ending.story.length > 300, JSON.stringify(ending.terms)),
        result("v2p-ending-unique-consequence", path.route, context, ending.outcome[0].includes(path.unique), ending.outcome[0]),
        result("v2p-labelled-narrated-sample", path.route, context, ending.label.includes("narrated sample with scripted branches") && ending.label.includes("No dice are rolled") && !/\b(d20|rolled an?|you roll|result of \d+)\b/i.test(ending.text)),
        result("v2p-back-to-previous-choice", path.route, context, back && history, JSON.stringify({ back, history })),
        result("v2p-retry", path.route, context, retry),
        result("v2p-share-the-start", path.route, context, share),
        result("v2p-continue-to-character-or-session", path.route, context, character && session, JSON.stringify({ character, session })),
      ],
    };
  });

// A link check cannot show that choices matter: compare what the endings say.
const distinctChecks = (observed) => {
  const pairs = observed.flatMap((a, i) => observed.slice(i + 1).map((b) => [a, b]));
  const close = pairs.map(([a, b]) => ({ pair: `${a.id}/${b.id}`, story: overlap(a.story, b.story), outcome: overlap(a.outcome.join(" "), b.outcome.join(" ")) })).filter((p) => p.story > 0.6 || p.outcome > 0.6);
  const kinds = new Set(observed.map((o) => o.kind));
  const shared = observed.filter((o) => observed.some((other) => other.id !== o.id && (other.story + other.outcome.join(" ")).includes(o.unique)));
  return [
    result("v2p-ten-paths", "start/scene/", "matrix", observed.length === 10 && new Set(observed.map((o) => o.route)).size === 10 && new Set(observed.map((o) => o.first)).size === 5, String(observed.length)),
    result("v2p-endings-distinct-text", "start/scene/", "pairwise word overlap", close.length === 0 && new Set(observed.map((o) => o.story)).size === 10 && new Set(observed.flatMap((o) => o.outcome)).size === 30, JSON.stringify(close)),
    result("v2p-three-or-more-kinds-of-ending", "start/scene/", "matrix", kinds.size >= 3, [...kinds].join("; ")),
    result("v2p-consequence-unique-to-its-path", "start/scene/", "matrix", shared.length === 0, shared.map((o) => o.id).join(", ")),
  ];
};

// Titles, descriptions, paths and link text across the whole site: nothing
// may say what came of a choice. Built files, so navigation is included.
const staticChecks = async () => {
  const routes = buildInfo.routes.map((r) => r.path).filter((p) => p !== "404/");
  const pages = await Promise.all(routes.map(async (route) => ({ route, html: await html(route) })));
  const surface = (page) => [
    page.html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "",
    page.html.match(/name="description" content="([^"]*)"/)?.[1] ?? "",
    ...[...page.html.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].flatMap((m) => [m[1], m[2].replace(/<[^>]+>/g, " ")]),
    page.route,
  ].join("\n").toLowerCase();
  const terms = [...matrix.outcomeTerms, ...matrix.paths.map((p) => p.unique)].map((t) => t.toLowerCase());
  const leaks = pages.flatMap((page) => terms.filter((t) => surface(page).includes(t)).map((t) => `${page.route || "home"}: "${t}"`));
  const elsewhere = matrix.paths.flatMap((p) => pages.filter((page) => page.route !== p.route && page.html.includes(p.unique)).map((page) => `${p.id} outcome on ${page.route}`));
  const fresh = pages.filter((page) => isNew(page.route));
  const info = Object.fromEntries(buildInfo.routes.map((r) => [r.path, r]));
  const noindex = fresh.filter((page) => !page.html.includes('<meta name="robots" content="noindex">') || info[page.route].indexable).map((page) => page.route);
  const scripts = fresh.filter((page) => (page.html.match(/<script\b/g) ?? []).length !== 0 || /\son[a-z]+="/.test(page.html)).map((page) => page.route);
  const internal = pages.flatMap((page) => matrix.internalTerms.filter((t) => page.html.includes(t)).map((t) => `${page.route}: ${t}`));
  const downloads = pages.flatMap((page) => [...page.html.matchAll(/href="([^"]*\.(?:pdf|zip|docx?|epub)(?:#[^"]*)?)"|<a\b[^>]*\sdownload\b/gi)].map((m) => `${page.route}: ${m[0]}`));
  const external = fresh.flatMap((page) => [...page.html.matchAll(/(?:href|src)="((?:https?:)?\/\/[^"]*)"/g)].map((m) => `${page.route}: ${m[1]}`));
  const promises = fresh.filter((page) => /\b(20\d\d|coming soon|available (?:in|on|by|from)|launch(?:es|ing)?|pre-?order|sign up|subscribe|newsletter)\b/i.test(page.html.replace(/<head>[\s\S]*<\/head>/, ""))).map((page) => page.route);
  const dead = pages.flatMap((page) => [...page.html.matchAll(/href="([^"#]*start\/[^"#]*)(?:#[^"]*)?"/g)].map((m) => m[1]).filter((href) => !routes.some((r) => r !== "" && href.endsWith(r))).map((href) => `${page.route}: ${href}`));
  return [
    result("v2p-new-routes-generated", "start/", "build-info", fresh.length === 19, String(fresh.length)),
    result("v2p-no-leaked-outcome", "", "titles, descriptions, paths and link text of every page", leaks.length === 0, leaks.join("; ")),
    result("v2p-outcome-only-on-its-own-page", "", "every page", elsewhere.length === 0, elsewhere.join("; ")),
    result("v2p-noindex", "start/", "every new route", noindex.length === 0, noindex.join(", ")),
    result("v2p-no-added-script", "start/", "every new route", scripts.length === 0, scripts.join(", ")),
    result("v2p-no-internal-material", "", "every page", internal.length === 0, internal.join("; ")),
    result("v2p-no-download", "", "every page", downloads.length === 0, downloads.join("; ")),
    result("v2p-no-external-dependency", "start/", "every new route", external.length === 0, external.join("; ")),
    result("v2p-no-date-or-signup-promise", "start/", "every new route", promises.length === 0, promises.join(", ")),
    result("v2p-no-broken-route", "", "links into the new routes", dead.length === 0, dead.join("; ")),
  ];
};

// WEB-ENG-16: every new page offers a way on and a way back, in its content.
const checkReturn = (browser, origin) => () =>
  withPage(browser, noScript(390), async (page) => {
    const checks = [];
    for (const route of newRoutes()) {
      await page.goto(pageUrl(origin, route), { waitUntil: "load" });
      const links = await page.evaluate(() => [...document.querySelectorAll("main a[href]")].map((a) => a.href));
      const parts = route.split("/").filter(Boolean);
      const parent = matrix.returnTo[route] ?? (parts.length === 3 ? "start/scene/" : parts.slice(0, -1).join("/") + "/");
      const target = pageUrl(origin, parent);
      const back = links.some((href) => href === target || href.startsWith(`${target}#`));
      const onward = links.some((href) => href !== target && !href.startsWith(`${target}#`) && href.split("#")[0] !== pageUrl(origin, route));
      checks.push(result("v2p-return-route", route, "main content / no script", back, parent || "home"));
      checks.push(result("v2p-onward-choice", route, "main content / no script", onward, String(links.length)));
    }
    return checks;
  });

// WEB-ENG-01: the first screen. One prominent action, a quieter one, the
// promise of what the preview needs, and World still reachable.
const checkHero = (browser, origin, width) => () =>
  withPage(browser, noScript(width), async (page) => {
    await page.goto(pageUrl(origin, ""), { waitUntil: "load" });
    const s = await page.evaluate(() => {
      const hero = document.querySelector(".aevor-scene-hero");
      const box = (a) => { const r = a.getBoundingClientRect(); return { text: a.textContent.trim(), href: a.getAttribute("href"), primary: a.dataset.formaVariant === "primary", w: r.width, h: r.height, left: r.left, right: r.right, top: r.top + scrollY }; };
      return { actions: [...hero.querySelectorAll(".forma-actions a")].map(box), note: hero.querySelector(".aevor-scene-hero__note")?.textContent ?? "", world: [...hero.querySelectorAll("a")].some((a) => a.getAttribute("href").endsWith("world/")),
        play: [...document.querySelectorAll(".forma-site-nav a")].some((a) => a.textContent.trim() === "Play Aevor"), overflow: document.documentElement.scrollWidth - innerWidth, inner: innerWidth };
    });
    const [first, second] = s.actions;
    return [result("v2p-hero-try-a-scene", "", `${width}px / no script`,
      s.actions.length === 2 && first.text === "Try a scene" && first.primary && first.href.endsWith("start/scene/") && second.text === "How to play" && !second.primary && second.href.endsWith("play/") &&
      /No signup, dice or rules/.test(s.note) && s.world && s.play && s.actions.every((a) => a.h >= 44 && a.w >= 44 && a.left >= 0 && a.right <= s.inner) && s.overflow <= 0 && (width > 480 || first.top < 844), JSON.stringify(s))];
  });

// WEB-ENG-16: keyboard order follows the choices as written, focus is
// visible on each, Enter makes the decision; targets are 44 CSS px.
const checkChoices = (browser, origin, route, width) => () =>
  withPage(browser, noScript(width), async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const expected = await page.evaluate(() => [...document.querySelectorAll("main a[href], main details > summary")].map(el => el.href ?? "summary:" + el.parentElement.id));
    await page.locator("#main-content").focus();
    const seen = [];
    for (let i = 0; i < expected.length; i++) {
      await page.keyboard.press("Tab");
      seen.push(await page.evaluate(() => { const el = document.activeElement; const s = getComputedStyle(el); const r = el.getBoundingClientRect();
        return { href: el.href ?? (el.matches("details > summary") ? "summary:" + el.parentElement.id : null), choice: !!el.closest(".aevor-choices, .aevor-paths, .forma-actions"), ring: (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) >= 2) || s.boxShadow !== "none", w: r.width, h: r.height, left: r.left, right: r.right }; }));
    }
    const primary = seen.filter((s) => s.choice);
    const firstChoice = seen.findIndex((s) => s.choice);
    await page.locator("#main-content").focus();
    for (let i = 0; i <= firstChoice; i++) await page.keyboard.press("Tab");
    const [arrived] = await Promise.all([page.waitForURL(primary[0].href, { waitUntil: "load", timeout: 10000 }).then(() => true, () => false), page.keyboard.press("Enter")]);
    const context = `${width}px / keyboard`;
    return [
      result("v2p-keyboard-order", route, context, JSON.stringify(seen.map((s) => s.href)) === JSON.stringify(expected), JSON.stringify(seen.map((s) => s.href))),
      result("v2p-visible-focus", route, context, seen.every((s) => s.ring), JSON.stringify(seen.filter((s) => !s.ring))),
      result("v2p-touch-targets-44", route, context, primary.length > 0 && primary.every((s) => s.w >= 44 && s.h >= 44 && s.left >= 0 && s.right <= width), JSON.stringify(primary)),
      result("v2p-keyboard-activates-choice", route, context, arrived),
    ];
  });

// WEB-ENG-09/10 and the Warehouse page.
const checkPlay = (browser, origin) => () =>
  withPage(browser, noScript(390), async (page) => {
    const url = (route) => pageUrl(origin, route);
    const checks = [];
    for (const p of matrix.playPaths) {
      await page.goto(url(p.from), { waitUntil: "load" });
      checks.push(result("v2p-play-path", p.route, `${p.id} ${p.linkText} / no script`, await clickAndArrive(page, page.locator("main .aevor-paths a").filter({ hasText: p.linkText }), url(p.route))));
    }
    await page.goto(url("start/play/"), { waitUntil: "load" });
    const offer = page.locator("main .aevor-invitation");
    const copyable = await offer.evaluate(el => {
      const style = getComputedStyle(el);
      return (style.userSelect || style.webkitUserSelect) === "all" &&
        el.innerText.includes("when the kit is ready") && el.innerText.includes("regular game") &&
        !el.querySelector("a, input, button");
    });
    checks.push(result("v2p-player-offer", "start/play/", "no script", copyable));
    for (const target of ["asks-title", "invitation"]) {
      const link = page.locator('main a[href$="start/run/#' + target + '"]');
      const reached = await clickAndArrive(page, link, url("start/run/") + "#" + target);
      checks.push(result("v2p-player-to-gm", "start/play/", target, reached && await page.locator("#" + target).isVisible()));
      await page.goBack({ waitUntil: "load" });
      checks.push(result("v2p-return-to-player", "start/play/", target, page.url() === url("start/play/") && await offer.isVisible()));
    }
    const asksOn = async (route) => { await page.goto(url(route), { waitUntil: "load" }); const text = await mainText(page); return matrix.asks.filter((a) => !text.includes(a)); };
    const runMissing = await asksOn("start/run/");
    const prep = page.locator("main #preparation");
    const summary = prep.locator("summary");
    const estimate = prep.locator(".forma-prose");
    const hidden = !(await estimate.isVisible());
    await summary.scrollIntoViewIfNeeded();
    await summary.focus();
    await page.keyboard.press("Enter");
    const details = await estimate.innerText();
    const accurate = ["four players and a GM", "24 single-sided US Letter sheets", "26 sheets",
      "ten sheets of opaque paper for 60 cards", "cover play only"].every(term => details.includes(term));
    checks.push(result("v2p-gm-preparation", "start/run/", "no script / Enter",
      hidden && await estimate.isVisible() && accurate && (await summary.boundingBox()).height >= 44, details));
    await page.keyboard.press("Space");
    checks.push(result("v2p-gm-close", "start/run/", "no script / Space",
      !(await estimate.isVisible()) && await summary.evaluate(el => document.activeElement === el)));
    const organize = page.locator('main section[aria-labelledby=invitation] a[href$="start/play/#group-title"]');
    const timing = await page.locator("main section[aria-labelledby=invitation]").innerText();
    await organize.evaluate(link => link.scrollIntoView({ block: "center", behavior: "instant" }));
    const organized = await clickAndArrive(page, organize, url("start/play/") + "#group-title");
    // Let WebKit finish fragment scrolling before saving and restoring the viewport.
    const atOffer = async () => {
      await page.waitForLoadState("networkidle");
      const box = await page.locator("#group-title").boundingBox();
      return box !== null && box.y >= 0 && box.y < page.viewportSize().height;
    };
    const landed = await atOffer();
    await page.reload({ waitUntil: "load" });
    checks.push(result("v2p-gm-to-organizer", "start/run/", "no script / reload",
      organized && landed && await atOffer() &&
      await offer.isVisible() && timing.includes("leave the date open") &&
      timing.includes("Once the kit is available"), page.url()));
    await page.goBack({ waitUntil: "load" });
    checks.push(result("v2p-organizer-return", "start/run/", "no script / Back",
      page.url() === url("start/run/") && await organize.isVisible(), page.url()));
    const invitation = await page.evaluate(() => { const el = document.querySelector("main .aevor-invitation"); const s = getComputedStyle(el); return { lines: [...el.querySelectorAll("p")].map((p) => p.textContent.trim()), select: s.userSelect || s.webkitUserSelect, links: el.querySelectorAll("a").length }; });
    const playerLink = page.locator("main a").filter({ hasText: "for players" });
    await playerLink.evaluate(link => link.scrollIntoView({ block: "center", behavior: "instant" }));
    const relative = await playerLink.getAttribute("href");
    const arrived = await clickAndArrive(page, playerLink, url(matrix.invitationPlayerRoute));
    const warehouseMissing = await asksOn("adventures/the-warehouse-that-remembered/");
    const warehouse = await page.evaluate(() => {
      const main = document.querySelector("main");
      const order = [...main.querySelectorAll("a[href], h2")].map((el) => (el.tagName === "H2" ? `h2:${el.textContent.trim()}` : `a:${el.getAttribute("href")}`));
      return { order, roles: /investigator|protector|negotiator|mechanic|researcher|rescue hand/i.test(main.innerText) };
    });
    const firstActions = warehouse.order.filter((o) => o.startsWith("a:") && !o.endsWith("adventures/")).slice(0, 2);
    const playerText = await mainText(page);
    return [
      ...checks,
      result("v2p-run-states-target-as-unobserved", "start/run/", "no script", runMissing.length === 0, runMissing.join("; ")),
      result("v2p-invitation-text", "start/run/", "no script", JSON.stringify(invitation.lines) === JSON.stringify(matrix.invitation) && invitation.links === 0, JSON.stringify(invitation.lines)),
      result("v2p-invitation-selectable", "start/run/", "no script", invitation.select === "all", invitation.select),
      result("v2p-invitation-player-link", "start/run/", "no script", arrived && !/^(https?:)?\//.test(relative), relative),
      result("v2p-warehouse-what-it-asks", "adventures/the-warehouse-that-remembered/", "no script", warehouseMissing.length === 0, warehouseMissing.join("; ")),
      result("v2p-warehouse-play-or-run-first", "adventures/the-warehouse-that-remembered/", "no script", firstActions[0]?.endsWith("start/play/") && firstActions[1]?.endsWith("start/run/") && warehouse.order.indexOf("h2:What it asks") < warehouse.order.indexOf("h2:An ordinary beginning"), JSON.stringify(warehouse.order)),
      result("v2p-trial-roles-not-named", "adventures/the-warehouse-that-remembered/", "no script", !warehouse.roles && !/sealed|solution/i.test(playerText)),
    ];
  });

const sequence = (thunks) => thunks.reduce(async (accP, thunk) => [...(await accP), await thunk()], Promise.resolve([]));

export const visitorToPlay = async (browser, origin) => {
  if (!isCinematicComposition || newRoutes().length === 0) return { checks: [], observed: [] };
  const walked = await sequence(matrix.paths.map(walkPath(browser, origin)));
  const observed = walked.map((w) => w.observed);
  const rest = await sequence([
    checkReturn(browser, origin), checkPlay(browser, origin),
    ...[320, 375, 390, 1440].map((width) => checkHero(browser, origin, width)),
    ...["start/scene/", "start/scene/close/", "start/scene/close/hold/", "start/", "start/play/", "start/run/"].flatMap((route) => [320, 1440].map((width) => checkChoices(browser, origin, route, width))),
  ]);
  return { checks: [...walked.flatMap((w) => w.checks), ...distinctChecks(observed), ...(await staticChecks()), ...rest.flat()], observed };
};

export const visitorToPlayChecks = (browser, origin) => [async () => (await visitorToPlay(browser, origin)).checks];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const playwright = await import("playwright");
  const { startServer } = await import("./site.mjs");
  const browserName = process.env.BROWSER ?? "chromium";
  const server = await startServer();
  const browser = await playwright[browserName].launch();
  const { checks, observed } = await visitorToPlay(browser, server.origin);
  const version = browser.version();
  await browser.close();
  await server.close();
  const failures = checks.filter((c) => !c.ok);
  const resultsDir = fileURLToPath(new URL("./results/", import.meta.url));
  await mkdir(resultsDir, { recursive: true });
  await writeFile(`${resultsDir}visitor-to-play-${browserName}.json`, JSON.stringify({ browser: browserName, version, siteBase: buildInfo.siteBase, observed: observed.map(({ opening, ...o }) => o), checks }, null, 2));
  failures.forEach((f) => console.log(`FAIL ${f.check} [${f.route || "home"} | ${f.context}] ${f.detail}`));
  console.log(`visitor-to-play (${browserName}, site base ${buildInfo.siteBase}): ${checks.length - failures.length}/${checks.length} checks passed.`);
  process.exitCode = failures.length === 0 && checks.length > 0 ? 0 : 1;
}
