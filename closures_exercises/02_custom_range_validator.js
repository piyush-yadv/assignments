function makeRangeValidator(lower, upper) {
  return function (x) {
    return x >= lower && x <= upper;
  };
}

const isWithinRange = makeRangeValidator(0, 100);

console.log(isWithinRange(10));
console.log(isWithinRange(101));
