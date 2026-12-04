# Agent-facing instruction audit

Audit baseline: `6a605cd12e691112cba6f7eb1454607a8db34e1b`.
The audit ran in an independent worktree after confirming a clean start, the
repository's open issues and overlapping worktree changes. At that time the
overlapping refactor task did not include this report's regression file.

## Inventory

The audit measured 40 tracked text files before and after the review:
204,590 bytes to 204,590 bytes. Each file's SHA-256 was unchanged; the baseline
commit is the original-text snapshot. The two direct instruction files total
17,183 bytes: root `AGENTS.md` is 15,308 bytes and `website/AGENTS.md` is
1,875 bytes. No tracked or unignored repository skill, Cursor rule or separate
architecture/specification directory was found. The architecture and
specification material that does exist is maintained as technical reference
documentation.

Local ignored evidence records each file's bytes and hashes, 71 direct-rule
units, and 440 reference-document blocks:

- `inventory.tsv` lists each tracked text file and its baseline and current
  size and SHA-256.
- `direct-rules.tsv` classifies the 71 rule units in the two `AGENTS.md`
  files as implementation restatement (R), mechanically enforceable (M), or
  requiring judgment (J). Mixed clauses retain a combined mark. M identifies a
  verifiable boundary, not necessarily an existing check.
- `reference-blocks.tsv` gives keyword-assisted provisional labels for 440
  technical-reference, historical-evidence and compliance blocks. Those labels
  still require source and context review. User guides and release records are
  measured per file and treated as reference material, without block-level
  labels.

Restatement candidates include the file-path index, build-output locations and
descriptions of existing tests. Their independent checks are the source tree,
generated artifacts and regression tests. Security, authorization, compliance,
licensing and maintenance requirements remain protected.

## Mechanical regression

The repository had no open issue. The audit read PR #57, commit `0593eef`
and the adjacent Vitest suite. That fix replaced the query-history label with a
close icon and kept an accessible name, but the suite had no direct assertion
for the close control. This change adds a regression for the visible `×`, its
accessible name, dialog closure, focus restoration, absence of a draft restore
and no extra IPC request.

The same new test was run in a disposable copy with the query-history module
from the parent of #57. It failed at the expected assertion because the old
button still read "Close query library". The current module passes all nine
query-library tests. The application behavior is unchanged.

## Verification and remaining limits

The complete frontend suite passed 132 tests, the frontend build passed, and
the changed test passed Prettier, ESLint and `git diff --check`. The website
build tests passed 41 tests; the following smoke check could not run because
the sandbox forbids listening on `127.0.0.1`, so it is not reported as passing.
Three of 57 script tests errored because the Sparkle signing tool and Swift
verification environment were unavailable. Repository-wide lint passed the
available checks but could not run Ruff, ShellCheck, Revive or the pinned CMake
build environment. A generic Go test was not substituted for the release-build
verification described in `AGENTS.md`.

This change is limited to a test. It does not alter production code, network
access, permissions, persistence or logging. The test uses synthetic DOM state
and mocked IPC, not real user data.

## Blind evaluation

A preregistration covering two representative tasks, a 10-point rubric,
independent stress cases, randomized labels and the two-point retention rule
was prepared. Sub-agent parent-thread inheritance can be disabled, but the host
could not demonstrate that global and host instruction injection were fully
disabled or provide a complete record of the files each run opened. Without
those isolation guarantees, the audit did not create the three conditions,
produce nine independent runs, or collect independent-judge scores.

Blind evaluation is therefore **0 of 9 runs**, with no scores. No candidate
text was deleted based on unverified group results, and no group-level result
is treated as evidence about an individual paragraph. Safety, authorization,
compliance and maintenance-required text was not removed.
