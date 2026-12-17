function makeCountdown(number) {
  let count = number;

  return function () {
    if (count > 0) return count--;
    return count;
  };
}

const countdown = makeCountdown(5);

console.log(countdown()); // 5
console.log(countdown()); // 4
console.log(countdown()); // 3
console.log(countdown()); // 2
console.log(countdown()); // 1
console.log(countdown()); // 0
console.log(countdown()); // 0
