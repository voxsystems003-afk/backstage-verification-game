# Commercialization boundary

**Goal:** keep independent development friction-light while preserving legitimate ways to earn revenue from services and private product work later.

## Public versus private

| Publish for developers | Keep under controlled access |
|---|---|
| Versioned schemas and interface definitions | Production credentials and signing keys |
| Example messages, fixtures, and test vectors | Customer data and private logs |
| SDKs, client examples, adapters, and extension points | Private deployment controls and operational secrets |
| Conformance tests and compatibility guidance | Unreleased proprietary implementation |
| Contribution and release procedures | Confidential datasets or third-party material not licensed for redistribution |

A private component must not be required merely to understand or implement the public interface. Secret values must never be used as examples.

## Commercial options

The following are possible business models, not promises of existing features or availability:

- Hosted execution with operational reliability, backups, monitoring, and maintenance.
- Enterprise deployment and integration work.
- Paid support, training, migration, and maintenance commitments.
- Optional conformance testing or certification, with published neutral criteria and separate rules for any certification mark.
- Private enterprise functionality that is genuinely separate from the public MIT-licensed code.

A fee should correspond to a service, commitment, or separately licensed asset. Do not charge for permission that the existing MIT license has already granted to published code.

## Protecting the boundary

1. Keep the public contract and private implementation in distinct directories or repositories.
2. Do not put secrets, private customer material, deployment credentials, or unreleased proprietary assets in public commits, branches, issues, or pull requests.
3. Record the license and source for new code, dependencies, documentation, and assets.
4. Review brand use separately from code licensing. Permit factual compatibility descriptions; prevent confusing claims of official status or endorsement.
5. Publish service terms, pricing, privacy terms, and support commitments separately before offering a paid service.
6. Run the [IP and release checklist](IP_RELEASE_CHECKLIST.md) before a release.

## Current MIT boundary

This repository's current root license is MIT. It cannot be quietly narrowed for copies already distributed under that license. The project can keep unreleased assets private, build a hosted service, and separately license material it owns and has not already granted under incompatible terms. It cannot claim exclusive rights in contributions from others without an express rights grant.

For the policy and project examples, see [Build on the work without taking ownership of it](BUILD-ON-WITHOUT-TRANSFER.md).
