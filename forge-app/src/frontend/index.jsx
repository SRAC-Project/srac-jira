import React, { useState } from "react";
import ForgeReconciler, {
  Button,
  Heading,
  TextArea,
  Label,
  SectionMessage,
  Spinner,
  Stack,
  Text,
} from "@forge/react";
import { invoke } from "@forge/bridge";
import { useProductContext } from "@forge/react";

const App = () => {
  const context = useProductContext();
  const issueId = context?.extension?.issue?.id;
  const issueKey = context?.extension?.issue?.key;
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const exportEvidence = async () => {
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const exported = await invoke("export-issue-evidence", { issueId });
      setResult(exported);
    } catch (err) {
      setError(err?.message || "The Jira evidence export failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack space="space.200">
      <Heading size="medium">SRAC Jira Evidence Exporter</Heading>
      <Text>
        Read-only export of this Jira issue, its available fields, and the
        changelog returned by Jira. Jira remains the system of record.
      </Text>
      {!issueId ? (
        <SectionMessage appearance="warning">
          <Text>Issue context is not available yet. Refresh the Jira issue and try again.</Text>
        </SectionMessage>
      ) : (
        <>
          <Text>Current issue: {issueKey || issueId}</Text>
          <Button appearance="primary" onClick={exportEvidence} isDisabled={loading}>
            {loading ? "Preparing evidence…" : "Export issue evidence"}
          </Button>
        </>
      )}
      {loading && <Spinner size="medium" />}
      {error && (
        <SectionMessage appearance="error">
          <Text>{error}</Text>
        </SectionMessage>
      )}
      {result && (
        <Stack space="space.100">
          <SectionMessage appearance="success">
            <Text>Evidence prepared. No Jira data was changed.</Text>
          </SectionMessage>
          <Text>Filename: {result.filename}</Text>
          <Text>SHA-256: {result.sha256}</Text>
          <Text>
            Select and copy the JSON below to save it as the filename shown above.
          </Text>
          <Label labelFor="evidence-json">Evidence JSON</Label>
          <TextArea id="evidence-json" name="evidence-json" value={result.json} isReadOnly />
          {!result.evidence.changelog.complete && (
            <SectionMessage appearance="warning">
              <Text>
                The issue changelog is incomplete or its completeness is unknown. Treat this export
                as incomplete history and verify against Jira before using it as
                audit evidence.
              </Text>
            </SectionMessage>
          )}
        </Stack>
      )}
    </Stack>
  );
};

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
