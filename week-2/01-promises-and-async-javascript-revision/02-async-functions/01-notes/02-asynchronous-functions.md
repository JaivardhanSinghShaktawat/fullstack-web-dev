# Asynchronous

## What is Asynchronous means ?

- Asynchronous means things happen parallely at the same time.

- The heavier tasks like file reading, network call etc are done asynchronously.

- The JavaScript single main thread does'nt get stuck when async functions runs.

- Your JavaScript thread does'nt have access to everything immediately.

- As soon as async task is done, callbacks are called.

- Callbacks are used heavily in asynchronous functions.

- There are some tasks it needs to wait for like:

1. Reading a file: it is an async task because it takes some time to read the file.
2. Sending a network request: it is an async task because the request and response can take time.
3. A deliberate timeout

## Asynchronous Functions

- readFile(), setTimeout(), setInterval() are some asynchronous functions.

## Asynchronous Functions: Example 1

- The JavaScript thread won't wait for setTimeout().

```js
function onDone() {
  console.log("hi there");
}

setTimeout(onDone, 1000);

console.log("after setTimeout");

/*
Output: after setTimeout
hi there
*/
```

## Asynchronous Functions: Example 2

```js
function onDone() {
  console.log("hi there");
}

// asynchronous code.
setTimeout(onDone, 1000);

// synchronous code.
let ans = 0;
for (let i = 0; i < 100; i++) {
  ans = ans + i;
}

console.log(ans);

/*
Output: 4950
hi there
*/
```

## Asynchronous Functions: Example 3

```js
let a = 1;

console.log(a);

const fs = require("fs");

// reading a file asynchronously
fs.readFile("a.txt", "utf-8", function (err, data) {
  console.log("data read from the file is ", data);
});

let ans = 0;

// synchronous task
for (let i = 0; i < 100; i++) {
  ans = ans + i;
}

console.log(ans);

/*
Output: 1
4950
hi there from a.txt file
*/
```

## Asynchronous Functions: Example 4

```js
console.log("Hi!");

function onDone() {
  console.log("Click the button!");
}

setTimeout(onDone, 1000);

console.log("Hello World");

/*
Output: Hi!
Hello World
Click the button!
*/
```
