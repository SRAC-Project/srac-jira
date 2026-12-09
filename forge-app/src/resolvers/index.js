import Resolver from "@forge/resolver";
import api, { route } from "@forge/api";
import { createHash } from "crypto";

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
  const changelog = issue.changelog ?? { total: 0, maxResults: 0, startAt: 0, histories: [] };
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
    changelog: {
      total: changelog.total ?? changelog.histories?.length ?? 0,
      maxResults: changelog.maxResults ?? null,
      startAt: changelog.startAt ?? 0,
      histories: changelog.histories ?? [],
      complete: (changelog.histories?.length ?? 0) >= (changelog.total ?? 0)
    },
    evidenceBoundary: {
      jiraRemainsSystemOfRecord: true,
      readOnlyExport: true,
      approvalFieldsAreExportedVerbatim: true,
      jiraUpdatedTimestampAndChangelogAreNotUniversalImmutableBaselineIdentifiers: true,
      sracSafetyDeterminationsAreNotInferred: true
    }
  };

  const canonical = JSON.stringify(evidence);
  const sha256 = createHash("sha256").update(canonical, "utf8").digest("hex");

  return {
    evidence,
    sha256,
    filename: `${issue.key}.srac-evidence.json`
  };
});

export const handler = resolver.getDefinitions();
