const { faker } = require('@faker-js/faker');

function newUser() {
  return {
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    address: {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      country: 'US',
      postal_code: faker.location.zipCode('#####'),
    },
    phone: '0123456789',
    dob: '1990-01-15',
    password: 'Welcome01!xyz',
    email: `qa_${Date.now()}_${faker.string.alphanumeric(5)}@example.com`.toLowerCase(),
  };
}

module.exports = { newUser };