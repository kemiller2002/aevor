// Run against generated pages, including the recorded project base.
import * as engines from "playwright";
import { startServer, pageUrl, widths, discoverRoutes } from "./site.mjs";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const name = process.env.BROWSER ?? "chromium";
const browser = await engines[name].launch();
const server = await startServer();
const url = path => pageUrl(server.origin, path);
const page = await browser.newPage({javaScriptEnabled:false, reducedMotion:"reduce", colorScheme:"light"});
page.setDefaultTimeout(5000);
const go = async path => assert.equal((await page.goto(url(path))).status(),200);
const shot = async label => {
  if (name !== "chromium") return;
  await page.evaluate(() => document.fonts.ready);
  if (label === "entry") {
    await page.waitForLoadState("networkidle");
    assert.ok(await page.locator(".aevor-scene-hero img").evaluate(img => img.naturalWidth > 0));
  }
  await page.screenshot({path:"results/"+label+".png"});
};
const follow = async (selector,id) => {
  await page.locator(selector+' a[href="#'+id+'"]').first().click();
  assert.equal(new URL(page.url()).hash,"#"+id);
};
try {
  await mkdir("results",{recursive:true});
  const routes = await discoverRoutes();
  for (const route of routes) {
    await go(route);
    for (const width of widths) {
      await page.setViewportSize({width,height:844});
      const ok = await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1 &&
        document.documentElement.dataset.formaTheme==="dark" && !document.querySelector("script,form,[download]") &&
        document.querySelector('meta[name="robots"]')?.content==="noindex");
      assert.ok(ok,route+" "+width);
    }
  }
  console.log(name,browser.version(),routes.length,"routes ×",widths.length,"widths");
  await page.setViewportSize({width:320,height:568});
  for (const [path,selector] of [["","main .forma-actions a"],["start/scene/","main .aevor-choices a"]]) {
    await go(path);
    await page.evaluate(() => document.fonts.ready);
    const box = await page.locator(selector).first().boundingBox();
    assert.ok(box.height >= 44 && box.y + box.height <= 568, path+JSON.stringify(box));
  }
  await page.setViewportSize({width:390,height:844});
  await go(""); await shot("entry");
  await page.getByRole("link",{name:"Try a scene",exact:true}).first().click();
  assert.equal(page.url(),url("start/scene/")); await shot("choice");
  await page.locator("main .aevor-choices a").first().click();
  await page.locator("main .aevor-choices a").first().click();
  await page.locator(".aevor-outcome").scrollIntoViewIfNeeded(); await shot("consequence");
  await go("characters/");
  await page.locator('main a[href$="concepts/"]').click();
  const pitches=new Set(), decisions=new Set();
  for (const trade of ["investigation","medicine","bootlegging","archaeology","magic","railway"]) {
    for (const suffix of ["-a","-b"]) {
      const id=trade+suffix;
      await follow("main .aevor-choices",trade);
      await follow("main",id);
      await page.reload();
      const pitch=page.locator('section[aria-labelledby="'+id+'"] .aevor-invitation');
      assert.equal(await pitch.evaluate(el=>getComputedStyle(el).userSelect),"all");
      const lines=await pitch.locator("p").allTextContents();
      assert.equal(lines.length,3); assert.match(lines[1],/\?/); assert.match(lines[2],/\?/);
      pitches.add(lines[0]); decisions.add(lines[2]);
      if(id==="medicine-a") await shot("character");
      await follow('section[aria-labelledby="'+id+'"]',"choose");
    }
  }
  assert.equal(pitches.size,12); assert.equal(decisions.size,12);
  const old = await page.goto(url("starter/player.pdf"));
  assert.equal(old.status(),404);
  await page.locator('header summary').click();
  await page.locator('header a[href$="start/"]').click();
  assert.equal(page.url(),url("start/"));
  await go("start/run/#invitation"); await shot("invitation");
  await go("play/");
  for (const [id,expected] of [["spend","26"],["save","telephone"],["clarity","discard"]]) {
    const button=page.locator("#"+id+" summary");
    await button.press("Enter");
    assert.ok(await page.locator("#"+id+" p").isVisible());
    assert.ok((await page.locator("#"+id).innerText()).includes(expected));
    await button.press("Space"); assert.equal(await page.locator("#"+id+" p").isVisible(),false);
  }
  for(const [first,second] of [["times","equipment"],["equipment","times"]]) {
    await go("archives/");
    await follow("main .aevor-choices",first);
    await follow('section[aria-labelledby="'+first+'"]',second);
    await follow('section[aria-labelledby="'+second+'"]',"compare");
    for(const id of ["hint","reading"]) {
      assert.equal(await page.locator("#"+id+" p").first().isVisible(),false);
      await page.locator("#"+id+" summary").click();
    }
    assert.match(await page.locator("#reading").innerText(),/8:12[\s\S]*7:41/);
    await shot("paired");
  }
  await go("world/#reach");
  for(const id of ["field","workshop","crossing","audience","city"]) await follow("main",id);
  console.log("PASS 12 pitches and decisions, 3 mechanics, both archive orders and world circuit");
} finally { await browser.close(); await server.close(); }
