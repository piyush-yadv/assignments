function getRandomPoints(max, number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    points.push(Math.random() * max);
  }

  return points;
}

console.log(getRandomPoints(100, 20));