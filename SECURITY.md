# Security Policy

## Scope

This policy covers security issues in the source code and configuration maintained in this repository, including the browser-based verification game, its documentation and tests, and API code after that code is merged into the supported source line.

The API/metering implementation currently being reviewed on an unmerged branch is not part of `main` and should be treated as experimental. Do not assume that it is deployed, that its billing or rate-limit controls are active, or that it is suitable for production data until a reviewed version is merged and its deployment is independently confirmed.

## Supported source

The latest commit on `main` is the only source line currently designated for security maintenance. This project does not currently publish a versioned release-support matrix or a guaranteed security-response service level. Older commits, unmerged pull requests, forks, local builds, and preview deployments are not supported release lines.

Security reports about unreleased code are still welcome. Please identify the exact branch or commit so the maintainer can reproduce the issue against the correct source.

## Reporting a vulnerability

Please do not disclose suspected vulnerabilities in public issues, discussions, pull requests, screenshots, or social posts.

The preferred route is GitHub's **private vulnerability reporting** feature for this repository (Security / Advisories / Report a vulnerability), when that option is available.

If the private reporting option is not available, open a GitHub issue containing only a neutral request for a private security-reporting channel. Do not include exploit details, credentials, personal information, or a proof of concept in that public issue. The maintainer can then provide or enable an appropriate private route.

Please include, where practical:

- The affected component, file path, and branch or commit.
- The deployment or environment involved, if applicable.
- A concise description of the security impact.
- Reproduction steps and a minimal proof of concept that does not access other users' data or disrupt a service.
- Relevant request/response examples with all secrets, tokens, personal information, and private data removed.

Do not send live API keys, signing secrets, proxy secrets, client tokens, passwords, or unredacted production logs.

## Coordinated disclosure and testing

Please make a good-faith effort to avoid privacy violations, data modification or exfiltration, persistence, service degradation, denial of service, and tests against systems you do not own or have permission to assess. Stop testing and report promptly if you encounter data belonging to another person.

The maintainer will review reports, assess impact, and coordinate remediation and public disclosure where appropriate. Response and remediation timing will depend on severity, reproducibility, and maintainer capacity; no fixed response deadline is promised. Please allow time for a fix or mitigation to be prepared before public disclosure.

## Rewards

No security-research bounty or paid disclosure program is currently published.
