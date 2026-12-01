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
});

describe('Available payments', () => {
  it('returns status code 200', (done) => {
    request.get(`${BASE_URL}/available_payments`, (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('returns the payment methods object', (done) => {
    request.get(`${BASE_URL}/available_payments`, { json: true }, (error, response, body) => {
      expect(body).to.deep.equal({
        payment_methods: {
          credit_cards: true,
          paypal: false,
        },
      });
      done();
    });
  });
});

describe('Login', () => {
  it('returns status code 200', (done) => {
    request.post(`${BASE_URL}/login`, { json: { userName: 'Betty' } }, (error, response) => {
      expect(response.statusCode).to.equal(200);
      done();
    });
  });

  it('welcomes the user by name', (done) => {
    request.post(`${BASE_URL}/login`, { json: { userName: 'Betty' } }, (error, response, body) => {
      expect(body).to.equal('Welcome Betty');
      done();
    });
  });
});
