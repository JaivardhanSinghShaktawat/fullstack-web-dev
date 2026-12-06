/*
Reading the contents of a file.

Write code to read contents of a file and print it to the console.
You can use the fs library to as a black box, the goal is to understand async tasks.
Try to do an expensive operation below the file read and see how it affects the 
output. 

Make the expensive operation more and more expensive and see how it affects the 
output. 
*/

// importing the fs module.
const fs = require("fs");

fs.readFile("notes.txt", "utf-8", function (err, data) {
  console.log(data);
});

// doing expensive operation first time.
for (let i = 0; i < 10000; i++) {}

// doing expensive operation second time.
for (let i = 0; i < 1000000000; i++) {}

// doing expensive operation third time.
for (let i = 0; i < 100000000000; i++) {}

/*
Conclusion: The content of the file will get logged after the below task is done 
completely.

As we increase expensive operation more and more, the single thread becomes busy and
stuck.
*/
