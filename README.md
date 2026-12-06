# Backstage Verification Game

A small, self-contained browser game for exploring support geometry, local token collisions, and evidence-based verification.

## What it is

The current implementation is a local browser toy. It simulates eight labelled supports (A–H), three exit lanes, and eight falling tokens. Users can rotate and offset supports, assign TRI reference markers, release tokens, inspect the exit results, and reset the scene.

The layer labels are static display references. The game does not inspect, modify, or represent neural-network weights. The current page makes no remote API calls; its game mechanics run in the browser.

## Run locally

There is no build step or application dependency to install. Open [aigame.html](aigame.html) in a modern browser.

## Run the reliability checks

Use Node.js 22 or later:

```sh
node --test tests/aigame.test.js
```

The same test command runs in GitHub Actions for pushes to the reliability branch and for pull requests targeting `main`.

The checked-in tests cover script parsing, absence of network-call primitives in the game script, initial state, support movement, TRI selection, token release, single-instance animation scheduling, reset cancellation, the 45-second wall-clock stop, and repeatable exact-overlap collision handling.

**Test boundary:** these are automated tests using a mocked browser environment. They do not replace manual real-browser interaction, visual regression, assistive-technology testing, or performance testing on mobile and background tabs.

## Contributing

1. Create a focused branch from `main`.
2. Keep changes scoped and preserve the local-only game boundary unless a separately reviewed design changes it.
3. Run `node --test tests/aigame.test.js`.
4. Open a pull request describing the behavior changed, the checks run, and any checks not run.
5. Do not describe a behavior as verified unless the relevant test or observation is included.

Do not add credentials, private data, unreleased assets, or secrets to commits, issues, pull requests, or test fixtures.

## License

This repository currently carries the MIT License. Read [LICENSE](LICENSE) for the applicable terms. Contributions must be original or submitted with permission to distribute them under the repository's licensing terms.

## Cross-check breadcrumb

[NICKEL.md](NICKEL.md)
