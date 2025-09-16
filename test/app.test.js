const { add } = require("../app");

test("2 + 3 should return 5", () => {
  expect(add(2, 3)).toEqual(5);
  expect(add(3, 8)).toEqual(11);
  expect(add(80, 3)).toEqual(83);
});

test("should return throw an error if inputs is not number", () => {
  expect(() => add("A", 10)).toThrow();
});
