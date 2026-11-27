const fs = require("fs");

let data = fs.readFileSync("a.txt", "utf-8");

console.log(data);
console.log("after file read");

/*
Output: hi there from a.txt file
after file read
*/
