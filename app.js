const add = (a, b) => {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Invalid argument type");
  }
  return a + b;
};

module.exports = {
  add,
};
