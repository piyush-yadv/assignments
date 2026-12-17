const difference = (items, excludedItems) =>
  items.filter((item) => !excludedItems.includes(item));

const intersection = (items, excludedItems) =>
  items.filter((item) => excludedItems.includes(item));

const drop = (items, count) => items.slice(count);
const take = (items, count) => items.slice(0, count);

module.exports = { difference, intersection, drop, take };
