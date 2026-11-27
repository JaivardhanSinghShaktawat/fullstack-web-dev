# Promises

## What are Promises ?

- Promises are just syntactical sugar.

- They make things slightly cleaner.

- Promise is just a class in JavaScript.

- Promises are

a. Just syntactical sugar
b. Just a more readable way to write async functions

- Can you write JavaScript without them ? Yes - Just use callbacks

## How to create Promise ?

- We create a promise object and pass a function inside the Promise().

- The function that we pass accepts resolve as the first argument and reject as the second argument.

- It is must to pass the function with resolve as first argument inside the Promise.

```js
// defining a promsified async function.
function promsifiedMyOwnSetTimeout(duration) {
  let p = new Promise(function (resolve) {
    // after 1 second resolve
    setTimeout(function () {
      resolve();
    }, duration);
  });

  return p;
}

// calling the promsified function.
promsifiedMyOwnSetTimeout(1000).then(function () {
  console.log("log the first thing");
});
```

## Promise states

- A promise has three states:

1. Pending state: It means the result is not declared yet.
2. Resolved state: it means the promise is made successful.
3. Rejected state: the promise failed to do it's task.

```js
// 1. Pending state: It means the result is not declared yet
let p = new Promise(function (resolve, reject) {});
console.log(p);

/*
Output: Promise { <Pending> }
*/

// 2. Resolved state: it means the promise is made successful.

let p1 = new Promise(function (resolve, reject) {
  resolve("hello world");
});

console.log(p1);

p1.then(function (data) {
  console.log(data);
});

/*
Output: Promise { 'hello world' }
hello world
*/

// 3. Rejected state: the promise failed to do it's task

let p2 = new Promise(function (resolve, reject) {
  reject("promise rejected");
});

console.log(p2);

p2.catch(function (err) {
  console.log(err);
});

/*
Output: Promise { <rejected> 'promise rejected' }
promise rejected
*/
```

## Callback Async Functions Vs Promsified Functions

```js
// Custom async function
function myOwnSetTimeout(callbackFn, duration) {
  setTimeout(callbackFn, duration);
}

// calling custom async function
myOwnSetTimeout(function () {
  console.log("hi there");
}, 1000);

/*
Output: hi there
*/

// defining a promsified async function
function promsifiedMyOwnSetTimeout(duration) {
  let p = new Promise(function (resolve) {
    // after 1 second resolve
    setTimeout(function () {
      resolve();
    }, duration);
  });

  return p;
}

// calling the promsified function
promsifiedMyOwnSetTimeout(3000).then(function () {
  console.log("log the first thing");
});

/*
Output: log the first thing
*/
```

## When we will use asynchronous code ?

1. sleep/wait for some time.
2. do a network call.
3. working with the file system
4. database call.

## Handling Errors In Promises

- reject function rejects the promise.

- catch() block is used to handle the rejected promise.

- The callback of catch() runs when the promise is rejected.

```js
// Promsified setTimeout function.
function promsifiedSetTimeOut(duration) {
  let p = new Promise(function (resolve, reject) {
    if (duration < 0) {
      reject("Please enter correct value of duration");
    } else {
      setTimeout(function () {
        resolve("Timer finished");
      }, duration);
    }
  });

  return p;
}

promsifiedSetTimeOut(-100)
  .then(function (data) {
    console.log(data);
  })
  .catch(function (err) {
    console.error(err);
  });
```

## Reading File Synchronously

- We can read a file synchronously as well using readFileSync().

- But reading a file synchronously can block the main thread.

- Always read a file asynchronously.

```js
const fs = require("fs");

let data = fs.readFileSync("a.txt", "utf-8");

console.log(data);
console.log("after file read");

/*
Output: hi there from a.txt file
after file read
*/
```
