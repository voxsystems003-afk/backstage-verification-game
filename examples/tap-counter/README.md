# Tap counter example

A framework-free, embeddable starting point for registering tap/click input and updating a counter.

## Run

Open [index.html](index.html) in a browser. No build step, package installation, storage, or network access is required.

## Event and state behavior

- The `click` event handles mouse clicks, touch taps, and keyboard activation of the native button.
- Each accepted event increments `state.current_count` and records an ISO 8601 timestamp.
- The UI is rendered from state after each accepted event.
- `max_allowed_taps: null` means no configured limit. A numeric limit is enforced by the handler and reflected by the button's disabled state.
- Reset sets the count to zero and clears the last-tap timestamp.
- `is_active` gates event acceptance.

The example keeps state in memory only. It does not send telemetry or persist a tap history.

## JSON model

- [state.example.json](state.example.json) is an example instance.
- [state.schema.json](state.schema.json) validates the component state and its declared event actions.

The HTML example is intentionally framework-neutral. React, SwiftUI, and Android Compose implementations can preserve the same state transitions while using their native event/state mechanisms.
