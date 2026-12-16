# Larder search: query rewriter

Shoppers type things like "gf pasta not rice" or "stuff for tacos". Before the query reaches the product index, this step asks a model for alternative queries the index is more likely to match (`prompts/rewrite_query.md`, settings in `config.yaml`). The original query and every rewrite are searched and the results merged.

## Operating constraints

- **Latency.** The storefront team's SLA for the whole search box is 700 ms at the 95th percentile, of which the rewrite step is allotted 400 ms. Past that the storefront skips the rewrites and searches the raw query, so a slow rewrite is a wasted one.
- **Cost.** The rewrite step has a budget of $0.40 per 1,000 searches (`config.yaml`, `budget`). Finance reviews it quarterly; we were asked not to come back before April.
- **Fan-out.** Every rewrite is one more query against the index. Search-infra sized the cluster for an average of at most 3.0 rewrites per search; we are at 2.4.

## Layout

- `prompts/rewrite_query.md`: the prompt
- `config.yaml`: model and limits
- `eval/`: offline eval, see `eval/README.md`
