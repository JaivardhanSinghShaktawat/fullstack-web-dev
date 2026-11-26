# JavaScript Architecture

- There are four main things in JavaScript architecture:

1. Call stack
2. Web api
3. Callback queue
4. Event loop

## Call Stack

- All the synchronous code runs in call stack.

```js
// This function will run in call stack.
function main() {
  let a = 0;

  for (let i = 1; i <= 10; i++) {
    a = a + i;
  }

  console.log(a);
}

main();

/*
Output: 55
*/
```

## Web API

- Web api's are api's or functions provided by the browser.

- They are not part of the vanilla JavaScript.

- Ex: setTimeout(), setInterval() etc.

## Callback Queue

- Callback queue stores the pending callback of async functions.

## Event Loop

- It moves the callbacks from the callback queue to the call stack when call stack is empty.

## Asynchronous Functions: Example 1

```js
console.log("hi");

function onDone() {
  console.log("hi there from inside");
}

setTimeout(onDone, 5000);

let a = 0;
for (let i = 0; i <= 10; i++) {
  a = a + i;
}

console.log("After");

/*
Output: hi
After
hi there from inside
*/
```

## Asynchronous Functions: Example 2 (readFile() Function)

1. readFileSync() reads the file synchronously.
2. readFile() reads the file asynchronously.

- readFile(pathOfFile,encoding,callbackFn);

- encoding means how to read the file data.

- callback function accepts two arguments i.e error and data.

- readFile() runs in the nodejs background.Once it reads the file than it calls the
  callback function and pass the read data to it.The callback function is then
  executed.

```js
// reading a file asynchronously.
const fs = require("fs");

fs.readFile("a.txt", "utf-8", function (err, data) {
  console.log(err);
  console.log(data);
});

console.log("done");

/*
done
null
hi there from the a.txt file
*/
```

## Asynchronous Functions: 3 (Nesting Async Functions)

```js
// Nesting async functions.
console.log("hi");

setTimeout(function () {
  console.log("hi there from inside");
  setTimeout(function () {
    console.log("hi there from nested setTimeout");
  }, 10000);
}, 5000);

let a = 0;
for (let i = 0; i < 10; i++) {
  a = a + i;
}

console.log("after");

/*
hi
after 
hi there from inside 
hi there from nested setTimeout
*/
```
