# Event system

`createEmitter()` returns an object with `on` and `emit`.

- `on(event, fn)` registers a listener. It takes no options.
- `emit(event, payload)` calls every listener for `event` synchronously, in
  registration order, before returning.

There is no `off()`; emitters are short-lived and dropped with their owner.
