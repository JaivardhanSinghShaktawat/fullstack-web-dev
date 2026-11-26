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
