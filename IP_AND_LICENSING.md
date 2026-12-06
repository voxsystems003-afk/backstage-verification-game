# IP and licensing policy

This file summarizes the project's current licensing position and the process for handling future material. It is a project policy, not legal advice.

## Current position

The repository's root [MIT License](LICENSE) is the controlling public license for existing files covered by it. The project must honor the permissions already granted to recipients. This policy does not retroactively narrow that license.

MIT is permissive: it allows use, copying, modification, distribution, sublicensing, and sale, subject to its conditions. It does not transfer copyright ownership from a contributor to the project. It also does not itself grant trademark rights.

## File and asset classification

Before publishing a new file, classify it:

| Class | Examples | Publication rule |
|---|---|---|
| Public contract | API descriptions, JSON schemas, protocol definitions | Publish with explicit license and version |
| Public example | Sample code, fixtures, SDK snippets | Publish only with source/rights confirmed and explicit license |
| Public project code | Runtime, tests, tooling | Follow root MIT unless an approved per-directory license says otherwise |
| Documentation | Guides, diagrams, training material | Record the intended license; do not assume third-party images/text are reusable |
| Brand asset | Product name, logo, visual identity | Govern separately; do not imply a trademark registration without verifying it |
| Private product asset | Non-public implementation, secret configuration, internal algorithms | Keep out of public repositories unless an explicit publication decision is approved |
| Third-party asset | Dependencies, fonts, icons, datasets, copied snippets | Preserve notices and satisfy the original license; do not publish without redistribution rights |

A file's actual license notice and repository history matter. A classification table does not override a license already attached to a published file.

## Contribution terms in this repository

The current model is inbound = outbound under the repository's MIT license:

- Contributors retain copyright in their own contributions.
- Contributors must have created the material or have permission to submit it under MIT.
- Contributions accepted into the repository are made available under MIT unless a separately reviewed license notice says otherwise.
- No copyright assignment or CLA is currently required or implied.
- A DCO-style sign-off or pull-request declaration can document provenance, but does not give the project exclusive ownership or additional relicensing rights.

See [CONTRIBUTING.md](../CONTRIBUTING.md) and the [pull-request template](../.github/PULL_REQUEST_TEMPLATE.md).

## Do not use a public contribution to claim exclusive rights later

If a future commercial plan requires dual licensing, proprietary relicensing, or ownership consolidation, pause that contribution path first. Obtain legal review and an express CLA or assignment that provides the specific additional rights needed. Do not infer those rights from an ordinary pull request, a DCO sign-off, or project affiliation.

A new CLA can only address rights that the signer is authorized to grant. It does not automatically capture rights from prior contributors who have not agreed to it.

## Release gate

Before any public release, complete [the IP and release checklist](docs/IP_RELEASE_CHECKLIST.md). This is a required project routine, not a claim that an automated scanner can prove ownership.

