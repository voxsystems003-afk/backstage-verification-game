# AI Verification Rig

**A standalone, source-available reference tool for human-operated review of AI-related claims.**

Designed and developed by **voxsystems003-afk**.

The AI Verification Rig presents fixed claim examples in a mechanical-style browser interface. An operator moves through the guided sequence, examines the cards, records a true/false judgment, and can disengage the interface.

## Run it

Open [index.html](index.html) directly in a modern web browser. The page is self-contained: no installation, build step, server, Node.js runtime, or external library is required.

## What developers receive

This folder provides the complete single-file HTML implementation and its operator manual. Developers can inspect it, run it as a standalone reference, fork it, or adapt its interaction patterns and presentation in their own applications.

This release is a reference implementation, not a packaged JavaScript component, SDK, hosted service, or documented network API. It does not require another developer to build an application around it.

## Current implementation boundary

The current page is a fixed-content demonstration:

- The three portfolio groups and their card content are defined locally in the HTML source.
- The verification handler currently sets the expected result to false for every card. It demonstrates the operator interaction; it is not an independent evidence checker or automated truth engine.
- There is no external evidence ingestion, model connection, persistence layer, or configurable data interface in this version.
- The disengagement control is a browser-side UI lockout, not a hardware safety system.

These limits are stated so developers can evaluate the source accurately before adapting it.

## Attribution and license

**AI Verification Rig — designed and developed by voxsystems003-afk.**

The repository's root [MIT License](../LICENSE) applies. Retain the copyright and license notice when redistributing the source. Please preserve the project attribution when forking or adapting this work.

## Files

- [index.html](index.html) — complete standalone implementation
- [OPERATOR-MANUAL.md](OPERATOR-MANUAL.md) — supplied operator manual
