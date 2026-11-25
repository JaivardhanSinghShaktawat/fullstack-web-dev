# Synchronous Functions

## What is Synchronous means ?

- Synchronous means things are happening one after the other.

- Synchronous functions runs in the JavaScript main thread.

```js
// Synchronous function that will run line by line.
function sum(a, b) {
  return a + b;
}

console.log(sum(1, 2)); // Output: 3
console.log(sum(1, 2)); // Output: 3
console.log(sum(1, 2)); // Output: 3
console.log(sum(1, 2)); // Output: 3
console.log(sum(1, 2)); // Output: 3
console.log(sum(1, 2)); // Output: 3
```
