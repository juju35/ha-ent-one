// The list of messages and the message read stay where they were scrolled to when the panel is drawn again (skipped
// without Chromium, but not in CI); another message opens at its top.
import assert from "node:assert/strict";
import { test } from "node:test";
import { bundle } from "../scripts/bundle.mjs";

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch (err) {
  if (process.env.CI) throw err;
}
const browser = await chromium?.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}).catch((err) => {
  if (process.env.CI) throw err;
  return null;
});
test.after(() => browser?.close());

test("a redraw keeps the scroll of the list and of the message read", { skip: !browser && "no Chromium" }, async () => {
  const page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
  await page.route("http://ha.test/**", (route) => route.fulfill({ contentType: "text/html", body: '<!doctype html><body style="margin:0"></body>' }));
  await page.goto("http://ha.test/");
  for (const stem of ["ent-one-card", "ent-one-panel"]) await page.addScriptTag({ content: bundle(`src/${stem}/index.js`) });
  const out = await page.evaluate(async () => {
    const frames = async (n) => {
      while (n--) await new Promise(requestAnimationFrame);
    };
    const el = document.createElement("ent-one-panel");
    const tall = (n) => Array.from({ length: n }, () => '<div style="height:60px;flex:none">x</div>');
    // The drawing itself: a list and a message, without the data of an account
    Object.assign(window.EntOne, { accounts: () => ({ a: {} }), data: () => ({ entryId: "a", panelTabs: ["messages"], unread: 0, states: [] }), hydrate() {} });
    Object.assign(el, { _renderHeader() {}, _popup: () => "", _messages: () => el._mail(tall(60), tall(60).join(""), "", "", "") });
    el._tab = "messages";
    el._item = "one";
    document.body.append(el);
    el.hass = { states: {}, language: "en", locale: { language: "en" }, themes: {}, user: { is_admin: true } };
    el._render();
    await frames(3);
    const box = (name) => el.shadowRoot.querySelector(name);
    const tops = () => [box(".mlist").scrollTop, box(".reader").scrollTop];
    box(".mlist").scrollTop = 300;
    box(".reader").scrollTop = 500;
    const drawn = box(".reader");
    el._render();
    await frames(3);
    const again = tops();
    el._item = "two";
    el._render();
    await frames(3);
    return { redrawn: !drawn.isConnected, again, other: tops() };
  });
  assert.deepEqual(out, { redrawn: true, again: [300, 500], other: [300, 0] });
});
