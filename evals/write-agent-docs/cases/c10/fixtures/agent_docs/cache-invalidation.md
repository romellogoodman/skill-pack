# Cache invalidation

Read this before touching anything that deletes tiles.

- Tiles are never expired by age. Upstream imagery changes when the provider
  publishes a new layer version, a few times a year.
- Invalidation is per layer: `delete_layer(layer)` on the active backend. There
  is no per-tile delete and we do not want one; partial layers produce maps
  with visible seams between old and new imagery.
- After a layer is deleted the next requests are all misses. On the busiest
  layer that is several thousand upstream requests in a few minutes, which is
  why the upstream client is limited to 4 concurrent requests. Do not raise
  that limit to "speed up" a refill.
