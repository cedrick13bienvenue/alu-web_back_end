const assert = require('assert');
const calculateNumber = require('./0-calcul');

describe('calculateNumber', () => {
  it('adds two integers', () => {
    assert.strictEqual(calculateNumber(1, 3), 4);
  });

  it('rounds the second number up', () => {
    assert.strictEqual(calculateNumber(1, 3.7), 5);
  });

  it('rounds the first number down', () => {
    assert.strictEqual(calculateNumber(1.2, 3.7), 5);
  });

  it('rounds .5 up on the first number', () => {
    assert.strictEqual(calculateNumber(1.5, 3.7), 6);
  });

  it('rounds .5 up on the second number', () => {
    assert.strictEqual(calculateNumber(1, 2.5), 4);
  });

  it('rounds both numbers down', () => {
    assert.strictEqual(calculateNumber(1.4, 2.4), 3);
  });

  it('rounds both numbers up', () => {
    assert.strictEqual(calculateNumber(1.6, 2.6), 5);
  });

  it('handles zero', () => {
    assert.strictEqual(calculateNumber(0, 0), 0);
  });

  it('handles values that round to zero', () => {
    assert.strictEqual(calculateNumber(0.4, -0.4), 0);
  });

  it('handles negative numbers', () => {
    assert.strictEqual(calculateNumber(-1.4, -2.6), -4);
  });

  it('rounds negative .5 towards positive infinity', () => {
    assert.strictEqual(calculateNumber(-1.5, -2.5), -3);
  });

  it('handles a mix of positive and negative numbers', () => {
    assert.strictEqual(calculateNumber(-1.7, 3.2), 1);
  });
});
