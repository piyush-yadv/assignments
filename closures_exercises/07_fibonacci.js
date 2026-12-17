const makeFibonacci = function () {
  let secondPrevious = 0;
  let previous = 1;

  return function () {
    const oldPrevious = secondPrevious;
    secondPrevious = previous;
    previous += oldPrevious;

    return oldPrevious;
  };
};

const fibonacci = makeFibonacci();

console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
console.log(fibonacci());
