const request = require('request');
const { expect } = require('chai');

const BASE_URL = 'http://localhost:7865';

describe('Index page', () => {
  it('returns status code 200', (done) => {
    request.get(`${BASE_URL}/`, (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns the welcome message', (done) => {
    request.get(`${BASE_URL}/`, (error, response, body) => {
      expect(body).to.equal('Welcome to the payment system');
      done();
    });
  });
});

describe('Cart page', () => {
  it('returns status code 200 when :id is a number', (done) => {
    request.get(`${BASE_URL}/cart/12`, (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns the payment methods for the cart', (done) => {
    request.get(`${BASE_URL}/cart/12`, (error, response, body) => {
      expect(body).to.equal('Payment methods for cart 12');
      done();
    });
  });

  it('returns status code 404 when :id is not a number', (done) => {
    request.get(`${BASE_URL}/cart/hello`, (error, response) => {
      expect(response.statusCode).to.equal(404);
      done();
    });
  });

  it('returns status code 404 when :id is a decimal', (done) => {
    request.get(`${BASE_URL}/cart/1.5`, (error, response) => {
      expect(response.statusCode).to.equal(404);
      done();
    });
  });

  it('returns status code 404 when :id is negative', (done) => {
    request.get(`${BASE_URL}/cart/-12`, (error, response) => {
      expect(response.statusCode).to.equal(404);
      done();
    });
  });
});
