const { expect } = require('chai');
const calculateNumber = require('./2-calcul_chai');

describe('calculateNumber', () => {
  describe('type == "SUM"', () => {
    it('adds two integers', () => {
      expect(calculateNumber('SUM', 1, 3)).to.equal(4);
    });

    it('rounds both numbers before adding', () => {
      expect(calculateNumber('SUM', 1.4, 4.5)).to.equal(6);
    });

    it('rounds .5 up', () => {
      expect(calculateNumber('SUM', 1.5, 3.7)).to.equal(6);
    });

    it('handles negative numbers', () => {
      expect(calculateNumber('SUM', -1.4, -4.5)).to.equal(-5);
    });

    it('handles zero', () => {
      expect(calculateNumber('SUM', 0.1, 0.2)).to.equal(0);
    });
  });

  describe('type == "SUBTRACT"', () => {
    it('subtracts b from a', () => {
      expect(calculateNumber('SUBTRACT', 5, 3)).to.equal(2);
    });

    it('rounds both numbers before subtracting', () => {
      expect(calculateNumber('SUBTRACT', 1.4, 4.5)).to.equal(-4);
    });

    it('returns a positive result when a > b', () => {
      expect(calculateNumber('SUBTRACT', 4.5, 1.4)).to.equal(4);
    });

    it('handles negative numbers', () => {
      expect(calculateNumber('SUBTRACT', -1.4, -4.5)).to.equal(3);
    });

    it('returns 0 for equal rounded values', () => {
      expect(calculateNumber('SUBTRACT', 1.4, 1.2)).to.equal(0);
    });
  });

  describe('type == "DIVIDE"', () => {
    it('divides a by b', () => {
      expect(calculateNumber('DIVIDE', 8, 2)).to.equal(4);
    });

    it('rounds both numbers before dividing', () => {
      expect(calculateNumber('DIVIDE', 1.4, 4.5)).to.equal(0.2);
    });

    it('handles negative numbers', () => {
      expect(calculateNumber('DIVIDE', -1.4, 4.5)).to.equal(-0.2);
    });

    it('returns "Error" when b is 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0)).to.equal('Error');
    });

    it('returns "Error" when b rounds to 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, 0.2)).to.equal('Error');
    });

    it('returns "Error" when b rounds to negative 0', () => {
      expect(calculateNumber('DIVIDE', 1.4, -0.2)).to.equal('Error');
    });

    it('returns 0 when a rounds to 0', () => {
      expect(calculateNumber('DIVIDE', 0.2, 4.5)).to.equal(0);
    });
  });

  describe('invalid type', () => {
    it('throws an error', () => {
      expect(() => calculateNumber('MULTIPLY', 1, 2)).to.throw(Error);
    });
  });
});
