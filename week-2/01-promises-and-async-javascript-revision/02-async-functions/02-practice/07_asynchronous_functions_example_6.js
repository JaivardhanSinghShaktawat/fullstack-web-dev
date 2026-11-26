// reading a file asynchronously.
const fs = require("fs");

fs.readFile("a.txt", "utf-8", function (err, data) {
  console.log(err);
  console.log(data);
});

console.log("done");

/*
done
hi there from the a.txt file
*/
