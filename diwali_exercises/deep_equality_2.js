function areArraysEqual(a, b) {
  if (a.length !== b.length) return false;

  for (let index = 0; index < a.length; index++) {
    if (!isEqual(a[index], b[index])) return false;
  }

  return true;
}

function areObjectsEqual(a, b) {
  if (Object.keys(a).length !== Object.keys(b).length) return false;

  for (const key in a) {
    if (!key in b) return false;
    if (!isEqual(a[key], b[key])) return false;
  }

  return true;
}

function type(a) {
  if (a === null) return "null";
  if (Number.isNaN(a)) return "NaN";
  if (Array.isArray(a)) return "array";
  return typeof (a);
}

function areTypesEqual(a, b) {
  return type(a) === type(b);
}

function areValuesEqual(a, b) {
  return a === b;
}

function isEqual(a, b) {
  if (!areTypesEqual(a, b)) return false;

  switch (type(a)) {
    case "NaN":
      return true;
    case "array":
      return areArraysEqual(a, b);
    case "object":
      return areObjectsEqual(a, b);
  }

  return areValuesEqual(a, b);
}

module.exports = { isEqual };