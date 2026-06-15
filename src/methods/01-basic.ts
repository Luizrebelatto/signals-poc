import { Signal } from "signal-polyfill";

import { effect } from "./effect";

const count = new Signal.State(0);

const double = new Signal.Computed(() => {
    console.log("computed double run");
    return count.get() * 2;
})

effect(() => {
    console.log("effect:", {
        count: count.get(),
        double: double.get()
    })
})

console.log("set count 1");
count.set(1);

console.log("set count 2");
count.set(2);