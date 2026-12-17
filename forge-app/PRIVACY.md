# Privacy notice: SRAC Jira Evidence Exporter

SRAC Project maintains this open-source Jira Cloud app. This notice describes the app's implemented data flow. Atlassian's services and the Jira site administrator's policies also apply to processing within Jira Cloud and Forge.

## Information processed

When a user requests an export, the app reads the selected issue's available fields and the changelog returned by Jira using that user's Jira permissions. These records can contain account identifiers, names, issue descriptions, comments or other information present in returned fields, timestamps, and change history. The app also reads the issue identity and project identity.

## Purpose and destination

The app uses this information to prepare JSON evidence and a SHA-256 digest. The Forge resolver returns the result to the Jira issue panel for the requesting user to copy and save. The app does not send the evidence to an external application service, use it for advertising, or infer an approved safety determination from Jira fields.

## Storage and retention

The application does not persist evidence in Forge storage or an application database. The reviewed application code does not log evidence payloads. Jira and Forge operate on Atlassian infrastructure; Atlassian platform processing and operational records are governed by Atlassian's applicable terms and policies. Locally saved or copied exports are controlled by the person or organization that creates them. Uninstalling the app does not delete Jira records or copies users have saved.

## Access, correction, and deletion

Contact your Jira site administrator to manage access to, correct, or delete source Jira records. Manage locally saved exports under your organization's retention rules. For questions about this app, use the [project support tracker](https://github.com/SRAC-Project/srac-jira/issues). Do not include confidential Jira data, credentials, or personal information in public issues; request a suitable private contact method when needed.

## Permissions

The app declares `read:jira-work` to read issue evidence. Its export resolver makes read-only Jira requests as the requesting user. It does not create, edit, transition, comment on, or delete Jira records.

## Updates

Changes to this notice are recorded in this repository's version history. Consult the notice corresponding to the app release you use.
