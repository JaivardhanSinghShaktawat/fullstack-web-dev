/*
Write to a file.

Using the fs library again, try to write to the contents of a file.
You can use the fs library to as a black box, the goal is to understand async tasks.
*/

// importing fs module.
const fs = require("fs");

// Writing to the notes.txt file.
fs.writeFile("notes.txt", "Hello World", function (err) {
  console.log("File written successfully");
});
