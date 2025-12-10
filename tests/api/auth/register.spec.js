const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');
const { loginUser, invalidUser } = require('../../../utils/testData');

test('Register valid user', async ({ request }) => {
  const api = new ApiClient(request);
  const res = await api.post('/register', loginUser);
  expect([200, 201]).toContain(res.status());
});

//NEGATIVE TEST
test('Register missing password returns 400', async ({ request }) => {
  const api = new ApiClient(request);
  const res = await api.post('/register', invalidUser);
  expect(res.status()).toBe(400);
});
