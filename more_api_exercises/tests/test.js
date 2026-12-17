const assert = require("node:assert");
const { describe, it } = require("node:test");
const { partitionBy } = require("../01_split");
const { orderBy } = require("../02_sort");
const { difference, intersection, drop, take } = require("../03_sets");
const { pick } = require("../07_pick_keys");
const { chunk } = require("../08_split_chunk");
const { compact, takeWhile, dropWhile } = require("../09_compact");
const { distinct, dedupe } = require("../12_distinct");

describe("partitionBy", () => {
  it("should create partition according to odd and even", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 4, 5, 3], (n) => n % 2),
      [
        [1, 3],
        [2, 4],
        [5, 3],
      ],
    );
  });
  it("should create partition according to given threshold", () => {
    assert.deepStrictEqual(
      partitionBy([1, 3, 2, 4, 5], (n) => n < 4),
      [
        [1, 3, 2],
        [4, 5],
      ],
    );
  });
  it("should create partition according to given modulo", () => {
    assert.deepStrictEqual(
      partitionBy([1, 4, 7, 2, 5, 8, 3, 6, 9], (n) => n % 3),
      [
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9],
      ],
    );
  });
});

describe("orderBy", () => {
  it("should order by length and ascending", () => {
    assert.deepStrictEqual(
      orderBy(["elephant", "ant", "cat"], (word) => word.length, "asc"),
      ["ant", "cat", "elephant"],
    );
  });
  it("should order by length and descending", () => {
    assert.deepStrictEqual(
      orderBy(["ant", "cat", "elephant"], (word) => word.length, "desc"),
      ["elephant", "ant", "cat"],
    );
  });
});

describe("difference", () => {
  it("should return excluded items", () => {
    assert.deepStrictEqual(difference([3, 1, 2, 1], [2, 3]), [1, 1]);
  });
  it("should return all items when nothing is excluded", () => {
    assert.deepStrictEqual(difference([3, 1, 2, 1], []), [3, 1, 2, 1]);
  });
  it("should return [] when everything is excluded", () => {
    assert.deepStrictEqual(difference([3, 1, 2, 1], [3, 1, 2, 1]), []);
  });
});

describe("intersection", () => {
  it("should return all common items", () => {
    assert.deepStrictEqual(intersection([3, 1, 2, 1], [6, 2, 3, 4]), [3, 2]);
  });
  it("should return all items when all are common", () => {
    assert.deepStrictEqual(
      intersection([3, 1, 2, 1], [3, 1, 2, 1]),
      [3, 1, 2, 1],
    );
  });
  it("should return [] when nothing is common", () => {
    assert.deepStrictEqual(intersection([3, 1, 2, 1], []), []);
  });
});

describe("drop", () => {
  it("should slice when count is valid ", () => {
    assert.deepStrictEqual(drop([10, 20, 30, 40], 2), [30, 40]);
  });
  it("should return [] when count is invalid ", () => {
    assert.deepStrictEqual(drop([10, 20, 30, 40], 5), []);
  });
});

describe("take", () => {
  it("should slice first count elements when count is valid ", () => {
    assert.deepStrictEqual(take([10, 20, 30, 40], 2), [10, 20]);
  });
});

describe("pick", () => {
  it("should return key-value pairs for keys", () => {
    assert.deepStrictEqual(
      pick({ name: "Asha", score: 0, team: "Blue" }, ["name", "score", "city"]),
      { name: "Asha", score: 0 },
    );
  });
});

describe("chunk", () => {
  it("should break array according to given size 2", () => {
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  });
  it("should break array according to given size 3", () => {
    assert.deepStrictEqual(chunk([1, 2, 3, 4, 5], 3), [
      [1, 2, 3],
      [4, 5],
    ]);
  });
});

describe("compact", () => {
  it("should ignore falsy values", () => {
    assert.deepStrictEqual(compact([0, "0", false, 2, "", null, "hi", []]), [
      "0",
      2,
      "hi",
      [],
    ]);
  });
});

describe("takeWhile", () => {
  it("should return after first failure (at pos 2)", () => {
    assert.deepStrictEqual(
      takeWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [2, 4],
    );
  });
  it("should return [] because first failure is at pos 0", () => {
    assert.deepStrictEqual(
      takeWhile([1, 4, 1, 6], (n) => n % 2 === 0),
      [],
    );
  });
  it("should return after same array because all elements are valid", () => {
    assert.deepStrictEqual(
      takeWhile([2, 4, 1, 6], (n) => n % 1 === 0),
      [2, 4, 1, 6],
    );
  });
});

describe("dropWhile", () => {
  it("should return after first failure (at pos 2)", () => {
    assert.deepStrictEqual(
      dropWhile([2, 4, 1, 6], (n) => n % 2 === 0),
      [1, 6],
    );
  });
  it("should return after same array because all elements are valid", () => {
    assert.deepStrictEqual(
      dropWhile([1, 4, 1, 6], (n) => n % 2 === 0),
      [1, 4, 1, 6],
    );
  });
  it("should return [] because first failure is at last pos", () => {
    assert.deepStrictEqual(
      dropWhile([2, 4, 1, 6], (n) => n % 1 === 0),
      [],
    );
  });
});

describe("distinct", () => {
  it("should ignore repeated items", () => {
    assert.deepStrictEqual(distinct([3, 1, 3, 2, 1]), [3, 1, 2]);
  });
});

describe("dedupe", () => {
  it("should keep only one copy from repeated runs", () => {
    assert.deepStrictEqual(dedupe([1, 1, 2, 2, 1, 1]), [1, 2, 1]);
  });

  it("should keep only one copy from repeated runs", () => {
    assert.deepStrictEqual(dedupe(["a", "a", "a", "b", "c", "c", "a", "b"]), [
      "a",
      "b",
      "c",
      "a",
      "b",
    ]);
  });
});
