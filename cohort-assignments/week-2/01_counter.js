/*
Create a counter in JavaScript.We have already covered this in second lesson, but as 
an easy recap try to code a counter in JavaScript.

It should go up as time goes by in intervals of 1 second.
*/

// counter that starts from 1 and goes up infinitely.
function counter() {
  let count = 0;
  let intervalId = setInterval(function () {
    console.clear(); // clearing the previous value.
    count++; // increments the counter by one after every one second.
    console.log(count);
  }, 1000);
}

counter();
