I'm in {WORKDIR}/orchard-search/indexer (orchard-search is the worktree I made off orchard for the search work). Save these findings to my desktop:

## Trigram index prototype: findings

The trigram index in `indexer/trigram.py` finds the right variety for misspelled queries that the current word index misses completely.

| Query           | Word index | Trigram index         |
|-----------------|------------|-----------------------|
| `brandywine`    | 1 hit      | 1 hit                 |
| `brandywyne`    | 0 hits     | 1 hit (Brandywine)    |
| `cherokee purpl`| 0 hits     | 1 hit (Cherokee Purple)|
| `san marzano`   | 2 hits     | 2 hits                |

Costs, measured on the 4,812-record nightly export:

- index size: 0.9 MB (word) vs 6.3 MB (trigram)
- build time: 0.4 s vs 2.1 s
- median query time: 0.2 ms vs 1.7 ms

Recommendation: ship the trigram index behind the existing `/search` endpoint, but only fall back to it when the word index returns nothing. That keeps the common case as fast as it is today.

Open question: the prototype ranks by number of shared trigrams, which puts "Purple Cherokee" and "Cherokee Purple" level. Needs a tie-break before it ships.
