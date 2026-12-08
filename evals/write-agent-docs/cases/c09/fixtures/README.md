# tidytree

`tidytree` walks a directory and reports files that break the layout rules in
`tidytree.toml`: names that are not kebab-case, files over a size limit,
directories nested too deep. We run it in CI on the docs and assets repos so
they stay navigable.

    tidytree check path/to/repo
    tidytree check --config other.toml path/to/repo
