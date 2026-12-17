function areArrays(a, b) {
  return Array.isArray(a) && Array.isArray(b);
}

function areArraysEqual(a, b) {
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; i++) {
    if (!isEqual(a[i], b[i])) return false;
  }

  return true;
}

function areObjects(a, b) {
  return typeof (a) === "object" && typeof (b) === "object"
    && (!Array.isArray(a) && !Array.isArray(b));
}

function areObjectsEqual(a, b) {
  const keysOfA = Object.keys(a);
  const keysOfB = Object.keys(b);

  if (keysOfA.length !== keysOfB.length) return false;

  for (const key of keysOfA) {
    if (!keysOfB.includes(key)) return false;
    if (!isEqual(a[key], b[key])) return false;
  }

  return true;
}

function isEqual(a, b) {
  if (a === b) return true;
  if (areArrays(a, b)) return areArraysEqual(a, b);
  if (areObjects(a, b)) return areObjectsEqual(a, b);

  return false;
}


const testData = [
  {
    title: "Equal Number",
    a: 1,
    b: 1,
    expected: true,
  },
  {
    title: "Unequal Number",
    a: 0,
    b: 1,
    expected: false,
  },
  {
    title: "Equal String",
    a: "Alice",
    b: "Alice",
    expected: true,
  },
  {
    title: "Unqual String",
    a: "alice",
    b: "Alice",
    expected: false,
  },
  {
    title: 'Array, same length, equal',
    a: [1, 3, 4, 5],
    b: [1, 3, 4, 5],
    expected: true,
  },
  {
    title: 'Array, different length, unequal',
    a: [1, 3, 4, 5],
    b: [1, 3, 4, 5, 7],
    expected: false,
  },
  {
    title: 'Array, same length, unequal',
    a: [1, 3, 4, 5],
    b: [1, 3, 4, 4],
    expected: false,
  },
  {
    title: 'nested Array, equal',
    a: [1, 3, [1, 2, [2, 3], 4], 4, 4],
    b: [1, 3, [1, 2, [2, 3], 4], 4, 4],
    expected: true,
  },
  {
    title: 'nested Array, unequal',
    a: [1, 3, [1, 2, [2, 3], 4], 4, 5],
    b: [1, 3, [1, 2, [2, 3], 4], 4, 4],
    expected: false,
  },
  {
    title: 'array with objects, equal',
    a: [1, 3, [1, 2, [2, 3], { a: 3, b: 4 }, 4], 4, 4],
    b: [1, 3, [1, 2, [2, 3], { a: 3, b: 4 }, 4], 4, 4],
    expected: true,
  },
  {
    title: 'array with objects, unequal',
    a: [1, 3, [1, 2, [2, 3], { a: 3, b: 5 }, 4], 4, 4],
    b: [1, 3, [1, 2, [2, 3], { a: 3, b: 4 }, 4], 4, 4],
    expected: false,
  },
  {
    title: 'objects, equal',
    a: { a: 3, b: 4, c: "alice" },
    b: { a: 3, b: 4, c: "alice" },
    expected: true,
  },
  {
    title: 'objects, unequal',
    a: { a: 3, b: 4, c: "Alice" },
    b: { a: 3, b: 4, c: "alice" },
    expected: false,
  },
  {
    title: 'objects with array, equal',
    a: { a: 3, b: 4, c: "alice", d: [1, 2, 3, 4] },
    b: { a: 3, b: 4, c: "alice", d: [1, 2, 3, 4] },
    expected: true,
  },
  {
    title: 'objects with array, unequal',
    a: { a: 1, d: [1, 2, 3, 5] },
    b: { a: 1, d: [1, 2, 3, 4] },
    expected: false,
  },
  {
    title: 'objects with array and undefined, equal',
    a: { a: 3, b: 4, c: "alice", d: [1, 2, 3, 4], e: { a: undefined, b: null } },
    b: { a: 3, b: 4, c: "alice", d: [1, 2, 3, 4], e: { a: undefined, b: null } },
    expected: true,
  },
  {
    title: 'objects with array and undefined, unequal',
    a: { a: 3, b: 4, c: "alice", d: [1, 2, 3, 4], e: { a: null, b: undefined } },
    b: { a: 3, b: 4, c: "alice", d: [1, 2, 3, 4], e: { a: undefined, b: null } },
    expected: false,
  },
  {
    title: 'objects and Array',
    a: [],
    b: { 0: 0 },
    expected: false,
  },
  {
    title: 'objects with undefined in a',
    a: { a: undefined },
    b: { b: 1 },
    expected: false,
  },
  {
    title: 'objects with undefined in b',
    a: { a: 1 },
    b: { b: undefined },
    expected: false,
  },
  {
    title: 'objects with undefined in b',
    a: { 0: 1, 1: 2 },
    b: [1, 2],
    expected: false,
  },
  {
    title: "abcd",
    a: { a: 1, b: 2 },
    b: { b: 2, a: 1 },
    expected: true
  }
]

for (const data of testData) {
  const result = isEqual(data.a, data.b) === data.expected ? "✅" : "❌";
  console.log(result, data.title);
}