const { isEqual } = require("./deep_equality_2");

function test(message, expected, a, b) {
  const actual = isEqual(a, b);
  const isPassed = actual === expected ? '✅' : '❌';
  console.log(isPassed, message);
}

function main() {
  testBooleans();
  testNumbers();
  testStrings();
  testArrays();
  testObjects();
  testDifferentTypes();
  testNullUndefinedNaN();
}

main();

function testBooleans() {
  test("true and true boolean should be equal", true, true, true);
  test("false and false boolean should be equal", true, false, false);
  test("true and false boolean should be unequal", false, true, false);
}

function testNumbers() {
  test("same positive numbers should be equal", true, 2, 2);
  test("same negative numbers should be equal", true, -2, -2);
  test("different numbers should be unequal", false, 2, 3);
}

function testStrings() {
  test("same strings should be equal", true, 'a', 'a');
  test("different strings should be unequal", false, 'a', 'b');
}

function testArrays() {
  test("two empty array should be equal", true, [], []);
  test("empty and non-empty arrays should be unequal", false, [], [1]);
  test("same arrays with same length should be unequal", true, [1, 2], [1, 2]);
  test("different arrays with same length should be unequal", false, [1, 2], [1, 3]);
  test("same nested arrays should be unequal", true, [[1, 2], 2], [[1, 2], 2]);
  test("different nested arrays should be unequal", false, [[1, 2], 2], [[1, 2], 3]);
  test("same nested arrays should be equal", true, [1, { a: 1, b: 2 }, 2], [1, { a: 1, b: 2 }, 2]);
  test("different nested arrays should be unequal", false, [1, { a: 1, b: 2 }, 2], [1, { a: 1, b: 3 }, 2]);
}

function testObjects() {
  test("two empty objects should be equal", true, {}, {});
  test("empty and non-empty objects should be unequal", false, {}, { a: 1 });
  test("objects with same values should be unequal", true, { a: 1, b: [1, 2, 3] }, { a: 1, b: [1, 2, 3] });
  test("objects with different values should be unequal", false, { a: 1 }, { a: 2 });
  test("objects with different keys should be unequal", true, { a: 1, b: 1 }, { b: 1, a: 1 });
  test("objects with different keys should be unequal", false, { a: 1 }, { b: 1 });
  test("objects with different keys length should be unequal", false, { a: 1, b: 1 }, { a: 1 });
}

function testNullUndefinedNaN() {
  test("undefined and undefined should be equal", true, undefined, undefined);
  test("null and null should be equal", true, null, null);
  test("NaN and NaN should be equal", true, NaN, NaN);
}

function testDifferentTypes() {
  test("boolean and string should be unequal", false, true, "true");
  test("array and object should be unequal", false, [0], { 0: 0 });
  test("null and undefined should be unequal", false, null, undefined);
  test("null and NaN should be unequal", false, null, NaN);
  test("undefined and NaN should be unequal", false, undefined, NaN);
}