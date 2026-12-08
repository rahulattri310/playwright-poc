const { newUser } = require('../utils/dataFactory');

async function registerUser(request) {
  const user = newUser();
  const res = await request.post(`${process.env.TOOLSHOP_API_URL}/users/register`, {
    data: user,
  });
  if (res.status() !== 201) {
    throw new Error(`Register failed: ${res.status()} ${await res.text()}`);
  }
  return user;
}

module.exports = { registerUser };