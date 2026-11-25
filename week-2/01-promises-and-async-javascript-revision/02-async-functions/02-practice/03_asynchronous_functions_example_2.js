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
