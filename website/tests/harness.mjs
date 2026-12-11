// Shared check plumbing for the Aevor browser tests: one result shape and one
// isolated browser context per check.

export const result = (check, route, context, ok, detail = "") => ({ check, route, context, ok, detail });

export const withPage = async (browser, options, fn) => {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const consoleErrors = [];
  page.on("console", (message) => message.type() === "error" && consoleErrors.push(message.text()));
  page.on("pageerror", (error) => consoleErrors.push(String(error)));
  page.on("requestfailed", (request) => consoleErrors.push(`request failed: ${request.url()}`));
  try {
    return await fn(page, consoleErrors);
  } finally {
    await context.close();
  }
};

// Click a link and wait until the expected URL has loaded before the caller
// reads the URL or navigates again. Reading page.url() straight after a click
// races the navigation, and navigating during a page swap can throw "Not
// attached to an active page". A destination that never loads returns false.
export const clickAndArrive = async (page, locator, expected) => {
  const [arrived] = await Promise.all([
    page.waitForURL(expected, { waitUntil: "load", timeout: 10000 }).then(() => true, () => false),
    locator.click(),
  ]);
  return arrived && page.url() === expected;
};

// Forma 1.6.0 nav disclosure: below a 48rem header the primary links sit in a
// native <details>. Open it the way a visitor does (activate the visible
// toggle) before reading or using the links. Returns the state before and
// after, or null when the page has no disclosure or the toggle is hidden.
export const openNavDisclosure = async (page, { keyboard = false } = {}) => {
  const toggle = page.locator(".forma-site-header .forma-site-nav__toggle");
  if (await toggle.count() === 0 || !(await toggle.isVisible())) return null;
  const read = () => page.evaluate(() => {
    const details = document.querySelector(".forma-site-nav__disclosure");
    const links = [...details.querySelectorAll("a[href]")];
    return { open: details.open, linksVisible: links.filter((a) => a.getBoundingClientRect().height > 0).length, links: links.length };
  });
  const before = await read();
  if (!before.open) {
    if (keyboard) { await toggle.focus(); await page.keyboard.press("Enter"); } else await toggle.click();
  }
  return { before, after: await read() };
};
