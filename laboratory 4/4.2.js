'use strict';

const Sum = (...args) => {
  let value = 0;
  for (const arg of args) value += arg;
  return value;
};

module.exports = { Sum };