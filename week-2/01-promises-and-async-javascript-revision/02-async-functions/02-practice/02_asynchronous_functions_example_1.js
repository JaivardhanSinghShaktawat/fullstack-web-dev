function onDone() {
  console.log("hi there");
}

setTimeout(onDone, 1000);

console.log("after setTimeout");

/*
Output: after setTimeout
hi there
*/
