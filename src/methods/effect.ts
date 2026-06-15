import { Signal } from "signal-polyfill";

type Cleanup = void | (() => void)

let needsEnqueue = true;

const watcher = new Signal.subtle.Watcher(() => {
    if (needsEnqueue) {
        needsEnqueue = false
        queueMicrotask(processPending)
    }
})

function processPending() {
    needsEnqueue = true;

    for (const signal of watcher.getPending()) {
        signal.get();
    }

    watcher.watch();
}

export function effect(callback: () => Cleanup) {
    let cleanup: Cleanup;

    const computed = new Signal.Computed(() => {
        if (typeof cleanup === "function") {
            cleanup();
        }

        cleanup = callback();
    })

    watcher.watch(computed)
    computed.get()

    return () => {
        watcher.unwatch(computed)

        if (typeof cleanup === "function") {
            cleanup()
        }

        cleanup = undefined;
    }
}