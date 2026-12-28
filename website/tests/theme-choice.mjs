// OD-WEB-014: Midnight is Aevor's fixed appearance. The root attribute is
// present in HTML, independent of the OS, script or previously stored choice.
// Keep light and dark browser preferences in the test matrix, not as site themes.
import { pageUrl } from "./site.mjs";
import { result, withPage } from "./harness.mjs";

const midnight = "rgb(23, 28, 34)";
const state = page => page.evaluate(() => ({
  theme: document.documentElement.getAttribute("data-forma-theme"),
  surface: getComputedStyle(document.body).backgroundColor,
  scheme: document.querySelector('meta[name="color-scheme"]')?.content,
  controls: document.querySelectorAll("[data-forma-theme-choice], #site-theme, .aevor-theme-choice").length,
  bootstrap: document.querySelectorAll('script[src*="theme-bootstrap"]').length,
  overflow: document.documentElement.scrollWidth - innerWidth,
}));
const fixed = s => s.theme === "dark" && s.surface === midnight && s.scheme === "dark" && s.controls === 0 && s.bootstrap === 0;

const checkFixed = (browser, origin, route, system, script) =>
  withPage(browser, { javaScriptEnabled: script, colorScheme: system, viewport: { width: 320, height: 800 } }, async (page, errors) => {
    await page.goto(pageUrl(origin, route), { waitUntil: "load" });
    const s = await state(page);
    const context = `OS ${system}, script ${script}, 320px`;
    return [
      result("midnight-fixed", route, context, fixed(s), JSON.stringify(s)),
      result("midnight-narrow", route, context, s.overflow <= 0, JSON.stringify(s)),
      result("midnight-console-clean", route, context, errors.length === 0, errors.join("; ")),
    ];
  });

const checkSavedPreference = (browser, origin, routes, saved) =>
  withPage(browser, { colorScheme: "light", viewport: { width: 1280, height: 900 } }, async (page, errors) => {
    await page.addInitScript(value => localStorage.setItem("aevor-theme", value), saved);
    // Lazy images can still be downloading after "load". Leaving the page then cancels
    // them, which reads as a failed request, so let each page finish first.
    await page.goto(pageUrl(origin, routes[0]), { waitUntil: "networkidle" });
    const first = await state(page);
    await page.goto(pageUrl(origin, routes[1]), { waitUntil: "networkidle" });
    const next = await state(page);
    await page.reload({ waitUntil: "networkidle" });
    const reload = await state(page);
    await page.emulateMedia({ colorScheme: "dark" });
    const changed = await state(page);
    return [result("midnight-ignores-legacy-preference", routes[0], `stored ${saved}, OS changes`,
      [first,next,reload,changed].every(fixed) && errors.length === 0, JSON.stringify({first,next,reload,changed,errors}))];
  });

export const themeChoiceChecks = (browser, origin, routes) => {
  const pair = [routes[0], routes.find(route => route.startsWith("world/")) ?? routes[1] ?? routes[0]];
  return [
    ...routes.flatMap(route => ["light", "dark"].flatMap(system => [true,false].map(script => () => checkFixed(browser, origin, route, system, script)))),
    ...["light","dark","system"].map(saved => () => checkSavedPreference(browser, origin, pair, saved)),
  ];
};

