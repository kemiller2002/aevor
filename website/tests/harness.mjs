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
