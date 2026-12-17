const pick = (object, keys) => {
  const pairs = {};

  keys.forEach((key) => {
    if (key in object) pairs[key] = object[key];
  });

  return pairs;
};

module.exports = { pick };
