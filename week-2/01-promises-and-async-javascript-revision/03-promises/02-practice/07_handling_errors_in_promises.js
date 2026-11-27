// Promsified setTimeout function.
function promsifiedSetTimeOut(duration) {
  let p = new Promise(function (resolve, reject) {
    if (duration < 0) {
      reject("Please enter correct value of duration");
    } else {
      setTimeout(function () {
        resolve("Timer finished");
      }, duration);
    }
  });

  return p;
}

promsifiedSetTimeOut(-100)
  .then(function (data) {
    console.log(data);
  })
  .catch(function (err) {
    console.error(err);
  });
