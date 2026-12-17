# Security policy

## Reporting a vulnerability

Report suspected vulnerabilities in SRAC Evidence Exporter for Jira privately to **devashri.datta@gmail.com**. Include the affected version, a description of the issue, reproduction steps using synthetic data, and the potential impact.

Do not post exploit details, Jira exports, personal information, API tokens, or other credentials in public issues. Send an initial description without sensitive attachments and arrange an appropriate way to provide additional evidence if needed.

## Supported release

Security maintenance targets the current production release of the Forge app. Updates are delivered through Forge deployments and the Marketplace release process. This open-source project provides best-effort support; it does not promise a separate support response-time or availability guarantee.

Marketplace security issues are subject to Atlassian's applicable [Security Bug Fix Policy](https://developer.atlassian.com/platform/marketplace/security-bugfix-policy/) and reporting requirements.

## Application controls

- The issue-export resolver calls Jira as the requesting user and makes read-only requests.
- The manifest declares `read:jira-work` and no external application data service.
- The app does not persist exported evidence in app storage or an application database. Its source does not intentionally log evidence payloads.
- Exports can contain personal or confidential information from Jira. Users and their organizations control copied or locally saved exports.
- Dependency versions are recorded in `forge-app/package-lock.json`. Repository CI installs the lockfile, runs the export regression tests, and runs `npm audit`, failing on reported advisories.

The [privacy notice](forge-app/PRIVACY.md) describes the app's data flow and the distinction between application storage, Atlassian platform processing, and user-controlled export files.
