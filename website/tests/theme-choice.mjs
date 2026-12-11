// Theme choice (OD-WEB-003, forma#223, WEB-LAY-THM-004/004a): Aevor consumes
// Forma's released contract. These checks cover Aevor's integration: the
// brand labels, persistence under Aevor's storage key, correct theme before
// the body exists, harmless storage failure, keyboard operation, and no
// visible control without script. Forma's own suite covers the bootstrap.
import { pageUrl } from "./site.mjs";
import { result, withPage } from "./harness.mjs";

const storageKey = "aevor-theme";
const surface = { dark: "rgb(23, 28, 34)", light: "rgb(241, 232, 214)" };
const opposite = { dark: "light", light: "dark" };

const controlState = (page) =>
  page.evaluate(() => {
    const control = document.querySelector("[data-forma-theme-choice]");
    const select = control?.querySelector("select");
    const label = select ? document.querySelector(`label[for="${select.id}"]`)?.textContent.trim() : null;
    const rect = control?.getBoundingClientRect();
    return {
      hidden: control?.hidden ?? null,
      visible: Boolean(rect && rect.width > 0 && rect.height > 0),
      label,
      value: select?.value ?? null,
      options: select ? [...select.options].map((o) => `${o.value}:${o.textContent}`) : [],
      attribute: document.documentElement.getAttribute("data-forma-theme"),
      surface: getComputedStyle(document.body).backgroundColor,
    };
  });

// Records the root theme attribute at the moment <body> is inserted, i.e.
// before anything in the body can paint.
const recordAtBody = () => {
  window.__themeAtBody = "unset";
  new MutationObserver((records, observer) => {
    if (document.body) {
      window.__themeAtBody = document.documentElement.getAttribute("data-forma-theme");
      observer.disconnect();
    }
  }).observe(document, { childList: true, subtree: true });
};

// The OS preference is one theme; the person chooses the other one.
const checkChooseAndPersist = (browser, origin, routes) => async (system) =>
  withPage(browser, { colorScheme: system, viewport: { width: 1280, height: 900 } }, async (page, consoleErrors) => {
    const chosen = opposite[system];
    const context = `OS ${system}, choose ${chosen}`;
    await page.addInitScript(recordAtBody);
    await page.goto(pageUrl(origin, routes[0]), { waitUntil: "networkidle" });
    const initial = await controlState(page);
    await page.selectOption("#site-theme", chosen);
    const after = await controlState(page);
    const stored = await page.evaluate((key) => localStorage.getItem(key), storageKey);
    await page.goto(pageUrl(origin, routes[1]), { waitUntil: "networkidle" });
    const navigated = { ...(await controlState(page)), atBody: await page.evaluate(() => window.__themeAtBody) };
    await page.reload({ waitUntil: "networkidle" });
    const reloaded = { ...(await controlState(page)), atBody: await page.evaluate(() => window.__themeAtBody) };
    await page.selectOption("#site-theme", "system");
    const reset = { ...(await controlState(page)), stored: await page.evaluate((key) => localStorage.getItem(key), storageKey) };
    return [
      result("theme-control-shown", routes[0], context, initial.hidden === false && initial.visible && initial.label === "Theme", JSON.stringify(initial)),
      result("theme-control-labels", routes[0], context, initial.options.join(",") === "system:System,light:Archive,dark:Midnight" && initial.value === "system" && initial.attribute === null, JSON.stringify(initial)),
      result("theme-choice-applies", routes[0], context, after.attribute === chosen && after.surface === surface[chosen] && stored === chosen, JSON.stringify({ ...after, stored })),
      result("theme-choice-persists-navigation", routes[1], context, navigated.atBody === chosen && navigated.value === chosen && navigated.surface === surface[chosen], JSON.stringify(navigated)),
      result("theme-choice-persists-reload", routes[1], context, reloaded.atBody === chosen && reloaded.surface === surface[chosen], JSON.stringify(reloaded)),
      result("theme-choice-system-resets", routes[1], context, reset.attribute === null && reset.stored === null && reset.surface === surface[system], JSON.stringify(reset)),
      result("theme-choice-console-clean", routes[0], context, consoleErrors.length === 0, consoleErrors.join("; ")),
    ];
  });

// Storage that throws must not break the page or the control.
const checkStorageFailure = (browser, origin, route) =>
  withPage(browser, { colorScheme: "light", viewport: { width: 1280, height: 900 } }, async (page, consoleErrors) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { configurable: true, get: () => { throw new Error("storage blocked"); } });
    });
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const initial = await controlState(page);
    await page.selectOption("#site-theme", "dark");
    const after = await controlState(page);
    return [
      result("theme-storage-failure-harmless", route, "localStorage throws", initial.visible && initial.surface === surface.light && after.attribute === "dark" && after.surface === surface.dark && consoleErrors.length === 0, JSON.stringify({ initial, after, consoleErrors })),
    ];
  });

// The control is reachable and operable from the keyboard alone.
const checkKeyboard = (browser, origin, route) =>
  withPage(browser, { colorScheme: "light", viewport: { width: 1280, height: 900 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const reached = await (async function tab(remaining) {
      if (remaining === 0) return false;
      await page.keyboard.press("Tab");
      return (await page.evaluate(() => document.activeElement?.id === "site-theme")) || tab(remaining - 1);
    })(12);
    const focus = await page.evaluate(() => {
      const style = getComputedStyle(document.activeElement);
      return { outlined: style.outlineStyle !== "none" && parseFloat(style.outlineWidth) > 0, shadowed: style.boxShadow !== "none" };
    });
    return [result("theme-control-keyboard", route, "Tab to the select", reached && (focus.outlined || focus.shadowed), JSON.stringify({ reached, ...focus }))];
  });

// Without script no control is visible and the OS preference applies.
const checkNoScript = (browser, origin, route) => async (system) =>
  withPage(browser, { javaScriptEnabled: false, colorScheme: system, viewport: { width: 390, height: 800 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const state = await controlState(page);
    return [result("theme-control-hidden-no-script", route, `no script, OS ${system}`, state.hidden === true && !state.visible && state.surface === surface[system], JSON.stringify(state))];
  });

// With the control shown, narrow pages still do not scroll sideways.
const checkNarrow = (browser, origin, route) =>
  withPage(browser, { colorScheme: "dark", viewport: { width: 320, height: 800 } }, async (page) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const state = await controlState(page);
    return [result("theme-control-narrow", route, "320px", state.visible && overflow <= 0, JSON.stringify({ overflow, visible: state.visible }))];
  });

export const themeChoiceChecks = (browser, origin, routes) => {
  const pair = [routes[0], routes.find((route) => route.startsWith("world/")) ?? routes[1]];
  return [
    ...["light", "dark"].map((system) => () => checkChooseAndPersist(browser, origin, pair)(system)),
    () => checkStorageFailure(browser, origin, pair[1]),
    ...routes.map((route) => () => checkKeyboard(browser, origin, route)),
    ...routes.flatMap((route) => ["light", "dark"].map((system) => () => checkNoScript(browser, origin, route)(system))),
    ...routes.map((route) => () => checkNarrow(browser, origin, route)),
  ];
};
