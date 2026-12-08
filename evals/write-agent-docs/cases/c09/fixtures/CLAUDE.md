# tidytree

`tidytree` lints a directory tree against the layout rules in `tidytree.toml`
(kebab-case names, file size limit, nesting depth). It runs in CI on our docs
and assets repos.

## Stack

Rust 2021, clap for the CLI, walkdir for traversal, serde + toml for config.

## Layout

- `src/main.rs` - CLI definition and the check loop
- `src/walker.rs` - walks the tree and produces `Entry` values
- `src/config/` - config loading lives here
- `src/rules/` - one file per rule, registered in `mod.rs`
- `tests/cli.rs` - end-to-end tests that run the binary

## Commands

- `just test` - run all tests
- `just lint` - clippy with warnings as errors
- `just bench` - run the benchmarks; do this before and after touching the walker

## Code style

- Indent with 4 spaces.
- Keep lines under 100 columns.
- Use snake_case for functions and variables, CamelCase for types.
- Put `use` statements for std first, then external crates, then `crate::`.
- Always put a trailing comma on the last field of a multi-line struct.

## Writing a rule

Every rule implements the `Rule` trait:

```rust
pub trait Rule {
    fn name(&self) -> &'static str;
    fn check(&self, path: &Path) -> bool;
}
```

`check` returns `true` when the path passes. Add the new file under
`src/rules/` and register it in `from_settings`.

## Release process

1. Make sure `main` is green.
2. Bump `version` in `Cargo.toml`.
3. Run `cargo build --release` so `Cargo.lock` picks up the new version.
4. Add a section to `CHANGELOG.md` with the date and the user-visible changes.
5. Commit as `release: vX.Y.Z`.
6. Tag: `git tag vX.Y.Z && git push origin main --tags`.
7. The `release` GitHub workflow builds binaries for Linux and macOS and
   attaches them to the GitHub release. Wait for it to finish.
8. Edit the GitHub release notes: paste the changelog section.
9. Bump the pinned version in the docs repo's CI config and in the assets
   repo's CI config, and open a PR in each.
10. Post in #tooling that the release is out.
11. If the workflow fails on the macOS job, re-run it once; the runner is
    flaky. If it fails twice, delete the tag and start over.

## Notes

- When you work on issue #212 again, remember the Windows path separator
  problem is around line 88 of `walker.rs`.
- A missing config file is not an error; defaults apply.
