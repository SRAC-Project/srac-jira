const { createHash } = require("node:crypto");

function serializeEvidence(evidence) {
  const json = JSON.stringify(evidence, (_key, value) =>
    value && typeof value === "object" && !Array.isArray(value)
      ? Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]]))
      : value, 2);
  return { json, sha256: createHash("sha256").update(json, "utf8").digest("hex") };
}

function normalizeChangelog(changelog) {
  const histories = Array.isArray(changelog?.histories) ? changelog.histories : [];
  const total = Number.isSafeInteger(changelog?.total) && changelog.total >= 0
    ? changelog.total : null;
  const startAt = Number.isSafeInteger(changelog?.startAt) && changelog.startAt >= 0
    ? changelog.startAt : null;
  return {
    total,
    maxResults: changelog?.maxResults ?? null,
    startAt,
    histories,
    complete: Array.isArray(changelog?.histories) && total !== null &&
      startAt === 0 && histories.length === total
  };
}

module.exports = { serializeEvidence, normalizeChangelog };

