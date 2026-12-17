// const array = [
//   [1, 1, 1, 1, 1, 1, 1],
//   [1, 0, 0, 0, 1, 0, 1],
//   [1, 0, 0, 0, 1, 0, 1],
//   [1, 1, 1, 0, 1, 0, 1],
//   [1, 0, 0, 0, 1, 0, 1],
//   [1, 1, 1, 1, 0, 1, 1],
// ];
const array = [
  [0, 0, 0, 1, 0, 0, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [1, 1, 1, 0, 1, 1, 0],
  [0, 0, 0, 0, 0, 1, 0],
  [0, 1, 0, 0, 0, 1, 0],
  [1, 1, 1, 1, 1, 1, 0],
  [0, 0, 0, 0, 0, 0, 0],
];

const floodArray = [...array];

function isValid(array, [row, col]) {
  const isRowValid = row >= 0 && row < array.length;
  const isColValid = col >= 0 && col < array.length;

  return isRowValid && isColValid;
}

function getNeighbours(array, row, col) {
  const neighbours = [
    [row - 1, col - 1], [row - 1, col], [row - 1, col + 1],
    [row, col - 1], [row, col + 1],
    [row + 1, col - 1], [row + 1, col], [row + 1, col + 1],
  ];

  const validNeighbours = [];
  for (const neighbour of neighbours) {
    if (isValid(array, neighbour)) {
      validNeighbours.push(neighbour);
    }
  }
  return validNeighbours;
}

function checkFloodFill(array, row, col) {
  const neighbours = getNeighbours(array, row, col);
  if (array[row][col] === 0) {
    array[row][col] = 1;
    for (const [row, col] of neighbours) {
      checkFloodFill(array, row, col);
    }
  }
  return array;
}

console.log(array);
console.log(checkFloodFill(floodArray, 2, 3));