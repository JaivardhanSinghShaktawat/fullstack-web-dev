let a = 1;

console.log(a);

const fs = require("fs");

// reading a file asynchronously
fs.readFile("a.txt", "utf-8", function (err, data) {
  console.log("data read from the file is ", data);
});

let ans = 0;

// synchronous task
for (let i = 0; i < 100; i++) {
  ans = ans + i;
}

console.log(ans);

/*
Output: 1
4950
hi there from a.txt file
*/
