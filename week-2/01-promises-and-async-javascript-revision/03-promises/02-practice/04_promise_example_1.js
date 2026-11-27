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
