const distinct = (items) => {
  const distinctItems = [];

  items.forEach((item) => {
    if (!distinctItems.includes(item)) distinctItems.push(item);
  });

  return distinctItems;
};

const dedupe = (items) => {
  const dedupedItems = [items[0]];

  for (let i = 1; i < items.length; i++) {
    if (items[i] !== items[i - 1]) dedupedItems.push(items[i]);
  }

  return dedupedItems;
};

module.exports = { distinct, dedupe };
