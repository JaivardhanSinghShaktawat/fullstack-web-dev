/*
Counter Without SetInterval

Without using setInterval, try to code a counter in JavaScript.There is a hint at 
the bottom of the file if you get stuck.
*/

// Using recursion with setTimeout() function.
function incrementByOne(val) {
  let timerId = setTimeout(function () {
    console.clear();
    val++;
    console.log(val);
    incrementByOne(val);
    clearTimeout(timerId);
  }, 1000);
}

function counterWithoutSetInterval() {
  let count = 0;
  incrementByOne(count);
}

counterWithoutSetInterval();

// (Hint: setTimeout)
