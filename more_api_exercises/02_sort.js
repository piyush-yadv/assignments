const orderBy = (items, selectBy, direction) => {
  const order = (a, b) => selectBy(a) - selectBy(b);

  return items.toSorted((a, b) =>
    direction === "asc" ? order(a, b) : order(b, a),
  );
};

module.exports = { orderBy };
