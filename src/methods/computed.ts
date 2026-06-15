import { Signal } from "signal-polyfill";

const price = new Signal.State(100);
const quantity = new Signal.State(2);

const total = new Signal.Computed(() => {
    console.log("Running multiplication")
    return price.get() * quantity.get()
})

console.log("Nothing")

price.set(220);
quantity.set(3)

console.log("read:", total.get());
console.log("read again:", total.get());