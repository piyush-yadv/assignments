const chunk = (items, count) => {
  const chunks = [];

  for (let i = 0; i < items.length; i += count) {
    chunks.push(items.slice(i, i + count));
  }

  return chunks;
};

module.exports = { chunk };
