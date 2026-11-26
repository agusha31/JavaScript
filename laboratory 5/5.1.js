'use strict';

const Seq = (f) => (g) => {
  if (typeof g === 'number') return f(g);
  return Seq((x) => f(g(x)));
};

module.exports = { Seq };