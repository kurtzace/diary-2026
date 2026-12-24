# Agent guidance for shell scripts

Use this guide for Bash, POSIX shell, and similar scripts. Follow the declared interpreter and portability target in the project.

## Work safely

- Read the shebang, callers, and supported operating systems before changing a script. Preserve its command-line contract and exit behavior.
- Quote variable expansions and use arrays for command arguments in Bash. Avoid constructing commands with `eval`.
- Validate required arguments and environment variables early, and print concise usage or actionable errors to standard error.
- Use temporary files safely and clean them up with traps. Avoid predictable shared temp paths.
- Treat filenames and external output as untrusted. Handle spaces, newlines, and leading dashes safely where inputs can contain them.
- Never print credentials or place secrets in command-line arguments, logs, or committed fixtures.

## Shell practices

- Use `set -euo pipefail` only when compatible with the script's control flow; understand how pipelines and expected nonzero statuses behave.
- Prefer explicit checks and clear branches over dense one-liners. Send diagnostics to stderr and machine-readable results to stdout.
- Use `command -- args` or `--` where supported to prevent options from being interpreted as user input.
- Make scripts idempotent when they may be retried. Avoid destructive commands without explicit target checks.
- Declare portability assumptions and avoid nonstandard utilities when a POSIX implementation is expected.

## Verification

- Run the project's shell linter and syntax check where available.
- Exercise success, missing-argument, invalid-input, and command-failure paths using temporary test data.
- Review quoting, exit codes, cleanup, and destructive operations before finishing.

