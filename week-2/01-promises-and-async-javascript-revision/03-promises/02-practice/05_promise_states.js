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
