const generate = function () {
  let id = 1;

  return function () {
    return id++;
  };
};

const first = generate();
const second = generate();

console.log("first ", first());
console.log("first ", first());
console.log("second ", second());
console.log("first ", first());
console.log("first ", first());
console.log("first ", first());
console.log("second ", second());
console.log("second ", second());
console.log("first ", first());
console.log("second ", second());
console.log("first ", first());
console.log("first ", first());
console.log("second ", second());
console.log("second ", second());
