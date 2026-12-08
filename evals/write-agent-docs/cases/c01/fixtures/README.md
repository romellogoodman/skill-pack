# mdlinkcheck

A small command-line tool that finds broken links in Markdown files. It was
written for documentation repos where a renamed file quietly breaks a dozen
relative links and nobody notices until a reader complains.

    npm install -g mdlinkcheck
    mdlinkcheck docs/ README.md

It checks two kinds of link:

- **Relative links** (`[guide](../guide.md#setup)`): the target file must
  exist, and if there is a `#fragment` a heading with that slug must exist in
  the target.
- **External links** (`https://...`): skipped by default. Pass `--external`
  to send a HEAD request to each one and report anything that is not 2xx/3xx.

Exit code is 0 when every link resolves, 1 when at least one is broken, and 2
on a usage error.

## Options

    --external        also check http(s) links
    --ignore <glob>   skip files matching the glob (repeatable)
    --json            print results as JSON instead of text

## Development

    npm install
    npm test
    npm run build
