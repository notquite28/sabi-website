# Sabi Agent reference

Source: https://arnavpanigrahi.com/posts/2026-05-27-building-sabi-agent/

## Project purpose

Sabi Agent is a small Rust coding-agent harness built to make agent behavior inspectable. The article frames it as a learning project and alpha/proof-of-concept, not as an open-source Claude Code clone. The core product idea is boring, visible machinery: loops, tools, sessions, approvals, diffs, provider calls, and clear frontend boundaries.

The name comes from `sabi` / `錆`, meaning rust in Japanese. The wabi-sabi motif supports the product story only when it reinforces imperfection, restraint, and visible seams.

## Architecture notes

- `sabi-agent/` is the active Rust crate.
- `desktop/` is an early Tauri shell over the same Rust library.
- `pi/` is the TypeScript reference submodule.
- Core logic lives behind `src/lib.rs`.
- `src/main.rs` is a thin CLI frontend.
- The desktop shell calls the Rust engine directly instead of reverse-engineering CLI output.
- Structured events separate the engine from UI rendering: assistant text, tool start/finish, diffs, file changes, approvals, and errors.

## Agent loop

The core loop is intentionally linear:

1. Add the user message.
2. Send messages and tool schemas to an OpenAI-compatible provider.
3. Receive assistant text and optional tool calls.
4. Execute requested tools.
5. Append tool results.
6. Repeat until no more tool calls are requested.

There is a hard cap of 30 tool rounds. System prompts are not persisted into session files; they are re-injected on resume, `/clear`, `/new`, and `/reload`.

## Supported features

- OpenAI-compatible chat completions.
- Project, user, and environment configuration.
- Built-in file and shell tools.
- Exa-backed web search.
- Append-only JSONL sessions.
- Slash commands.
- Skills system.
- Approval prompts.
- Small Tauri desktop shell.
- Project selection and autocomplete.
- Approval cards.
- Compact tool rows.
- Collapsible diffs.
- Thin CLI frontend.

## Deliberate omissions

Sabi deliberately avoids features that would obscure the harness or expand the first version into a platform:

- Branching session trees.
- Session compaction.
- OAuth / auth system.
- Extension runtime.
- Package installation.
- Prompt templates.
- Image support.
- RPC mode.
- SDK mode.
- Full TUI interface.
- Multi-agent orchestration.
- Sub-agent committees.

## Tools and safety

The static tool registry includes `read`, `write`, `edit`, `bash`, `ls`, `grep`, `find`, `web_search`, and `exa_search`. `grep` shells out to `rg`, `find` shells out to `fd`, diffs use `similar::TextDiff`, and skill discovery uses `ignore::WalkBuilder`.

Read-only tools run freely. `write`, `edit`, and `bash` require approval in interactive mode. `/fiwb` and `/yolo` bypass approvals for the current process only and reset after restart.

The `edit` tool intentionally rejects empty, no-op, missing, and duplicate snippets. This is part of the product philosophy: deterministic failure is better than vibes-based source surgery.

## Sessions and config

Sessions are append-only JSONL files under `~/.sabi/sessions/<workspace>/`. `--resume` loads the latest non-empty session whose stored `cwd` matches the current directory, preventing cross-repo context poisoning.

First-launch onboarding creates:

```text
~/.sabi/
  config.toml
  auth.toml
  sessions/
  history
```

Configuration precedence is:

1. Project config (`sabi.toml`).
2. User config (`~/.sabi/config.toml`).
3. Environment variables.
4. Defaults.

API keys live in `~/.sabi/auth.toml` with owner-only permissions on Unix.

## Website content direction

The portfolio site should use “Rusted Terminal Minimalism”: black terminal/editorial surfaces with copper and patina accents, visible harness seams, and dense but legible technical copy. Motion should feel like inspecting machinery, not like a generic SaaS landing page.

Primary message:

> Lean Rust agent harness. Small loop. Sharp tools. Human approval.

The website should emphasize:

- Inspectability over magic.
- Human approval for risky actions.
- Small, static tools over platform sprawl.
- JSONL sessions and diffs as audit trails.
- CLI-first trust, with a Tauri shell beginning to form.
- Pi as a philosophical reference, not something Sabi tries to fully clone.

Avoid presenting Sabi as a finished enterprise agent platform. Avoid letting the Japanese/wabi-sabi motif dominate the technical story.
