const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function open() {
  const dom = new JSDOM(html, {
    runScripts: "dangerously", pretendToBeVisual: true, url: "https://example.org/",
    beforeParse(w) { w.matchMedia = () => ({ matches: false }); w.Element.prototype.scrollIntoView = () => {}; }
  });
  await sleep(50);
  const w = dom.window, d = w.document;
  const $ = s => d.querySelector(s);
  const tick = (name, value) => { const i = $(`[name=${name}][value=${value}]`); i.checked = true; i.dispatchEvent(new w.Event("change", { bubbles: true })); };
  const addPlant = name => { $("#plant").value = name; $("#addPlant").click(); };
  const urgent = () => [...d.querySelectorAll("#urgent li")].map(li => li.textContent);
  const causes = () => [...d.querySelectorAll(".cause .ch span")].map(s => s.textContent);
  return { w, d, $, tick, addPlant, urgent, causes };
}

test("no vet alert for a single hairball", async () => {
  const p = await open();
  p.tick("look", "hair"); p.tick("freq", "once");
  assert.deepStrictEqual(p.urgent(), []);
});

test("vet alerts: blood, 3+ in 24h, swallowed string, not eating, straining to pee", async () => {
  const p = await open();
  for (const [g, v] of [["look", "blood"], ["freq", "many"], ["look", "object"], ["sx", "noeat"], ["sx", "pee"]]) p.tick(g, v);
  const u = p.urgent().join(" | ");
  for (const s of ["Blood", "3+ times in 24 hours", "swallowed object", "Not eating", "Straining to pee"]) assert.ok(u.includes(s), s);
});

test("vet alerts: toxic human food, kitten and senior", async () => {
  const p = await open();
  p.tick("human", "choc"); p.tick("age", "kitten"); p.tick("freq", "few");
  assert.ok(p.urgent().some(t => t.includes("Chocolate")));
  assert.ok(p.urgent().some(t => t.includes("kitten")));
  const q = await open();
  q.tick("age", "senior"); q.tick("freq", "chronic");
  assert.ok(q.urgent().some(t => t.includes("senior")));
});

test("ranking: fast eater gets 'Ate too fast' first", async () => {
  const p = await open();
  for (const [g, v] of [["look", "food"], ["when", "soon"], ["habit", "fast"]]) p.tick(g, v);
  assert.strictEqual(p.causes()[0], "Ate too fast or too much");
});

test("ranking: hairball and long coat gets 'Hairballs' first", async () => {
  const p = await open();
  p.tick("look", "hair"); p.tick("coat", "long");
  assert.strictEqual(p.causes()[0], "Hairballs");
});

test("ranking: yellow foam in the morning gets 'Empty stomach' first", async () => {
  const p = await open();
  p.tick("look", "bile"); p.tick("when", "empty");
  assert.strictEqual(p.causes()[0], "Empty stomach (bile)");
});

test("plant check: lily is dangerous, pothos is toxic, spider plant is safe", async () => {
  const p = await open();
  p.addPlant("easter lily"); p.addPlant("pothos"); p.addPlant("spider plant"); p.addPlant("peace lily");
  const chips = [...p.d.querySelectorAll("#plants > span")].map(s => [s.className, s.textContent]);
  assert.match(chips[0][0], /t-danger/);
  assert.match(chips[1][0], /t-toxic/);
  assert.match(chips[2][0], /t-safe/);
  assert.match(chips[3][0], /t-toxic/, "peace lily is not a true lily");
  assert.ok(p.urgent().some(t => t.includes("Lily")), "lily triggers a vet alert");
});

test("Start over clears answers, plants and alerts", async () => {
  const p = await open();
  p.tick("look", "blood"); p.addPlant("lily"); p.$("#desc").value = "blood";
  assert.ok(p.urgent().length > 0);
  p.$("#startOver").click();
  assert.strictEqual(p.d.querySelectorAll("#f input:checked").length, 0);
  assert.strictEqual(p.d.querySelectorAll("#plants > span").length, 0);
  assert.strictEqual(p.$("#desc").value, "");
  assert.deepStrictEqual(p.urgent(), []);
});

test("Undo brings back a deleted log entry", async () => {
  const p = await open();
  assert.ok(p.$("#toast").hidden, "undo popup hidden at start");
  p.$("#lt").value = "2026-01-05T10:00";
  p.$("#lf").dispatchEvent(new p.w.Event("submit", { cancelable: true }));
  await sleep(20);
  assert.strictEqual(p.d.querySelectorAll(".ent").length, 1);
  p.$("[data-del]").click(); await sleep(20);
  assert.strictEqual(p.d.querySelectorAll(".ent").length, 0);
  assert.ok(!p.$("#toast").hidden, "undo popup shows after delete");
  p.$("#undo").click(); await sleep(20);
  assert.strictEqual(p.d.querySelectorAll(".ent").length, 1);
  assert.ok(p.$("#toast").hidden);
});
