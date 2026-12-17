let number = 1;
let count = 0;

while (count < 100) {
  number++;
  let factors = 0;

  for (let i = 1; i <= number; i++) {
    if (number % i === 0) factors++;
  }

  if (factors === 2) count++;
}

console.log(`${count}th prime number is ${number}.`);