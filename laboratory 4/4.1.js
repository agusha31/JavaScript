'use strict';

const Sum = (...args) => {
  let value = 0;
  for (let i = 0; i < args.length; i++) {
    value += args[i];
  }
  return value;
};

module.exports = { Sum };