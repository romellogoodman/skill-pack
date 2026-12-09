# ledgerline

Ruby gem that parses plain-text double-entry ledger files and checks that every transaction balances. Ships a `ledgerline` CLI (`exe/ledgerline`).

## Map

- `lib/ledgerline.rb` - entry point; `Ledgerline.load(path)`
- `lib/ledgerline/parser.rb` - turns lexer tokens into `Transaction` / `Posting` structs
- `lib/ledgerline/balance.rb` - fills in one elided amount per transaction and checks each commodity sums to zero
- `lib/ledgerline/generated/lexer.rb` - generated from `grammar/ledger.rl`
- `spec/` - RSpec; sample ledgers in `spec/fixtures/`

## Verify

`bundle exec rake` runs the specs and Standard (lint). Both must pass before a change is done.
Single file: `bundle exec rspec spec/balance_spec.rb`.

## Rules

- Never edit `lib/ledgerline/generated/`. Change `grammar/ledger.rl` and run `bundle exec rake grammar` (needs `ragel`).
- Money is `BigDecimal`, never `Float`.
- To cut a release, use the `/release` command (`.claude/commands/release.md`). Don't push tags yourself.
