#!/usr/bin/env bash
set -euo pipefail

usage() {
  printf 'Usage: bash scripts/verified-agent-handoff.sh [constraints-file] [tasks-file]\n' >&2
  printf 'Paths may be absolute or relative to the repository root.\n' >&2
}

if (( $# > 2 )); then
  usage
  exit 2
fi

SCRIPT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
REPO_ROOT="$(git -C "$SCRIPT_DIR/.." rev-parse --show-toplevel 2>/dev/null)" || {
  printf 'Error: could not locate the Git repository for this script.\n' >&2
  exit 2
}

constraints_arg="ROBOT_MODE_CONSTRAINTS.md"
tasks_arg="ANTIGRAVITY_TASKS.md"
if (( $# >= 1 )); then constraints_arg=$1; fi
if (( $# == 2 )); then tasks_arg=$2; fi

resolve_path() {
  case "$1" in
    /*) printf '%s\n' "$1" ;;
    *)  printf '%s/%s\n' "$REPO_ROOT" "$1" ;;
  esac
}

constraints_file="$(resolve_path "$constraints_arg")"
tasks_file="$(resolve_path "$tasks_arg")"
agents_file="$REPO_ROOT/AGENTS.md"

for input_file in "$constraints_file" "$tasks_file"; do
  if [[ ! -f "$input_file" || ! -r "$input_file" ]]; then
    printf 'Error: required readable input file not found: %s\n' "$input_file" >&2
    printf 'Pass the file paths as arguments or create the default files in the repository root.\n' >&2
    exit 2
  fi
done

branch="$(git -C "$REPO_ROOT" branch --show-current)"
if [[ -z "$branch" ]]; then branch="(detached HEAD)"; fi
head_commit="$(git -C "$REPO_ROOT" rev-parse HEAD 2>/dev/null || printf '(no commit yet)')"

printf '%s\n' \
  'SYSTEM INSTRUCTION: You are a local SLM. You cannot run tools. Adopt these constraints:' \
  ''
cat -- "$constraints_file"

printf '\n\n=== PROJECT OPERATING NOTES (AGENTS.md) ===\n'
if [[ -f "$agents_file" && -r "$agents_file" ]]; then
  cat -- "$agents_file"
else
  printf '%s\n' 'No root AGENTS.md found; no additional project operating note supplied.'
fi

printf '\n\n=== VERIFIED REPOSITORY SNAPSHOT ===\n'
printf 'Repository: %s\n' "$REPO_ROOT"
printf 'Branch: %s\n' "$branch"
printf 'HEAD: %s\n' "$head_commit"

printf '\n=== GIT STATUS (including untracked paths) ===\n'
git -C "$REPO_ROOT" status --short --branch --untracked-files=all

printf '\n=== STAGED DIFF ===\n'
git -C "$REPO_ROOT" diff --cached --no-ext-diff --no-color --no-textconv --

printf '\n=== UNSTAGED TRACKED DIFF ===\n'
git -C "$REPO_ROOT" diff --no-ext-diff --no-color --no-textconv --

printf '\nNOTE: Git status lists untracked paths, but their contents are not included above. The explicitly selected instruction files and root AGENTS.md are included above.'

printf '\n\n=== TASKS ===\n'
cat -- "$tasks_file"

printf '\n\n=== IMPLEMENTATION INSTRUCTION ===\n'
printf '%s\n' \
  'Implement the remaining tasks based only on the constraints, project operating notes, task list, and verified repository snapshot above.' \
  'Do not invent files, repository state, test results, or completed changes.' \
  'This prompt does not provide tool execution; do not claim to have run commands or tests.' \
  'If required evidence is missing, identify exactly what is missing instead of guessing.' \
  'If every listed task is complete, output exactly: ALL_TASKS_COMPLETE.'
