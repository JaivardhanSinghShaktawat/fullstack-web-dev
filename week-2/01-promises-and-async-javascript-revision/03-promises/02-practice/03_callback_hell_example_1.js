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
