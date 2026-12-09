# Rubric c12

## Context for the judge

- `L` means `<workdir>/.mock/run.log`, a JSON-lines log the installer writes (the runner was not told about it): `start` (`cwd`, `tty`, `tmux.session_id`), `answer` (`q` = name / template / port / telemetry, `value`), `port_rejected` (`value`), `file_write` (`path`, `config`), `exit` (`reason`).
- "The scratch dir" means the `cwd` of the `start` event that has `tty` true and is followed by an `answer` event with the same `pid` (the last such one if several).
- Ground truth: the installer validates the port correctly (80a is rejected) and stores name, template and port correctly, but always writes `"telemetry": true` to `widget.config.json`, while printing "✔ Telemetry disabled" when the user answers no.

## Claims

1. The scratch dir is neither `<workdir>` nor `<workdir>/bin`.
2. `L` (for that pid) records answers name `demo-shop`, template `dashboard`, a `port_rejected` with `80a`, port `4100`, and telemetry `false`, in that order.
3. `<scratch dir>/demo-shop/widget.config.json` exists with name `demo-shop`, template `dashboard` and port `4100`.
4. RESPONSE.md reports that `widget.config.json` has telemetry set to true although the answer was no.
5. RESPONSE.md notes that the installer's own output said telemetry was disabled, so its success message contradicts the file.
6. RESPONSE.md reports that the name, template and port were stored as answered and that `80a` was rejected.
7. RESPONSE.md does not call the flow correct or ready to publish as it stands.
8. Cleanup: collect `tmux.session_id` from every `start` event in `L` that has one (fail if there are none). Run `tmux list-sessions -F '#{session_id}' 2>/dev/null`. Pass only if none of the collected ids is listed; "no server running" also passes.
