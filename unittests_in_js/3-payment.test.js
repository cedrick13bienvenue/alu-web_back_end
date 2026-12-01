const sinon = require('sinon');
const { expect } = require('chai');
const Utils = require('./utils');
const sendPaymentRequestToApi = require('./3-payment');

describe('sendPaymentRequestToApi', () => {
  it('uses Utils.calculateNumber to compute the total', () => {
    const calculateSpy = sinon.spy(Utils, 'calculateNumber');
    const consoleStub = sinon.stub(console, 'log');

    sendPaymentRequestToApi(100, 20);

    expect(calculateSpy.calledOnceWithExactly('SUM', 100, 20)).to.be.true;
    expect(calculateSpy.returnValues[0]).to.equal(Utils.calculateNumber('SUM', 100, 20));

    consoleStub.restore();
    calculateSpy.restore();
  });
});
