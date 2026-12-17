# SRAC Jira Evidence Exporter — Forge app

This directory contains the Jira Cloud Marketplace app. The repository's existing Python CLI remains available and unchanged.

## App identity

- App: SRAC Jira Evidence Exporter
- Forge app ID: `ari:cloud:ecosystem::app/f76feee2-7b09-46be-af2c-c7944f097816`
- Distribution target: free Atlassian Marketplace listing
- License: Apache-2.0 (repository license)
- Jira access: read-only; the app declares only `read:jira-work`

## Functionality

The Jira issue panel exports the current issue's fields and the changelog returned by Jira. It produces a canonical JSON evidence object and SHA-256 digest. It does not create, update, transition, comment on, or delete Jira records.

Approval-related fields are exported as Jira returns them; the app does not interpret a field value as proof of an approved safety determination. Jira's changelog may be paginated or permission-limited. The panel marks history complete only when Jira supplies histories, a nonnegative total, and a zero start offset, and the returned count equals the total. Missing metadata or a partial page triggers a warning.

The JSON is displayed in a read-only text area for copying and saving as a local file. The SHA-256 covers the exact displayed UTF-8 JSON bytes (sorted object keys, two-space indentation, no trailing newline). Changing whitespace or line endings changes the digest. No evidence payload is stored by this app.

## Development

Run these commands from this directory with Node.js and the Atlassian Forge CLI installed:

```bash
npm ci
npm test
npm audit --audit-level=low
forge lint
forge deploy -e development
forge install -e development
```

Use a Jira Cloud development site where you have permission to install apps. After changing scopes, redeploy and upgrade the installation:

```bash
forge deploy -e development
forge install --upgrade -e development
```

To test the UI during development:

```bash
forge tunnel
```

## Marketplace release checklist

1. Install and test on a Jira Cloud development site.
2. Validate issue context, permissions, changelog completeness warning, and export integrity.
3. Run `forge lint` and resolve all errors and warnings.
4. Deploy to the production environment.
5. Enable app sharing / Marketplace distribution in the Atlassian Developer Console.
6. Create the Marketplace listing with free pricing, privacy/security details, support contact, documentation, and screenshots.
7. Submit the listing for Atlassian review.

A registered app ID does not mean the app has been deployed or published. Marketplace publication requires the remaining steps above.

## Dependencies and customer information

Commit `package-lock.json` when updating dependencies and use `npm ci` for reproducible installs. CI audits the locked dependency tree and fails on any reported advisory. The `prosemirror-view` override keeps Atlassian's transitive editor dependency on the patched 1.x release for [GHSA-c8x8-7fp4-3x9w](https://github.com/advisories/GHSA-c8x8-7fp4-3x9w); review it when upgrading Forge packages.

See the [privacy notice](PRIVACY.md), [support information](SUPPORT.md), and [Apache-2.0 source license](../LICENSE). Marketplace partner publication and agreement acceptance are separate from deployment.
