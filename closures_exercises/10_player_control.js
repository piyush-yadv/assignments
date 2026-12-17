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

const player = makePlayer();

console.log(player.moveLeft());
console.log(player.moveUp());
console.log(player.moveRight());
console.log(player.moveDown());
console.log(player.moveUp());
console.log(player.getPosition());
console.log(player.moveLeft());
