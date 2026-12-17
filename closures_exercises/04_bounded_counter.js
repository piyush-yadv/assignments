function makeBoundedCounter(lower, upper) {
  let x = lower;

  return {
    increment: function () {
      if (x < upper) return x++;
      return x;
    },
    decrement: function () {
      if (x > lower) return x--;
      return x;
    },
  };
}

const count = makeBoundedCounter(10, 15);

console.log(count.decrement());
console.log(count.decrement());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.increment());
console.log(count.decrement());
console.log(count.decrement());
console.log(count.decrement());
console.log(count.decrement());
console.log(count.decrement());
console.log(count.decrement());
console.log(count.decrement());
console.log(count.decrement());
