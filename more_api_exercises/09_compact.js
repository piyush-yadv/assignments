const compact = (items) => items.filter(Boolean);

const takeWhile = (items, predicate) => {
  for (let i = 0; i < items.length; i++) {
    if (!predicate(items[i])) return items.slice(0, i);
  }

  return items;
};

const dropWhile = (items, predicate) => {
  for (let i = 0; i < items.length; i++) {
    if (!predicate(items[i])) return items.slice(i);
  }

  return [];
};

module.exports = { compact, takeWhile, dropWhile };
