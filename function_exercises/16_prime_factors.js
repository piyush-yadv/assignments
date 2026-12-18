const prime = require("./08_is_prime");

function isPrimeFactor(number, divisor) {
    if (number === 1) {
        return '';
    }
    const checkFactor = prime.isPrime(divisor) && number % divisor === 0;
    return checkFactor ? `\n${divisor}` + isPrimeFactor(number / divisor, divisor) : isPrimeFactor(number, divisor + 1);
}

function primeFactors(number) {
    const divisor = 1;
    return isPrimeFactor(number, divisor);
}

console.log(primeFactors(864));