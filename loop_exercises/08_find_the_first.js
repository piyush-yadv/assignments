let number = 100;

while (!(number % 7 === 0 && number % 13 === 0)) {
  number++;
}

console.log(number);