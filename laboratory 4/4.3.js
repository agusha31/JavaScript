'use strict';

const Sum = (...args) => {
  let value = 0;
  while (args.length > 0) {
    value += args.pop();
  }
  return value;
};

module.exports = { Sum };