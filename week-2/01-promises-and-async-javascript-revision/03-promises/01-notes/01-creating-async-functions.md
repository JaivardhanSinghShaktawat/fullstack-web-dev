# Creating Async Functions

## How would you create your own async functions ?

## Example 1: Using Callbacks

- By wrapping the async functions inside another function.

```js
/*
Function that accepts a callback, that reads the file content and adds Copyright 2026
at the end of the file.
*/
const fs = require("fs");

// It will read the file and write something to the file.
function putCopyrightToFile(callbackFn) {
  fs.readFile("a.txt", "utf-8", function (err1, data) {
    let newData = `${data}\nCopyright 2026`;
    fs.writeFile("a.txt", newData, function (err2) {
      callbackFn();
    });
  });
}

function onDone() {
  console.log("Copyright written!");
}

putCopyrightToFile(onDone);
```

## Example 2

- This approach uses a callback.You have created a function where other people can send a callback.This is good, but could lead to callback hell.

```js
// Custom async function.
function myOwnSetTimeout(callbackFn, duration) {
  setTimeout(callbackFn, duration);
}

myOwnSetTimeout(function () {
  console.log("hi there");
}, 1000);

/*
Output: hi there
*/
```

## What is Callback Hell ?

- Calling async function inside another async functions is called callback hell.It makes the code difficult to understand.

- It creates a V shape.

- Callbacks leads to unnecessary indentation.This is called callback hell.

```js
// function that logs something after 1 second and then waits for 2 seconds to log another thing.
setTimeout(function () {
  console.log("hi there");
  setTimeout(() => {
    console.log("inside the second one");
  }, 2000);
  setT;
}, 1000);
```

```js
// Callback Hell
setTimeout(function () {
  console.log("hi there");
  setTimeout(function () {
    console.log("inside the second one");
    setTimeout(function () {
      console.log("inside the third one");
      setTimeout(function () {
        console.log("inside the fourth one");
      }, 4000);
    }, 3000);
  }, 2000);
}, 1000);

/*
Output: hi there 
inside the second one
inside the third one
inside the fourth one
*/
```
