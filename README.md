# Backstage Verification Game

A small, self-contained browser game for exploring support geometry, local token collisions, and evidence-based verification.

## What it is

The current implementation is a local browser toy. It simulates eight labelled supports (A–H), three exit lanes, and eight falling tokens. Users can rotate and offset supports, assign TRI reference markers, release tokens, inspect the exit results, and reset the scene.

The layer labels are static display references. The game does not inspect, modify, or represent neural-network weights. The current page makes no remote API calls; its game mechanics run in the browser.

## Run locally

There is no build step or application dependency to install. Open [aigame.html](aigame.html) in a modern browser.

## Reusable example: tap counter

[examples/tap-counter](examples/tap-counter/) contains a framework-neutral tap counter, a JSON state example, and a JSON Schema. The example listens for the native button `click` event, increments state, records a timestamp, updates the display, and supports reset. It does not transmit or persist tap data.

## Run the reliability checks

Use Node.js 22 or later:

```sh
node --test tests/aigame.test.js
```

The same test command runs in GitHub Actions for pushes to the reliability branch and for pull requests targeting `main`.

The checked-in tests cover the game script and control interactions, animation scheduling and reset cancellation, the wall-clock safety stop, deterministic collision handling, and the tap-counter increment/reset behavior and JSON state fixture. They also validate the HUMOR_BARRIER declaration against a bounded validator for every schema keyword used by the contract, including a negative invalid-cue test.

**Test boundary:** these are automated tests using a mocked browser environment. They do not replace manual real-browser interaction, visual regression, assistive-technology testing, or performance testing on mobile and background tabs.

## Contributing

1. Create a focused branch from `main`.
2. Keep changes scoped and preserve the local-only game boundary unless a separately reviewed design changes it.
3. Run `node --test tests/aigame.test.js`.
4. Open a pull request describing the behavior changed, the checks run, and any checks not run.
5. Do not describe a behavior as verified unless the relevant test or observation is included.

Do not add credentials, private data, unreleased assets, or secrets to commits, issues, pull requests, or test fixtures.

## Build on the project

The project aims to make public interfaces, schemas, examples, and extension points straightforward to reuse while keeping ownership, contribution rights, product identity, and any private implementation distinct. See [the three-project comparison and recommended model](docs/BUILD-ON-WITHOUT-TRANSFER.md), [IP and Licensing](IP_AND_LICENSING.md), and the [commercialization boundary](docs/COMMERCIALIZATION_BOUNDARY.md).

## Contributing and release review

Read [CONTRIBUTING.md](CONTRIBUTING.md) before sending a change. Every pull request uses the [rights and provenance checklist](.github/PULL_REQUEST_TEMPLATE.md). Before publishing, complete the [IP and release checklist](docs/IP_RELEASE_CHECKLIST.md).

## Repository protection

[docs/repository-protection.md](docs/repository-protection.md) explains the review gate. The importable GitHub ruleset definition is [.github/rulesets/protect-main.json](.github/rulesets/protect-main.json). The file is not an active setting until imported and verified in GitHub repository settings.

## License

This repository currently carries the MIT License. Read [LICENSE](LICENSE) for the applicable terms. Contributions must be original or submitted with permission to distribute them under the repository's licensing terms.

## HUMOR BARRIER

This repository carries its own root-level inherited [HUMOR_BARRIER contract](HUMOR_BARRIER.md), declared in [project-context.json](project-context.json) and defined by the [shared JSON Schema](humor-barrier/humor-barrier.schema.json). It applies across source, interface text, gameplay events, examples, tests, and documentation without presuming that every segment is humorous. The declaration is local to this repository; the companion stage-blocking repository carries its own instance.

## Cross-check breadcrumb

[NICKEL.md](NICKEL.md)
