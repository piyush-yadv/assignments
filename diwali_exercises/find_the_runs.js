const { isEqual } = require("./deep_equality_2");

function findDirection(currentRun) {
  for (let i = currentRun.length - 1; i >= 1; i--) {

    const direction = Math.sign(currentRun[i] - currentRun[i - 1]);
    if (direction !== 0) return direction;
  }

  return 0;
}

function findRuns(data) {
  const runs = [];

  let currentRun = [];
  for (const element of data) {

    if (currentRun.length >= 2) {
      const previousDirection = findDirection(currentRun);
      const currentDirection = Math.sign(element - currentRun.at(-1));

      if (!((previousDirection === 0 || currentDirection === 0) || currentDirection === previousDirection)) {
        runs.push(currentRun);
        currentRun = [];
      }
    }

    currentRun.push(element);
  }

  runs.push(currentRun);
  return runs;
}

function test(data, expected) {
  const isPassed = isEqual(findRuns(data), expected) ? '✅' : '❌';
  console.log(isPassed, data);
}

function main() {
  test([1, 2, 3, 2, 1, 2, 3], [[1, 2, 3], [2, 1], [2, 3]]);
  test([3, 2, 1, 2, 3, 2, 1], [[3, 2, 1], [2, 3], [2, 1]]);
  test([3, 3, 3, 2, 1, 2, 3], [[3, 3, 3, 2, 1], [2, 3]]);
  test([1, 1, 1, 2, 3, 2, 1], [[1, 1, 1, 2, 3], [2, 1]]);
  test([1, 2, 3, 3, 3, 2, 1], [[1, 2, 3, 3, 3], [2, 1]]);
  test([3, 2, 1, 1, 1, 2, 3], [[3, 2, 1, 1, 1], [2, 3]]);
  test([1, 2, 3, 3, 3, 4, 5], [[1, 2, 3, 3, 3, 4, 5]]);
  test([5, 4, 3, 3, 3, 2, 1], [[5, 4, 3, 3, 3, 2, 1]]);
}

main();