function makeTrafficSignal(colours) {
  let currentIndex = 0;

  return function () {
    return colours[currentIndex++ % colours.length];
  };
}

const changeSignal = makeTrafficSignal(["red", "yellow", "green"]);

console.log(changeSignal());
console.log(changeSignal());
console.log(changeSignal());
console.log(changeSignal());
console.log(changeSignal());
console.log(changeSignal());
console.log(changeSignal());
