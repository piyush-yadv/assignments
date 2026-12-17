function getRandomPoints(min, max, number) {
  const points = [];

  for (let i = 0; i < number; i++) {
    const random = Math.random() * (max - min) + min;
    points.push(random);
  }

  return points;
}

console.log(getRandomPoints(100, 120, 5));