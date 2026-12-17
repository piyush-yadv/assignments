function getRandomPoints(number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    points.push(Math.random());
  }

  return points;
}

console.log(getRandomPoints(20));