# Protecting the main branch

This directory contains a GitHub repository ruleset definition that can be imported into this repository.

## Ruleset file

[protect-main.json](../.github/rulesets/protect-main.json)

The definition targets only `refs/heads/main` and requests:

- Pull requests for changes to `main`; squash merges only.
- One approving review, with stale approvals dismissed when new reviewable commits are pushed.
- Approval of the most recent push by someone other than the pusher.
- Resolution of all pull-request review conversations.
- The `Browser-script and interaction regression checks` GitHub Actions check, from the GitHub Actions integration, with the branch required to be up to date.
- No force pushes and no branch deletion.
- No configured bypass actors.

## Import and verify

The JSON file is a **configuration artifact, not an active GitHub setting merely because it is committed**.

To activate it, use GitHub repository settings:

1. Open **Settings → Rules → Rulesets**.
2. Select **New ruleset → Import a ruleset**.
3. Select `.github/rulesets/protect-main.json`.
4. Review the imported rules and confirm **Create**.
5. Re-open the Rulesets page and verify the ruleset is **Active**, targets only `main`, and lists the required status check.
6. Confirm that a pull request to `main` is blocked when the required check is absent or failing.

The required check name is bound to the observed GitHub Actions integration ID `15368`. If the workflow job is renamed or moved to another Actions integration, update the ruleset and verify the new check before relying on it.

## Operational trade-off

One approval and no bypass actors is intentionally strict. A contributor needs an eligible reviewer other than themselves. Repository administrators retain the ability to edit or remove repository settings, but the ruleset does not grant an actor a routine bypass path.
