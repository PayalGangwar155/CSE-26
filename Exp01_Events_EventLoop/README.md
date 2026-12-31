# Experiment 1: Events and Event Loop
Run:
    node 1_custom_emitter.js
    node 2_dom_like_events.js
    node 3_event_loop.js

Order: synchronous code -> process.nextTick -> Promises -> event loop phases.
In the main script, the order of setTimeout(0) and setImmediate is not guaranteed.
Inside an I/O callback, setImmediate always runs first.
