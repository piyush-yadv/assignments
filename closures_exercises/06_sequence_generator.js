const makeSequence = function (initState, transform) {
  let state = initState;

  return function () {
    const transformValue = transform(state);
    state++;
    return transformValue;
  };
};

const consecutiveIntegers = makeSequence(0, (n) => n);
const evenNumbers = makeSequence(0, (n) => n * 2);
const powerOfThree = makeSequence(0, (n) => 3 ** n);
const squaresOfIntegers = makeSequence(0, (n) => n ** 2);

console.log(consecutiveIntegers());
console.log(consecutiveIntegers());
console.log(consecutiveIntegers());
console.log(consecutiveIntegers());
console.log(consecutiveIntegers());

console.log(evenNumbers());
console.log(evenNumbers());
console.log(evenNumbers());
console.log(evenNumbers());
console.log(evenNumbers());

console.log(powerOfThree());
console.log(powerOfThree());
console.log(powerOfThree());
console.log(powerOfThree());
console.log(powerOfThree());

console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
console.log(squaresOfIntegers());
