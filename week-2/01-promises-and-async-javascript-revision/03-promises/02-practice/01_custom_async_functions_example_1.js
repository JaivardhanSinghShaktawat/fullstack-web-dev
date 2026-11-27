/*
Function that accepts a callback, that reads the file content and adds Copyright 2026
at the end of the file.
*/
const fs = require("fs");

// It will read the file and write something to the file.
function putCopyrightToFile(callbackFn) {
  fs.readFile("a.txt", "utf-8", function (err1, data) {
    let newData = `${data}\nCopyright 2026`;
    fs.writeFile("a.txt", newData, function (err2) {
      callbackFn();
    });
  });
}

function onDone() {
  console.log("Copyright written!");
}

putCopyrightToFile(onDone);
