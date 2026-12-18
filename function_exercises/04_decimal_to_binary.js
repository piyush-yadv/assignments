function intDivison(dividend, divisor) {
    return (dividend - (dividend % divisor)) / divisor;
}

function decimalToBinary(number) {
    return number <= 0 ? '' : decimalToBinary(intDivison(number, 2)) + `${number % 2}`;
}

console.log(decimalToBinary(10));