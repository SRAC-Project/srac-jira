const { test } = require("node:test");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { serializeEvidence, normalizeChangelog } = require("../src/resolvers/evidence.cjs");

test("digest verifies the exact exported UTF-8 text including Unicode", () => {
  const evidence = { fields: { summary: "Safety 🔒", multiline: "a\nb" }, source: { id: "123" } };
  const exported = serializeEvidence(evidence);
  assert.deepEqual(JSON.parse(exported.json), evidence);
  assert.equal(createHash("sha256").update(exported.json, "utf8").digest("hex"), exported.sha256);
  assert.equal(exported.json.endsWith("\n"), false);
});

test("object insertion order does not change the digest, array order does", () => {
  assert.deepEqual(serializeEvidence({ b: { z: 1, a: 2 }, a: [1, 2] }),
    serializeEvidence({ a: [1, 2], b: { a: 2, z: 1 } }));
  assert.notEqual(serializeEvidence([1, 2]).sha256, serializeEvidence([2, 1]).sha256);
});

test("missing or invalid changelog metadata never proves complete history", () => {
  for (const value of [undefined, {}, { histories: [] }, { total: 0, startAt: 0 },
    { histories: [], total: -1, startAt: 0 }, { histories: [], total: "0", startAt: 0 },
    { histories: [], total: 0 }, { histories: [], total: 0, startAt: 5 }]) {
    assert.equal(normalizeChangelog(value).complete, false);
  }
});

test("only a full page from the start is complete, including known empty history", () => {
  assert.equal(normalizeChangelog({ histories: [], total: 0, startAt: 0 }).complete, true);
  assert.equal(normalizeChangelog({ histories: [{ id: "1" }], total: 1, startAt: 0 }).complete, true);
  assert.equal(normalizeChangelog({ histories: [{ id: "1" }], total: 2, startAt: 0 }).complete, false);
  assert.equal(normalizeChangelog({ histories: [{ id: "1" }], total: 1, startAt: 1 }).complete, false);
});

