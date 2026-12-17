const makePlayer = function () {
  let position = { x: 0, y: 0 };

  return {
    moveUp: function () {
      position = { x: position.x, y: position.y + 1 };
      return position;
    },
    moveDown: function () {
      position = { x: position.x, y: position.y - 1 };
      return position;
    },
    moveLeft: function () {
      position = { x: position.x - 1, y: position.y };
      return position;
    },
    moveRight: function () {
      position = { x: position.x + 1, y: position.y };
      return position;
    },
    getPosition: function () {
      return position;
    },
  };
};

const player1 = makePlayer();
const player2 = makePlayer();
const player3 = makePlayer();

console.log(player1.moveLeft());
console.log(player2.moveUp());
console.log(player3.moveRight());
console.log(player1.moveDown());
console.log(player2.moveUp());
console.log(player3.getPosition());
console.log(player1.moveLeft());
