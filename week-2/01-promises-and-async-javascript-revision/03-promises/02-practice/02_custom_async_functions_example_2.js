// Custom async function.
function myOwnSetTimeout(callbackFn, duration) {
  setTimeout(callbackFn, duration);
}

// calling custom async function.
myOwnSetTimeout(function () {
  console.log("hi there");
}, 1000);

/*
Output: hi there
*/
