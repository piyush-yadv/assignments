function sumOfAP(firstTerm, commonDiff, numOfTerm) {
    return ((firstTerm * 2) + (numOfTerm - 1) * commonDiff) * (numOfTerm / 2);
}

console.log(sumOfAP(2, 2, 5));
