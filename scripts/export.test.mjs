import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";

const output = new URL("../out/", import.meta.url);

async function readPage(path) {
  const markup = await readFile(new URL(path, output), "utf8");
  return markup.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
}

test("the homepage links to the power electronics work and both flagships", async () => {
  const home = await readPage("index.html");
  assert.match(home, /href="\/projects\/#power-electronics"/);
  assert.match(home, /href="\/projects\/ultrasonic-imager\/"/);
  assert.match(home, /href="\/projects\/assistive-car\/"/);
  assert.match(home, /id="tab-pcb"/);
});

test("the project archive exports the power electronics links and their targets", async () => {
  const archive = await readPage("projects/index.html");
  assert.match(archive, /id="power-electronics"/);
  assert.match(archive, /href="#ei-core-transformer"/);
  assert.match(archive, /id="ei-core-transformer"/);
  assert.match(archive, /href="#gan-charger"/);
  assert.match(archive, /id="gan-charger"/);
  assert.match(archive, /href="\/blogs\/gan-charger-design-before-prototype\/"/);
  assert.match(await readPage("blogs/gan-charger-design-before-prototype/index.html"), /<h1[ >]/);
});

test("the flagship pages export their evidence links", async () => {
  const imager = await readPage("projects/ultrasonic-imager/index.html");
  assert.match(imager, /href="#fig2"/);
  assert.match(imager, /id="fig2"/);

  const vehicle = await readPage("projects/assistive-car/index.html");
  assert.match(vehicle, /17 of 20 custom-track trials/);
  assert.match(vehicle, /49 of 50 test messages/);
  assert.match(vehicle, /href="https:\/\/github\.com\/saadw50\/Autonomous_Car_pi"/);
});

test("the CV link points to an exported PDF", async () => {
  const home = await readPage("index.html");
  const pdf = await readFile(new URL("cv.pdf", output));
  assert.match(home, /href="\/cv\.pdf"/);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});
