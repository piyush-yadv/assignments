const partitionBy = (array, selectKey) => {
  const result = [];
  let current = [array[0]];

  for (let i = 1; i < array.length; i++) {
    if (selectKey(current.at(-1)) === selectKey(array[i])) {
      current.push(array[i]);
      continue;
    }

    result.push(current);
    current = [array[i]];
  }

  result.push(current);
  return result;
};

module.exports = { partitionBy };
