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
