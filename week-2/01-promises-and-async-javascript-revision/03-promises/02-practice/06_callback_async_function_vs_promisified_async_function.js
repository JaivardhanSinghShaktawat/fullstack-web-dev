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
