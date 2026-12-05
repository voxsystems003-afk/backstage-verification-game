#!/usr/bin/env python3
"""Create a read-only evidence report for a Git working tree.

Inspection uses Git read commands only. Optional --test commands are executed
only when explicitly supplied by the user, without a shell. They may have
their own side effects. This tool never fetches, stages, commits, pushes,
checks out branches, or deploys.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import shlex
import subprocess
import sys
import time
from pathlib import Path
from typing import Sequence


def git(root: Path, *args: str) -> subprocess.CompletedProcess[str]:
    return subprocess.run(["git", *args], cwd=root, text=True,
        stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=False)


def git_text(root: Path, *args: str) -> str:
    result = git(root, *args)
    return result.stdout.strip() if result.returncode == 0 else ""


def find_root(start: Path) -> Path:
    result = subprocess.run(["git", "rev-parse", "--show-toplevel"], cwd=start,
        text=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=False)
    if result.returncode != 0:
        raise RuntimeError("Run this tool from inside a Git repository.")
    return Path(result.stdout.strip()).resolve()


def valid_ref(root: Path, ref: str) -> bool:
    return git(root, "rev-parse", "--verify", "--quiet", f"{ref}^{{commit}}").returncode == 0


def get_base(root: Path, requested: str | None) -> str | None:
    if requested:
        if not valid_ref(root, requested):
            raise RuntimeError(f"Base ref '{requested}' is not available locally. No fetch was attempted.")
        return requested
    for candidate in ("origin/main", "main", "origin/master", "master"):
        if valid_ref(root, candidate):
            return candidate
    return None

def names(root: Path, *args: str) -> list[str]:
    value = git_text(root, *args)
    return value.splitlines() if value else []


def snapshot(root: Path) -> dict[str, object]:
    status = git_text(root, "status", "--short", "--branch", "--untracked-files=all")
    return {
        "branch": git_text(root, "symbolic-ref", "--short", "-q", "HEAD") or "(detached HEAD)",
        "head": git_text(root, "rev-parse", "HEAD") or "(unavailable)",
        "subject": git_text(root, "show", "-s", "--format=%s", "HEAD") or "(unavailable)",
        "date": git_text(root, "show", "-s", "--format=%cI", "HEAD") or "(unavailable)",
        "status": status or "(clean)",
        "staged": names(root, "diff", "--cached", "--name-status"),
        "unstaged": names(root, "diff", "--name-status"),
        "untracked": names(root, "ls-files", "--others", "--exclude-standard"),
    }


def check_path(root: Path, raw: str) -> tuple[str, bool, str]:
    supplied = Path(raw)
    if supplied.is_absolute():
        return raw, False, "absolute path refused"
    resolved = (root / supplied).resolve()
    try:
        resolved.relative_to(root)
    except ValueError:
        return raw, False, "path escapes repository"
    return raw, resolved.is_file(), "file" if resolved.is_file() else "not found"


def run_test(root: Path, command: str, timeout: int) -> dict[str, object]:
    try:
        argv = shlex.split(command, posix=(os.name != "nt"))
    except ValueError as exc:
        return {"command": command, "result": "invalid syntax", "detail": str(exc)}
    if not argv:
        return {"command": command, "result": "empty command"}
    started = time.monotonic()
    try:
        result = subprocess.run(argv, cwd=root, text=True, stdout=subprocess.PIPE,
            stderr=subprocess.PIPE, timeout=timeout, check=False)
        return {
            "command": command,
            "result": "passed" if result.returncode == 0 else "failed",
            "exit_code": result.returncode,
            "seconds": round(time.monotonic() - started, 2),
            "stdout_bytes": len(result.stdout.encode("utf-8", errors="replace")),
            "stderr_bytes": len(result.stderr.encode("utf-8", errors="replace")),
        }
    except subprocess.TimeoutExpired:
        return {"command": command, "result": "timed out", "timeout_seconds": timeout}
    except OSError as exc:
        return {"command": command, "result": "could not execute", "detail": str(exc)}


def inline(value: object) -> str:
    return "`" + json.dumps(str(value), ensure_ascii=False) + "`"


def snapshot_section(title: str, data: dict[str, object]) -> list[str]:
    out = [f"## {title}", "", f"- Branch: {inline(data['branch'])}",
        f"- HEAD: {inline(data['head'])}", f"- Commit date: {inline(data['date'])}",
        f"- Commit subject: {inline(data['subject'])}", "", "### Git status", "",
        "```text", str(data["status"]), "```", ""]
    for label, key in (("Staged changes", "staged"), ("Unstaged changes", "unstaged"), ("Untracked files", "untracked")):
        values = data[key]
        out.extend([f"### {label}", ""])
        out.extend(["```text", *values, "```", ""] if values else ["None.", ""])
    return out


def build_report(root: Path, base: str | None, before: dict[str, object],
    after: dict[str, object], tests: list[dict[str, object]],
    expected: list[tuple[str, bool, str]], whitespace: dict[str, str]) -> str:
    now = dt.datetime.now(dt.timezone.utc).replace(microsecond=0).isoformat()
    out = ["# Work Evidence Report", "", f"- Generated (UTC): {inline(now)}",
        f"- Repository: {inline(root)}", "- Tool: `work_evidence.py` (Python standard library)", "",
        *snapshot_section("Before optional tests", before), "## Committed branch changes", ""]
    if base:
        base_sha = git_text(root, "rev-parse", base)
        changed = names(root, "diff", "--name-status", f"{base}...HEAD")
        stat = git_text(root, "diff", "--stat", f"{base}...HEAD")
        out.extend([f"- Local comparison ref: {inline(base)}", f"- Ref SHA: {inline(base_sha)}",
            "- Local ref only; the tool does not fetch or confirm it is current.", ""])
        if changed:
            out.extend(["```text", *changed, "```", ""])
            if stat:
                out.extend(["```text", stat, "```", ""])
        else:
            out.extend(["No committed file changes relative to this local ref.", ""])
    else:
        out.extend(["No local main/master ref found. Pass `--base REF` to compare. No fetch was attempted.", ""])
    out.extend(["## Requested file checks", ""])
    out.extend([f"- {inline(path)} — **{'present' if exists else 'missing'}** ({detail})" for path, exists, detail in expected] or ["No expected-file list supplied."])
    out.extend(["", "## Whitespace checks", ""])
    out.extend([f"- {label}: **{result}**" for label, result in whitespace.items()])
    out.extend(["", "## Explicitly requested test commands", ""])
    if tests:
        for index, test in enumerate(tests, 1):
            out.extend([f"### Test {index}", "", f"- Command: {inline(test['command'])}", f"- Result: **{test['result']}**"])
            for key in ("exit_code", "seconds", "timeout_seconds", "stdout_bytes", "stderr_bytes", "detail"):
                if key in test:
                    out.append(f"- {key.replace('_', ' ').capitalize()}: {inline(test[key])}")
            out.append("")
        out.append("Only listed commands were run. Exit status does not establish that tests are comprehensive.")
    else:
        out.append("No tests were run. Supply one or more `--test` arguments to run explicit commands.")
    out.extend(["", *snapshot_section("After optional tests", after), "## Scope and limitations", "",
        "- Inspection uses Git read commands only; no fetch, checkout, stage, commit, push, deploy, or Git configuration change occurs.",
        "- Optional `--test` commands run only when explicitly supplied, without a shell; tests may have their own side effects.",
        "- Test output is not copied into the report; only command, exit status, elapsed time, and output byte counts are recorded.",
        "- This tool does not contact GitHub, verify PRs, confirm remote state, inspect CI, or prove a change has been pushed.",
        "- File contents and diffs are not embedded. Review source changes separately.",
        "- Local refs may be stale; `origin/main` is only as current as the last fetch performed outside this tool.", ""])
    return "\n".join(out)


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Create a Git evidence report; optionally run explicitly supplied tests.")
    parser.add_argument("--base", help="local comparison ref (default: origin/main, then main/master)")
    parser.add_argument("--expect", action="append", default=[], metavar="PATH", help="repository-relative file check; repeatable")
    parser.add_argument("--test", action="append", default=[], metavar="COMMAND", help="explicit test command; repeatable; no shell")
    parser.add_argument("--timeout", type=int, default=300, help="per-test timeout in seconds (default: 300)")
    parser.add_argument("--out", metavar="FILE", help="write report to FILE instead of stdout")
    args = parser.parse_args(argv)
    if args.timeout < 1:
        parser.error("--timeout must be at least 1 second")
    try:
        root = find_root(Path.cwd())
        base = get_base(root, args.base)
        before = snapshot(root)
        expected = [check_path(root, item) for item in args.expect]
        whitespace = {}
        for label, command in (("Unstaged diff", ("diff", "--check")), ("Staged diff", ("diff", "--cached", "--check"))):
            result = git(root, *command)
            whitespace[label] = "clean" if result.returncode == 0 and not result.stdout.strip() else "issues reported"
        tests = [run_test(root, command, args.timeout) for command in args.test]
        after = snapshot(root)
        report = build_report(root, base, before, after, tests, expected, whitespace)
        if args.out:
            output = Path(args.out)
            if not output.is_absolute():
                output = root / output
            output.parent.mkdir(parents=True, exist_ok=True)
            output.write_text(report, encoding="utf-8")
            print(f"Evidence report written to {output}")
        else:
            sys.stdout.write(report)
        return 0
    except (RuntimeError, OSError) as exc:
        print(f"work_evidence: {exc}", file=sys.stderr)
        return 2

if __name__ == "__main__":
    raise SystemExit(main())
