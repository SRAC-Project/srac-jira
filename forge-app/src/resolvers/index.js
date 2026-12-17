import Resolver from "@forge/resolver";
import api, { route } from "@forge/api";
import { serializeEvidence, normalizeChangelog } from "./evidence.cjs";

const resolver = new Resolver();

resolver.define("export-issue-evidence", async ({ payload }) => {
  const issueId = String(payload?.issueId ?? "");
  if (!/^\d+$/.test(issueId)) {
    throw new Error("A valid Jira issue ID is required.");
  }

  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueId}?fields=*all&expand=changelog`,
    { headers: { Accept: "application/json" } }
  );

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Jira returned ${response.status}: ${detail.slice(0, 500)}`);
  }

  const issue = await response.json();
  const evidence = {
    schema: "srac-jira-evidence/1.0",
    source: {
      system: "Jira Cloud",
      issueId: issue.id,
      issueKey: issue.key,
      self: issue.self,
      project: {
        id: issue.fields?.project?.id ?? null,
        key: issue.fields?.project?.key ?? null
      },
      exportedAt: new Date().toISOString()
    },
    fields: issue.fields ?? {},
    changelog: normalizeChangelog(issue.changelog),
    evidenceBoundary: {
      jiraRemainsSystemOfRecord: true,
      readOnlyExport: true,
      approvalFieldsAreExportedVerbatim: true,
      jiraUpdatedTimestampAndChangelogAreNotUniversalImmutableBaselineIdentifiers: true,
      sracSafetyDeterminationsAreNotInferred: true
    }
  };

  const { json, sha256 } = serializeEvidence(evidence);

  return {
    evidence,
    json,
    sha256,
    filename: `${issue.key}.srac-evidence.json`
  };
});

export const handler = resolver.getDefinitions();
