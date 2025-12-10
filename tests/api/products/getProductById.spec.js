const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('GET Product by ID', async ({ request }) => {
  const api = new ApiClient(request);

  const res = await api.get('products/1');
  expect(res.status()).toBe(200);

  const body = await res.json();
  console.log(body);

  // Basic validations
  expect(body.id).toBe(1);
  expect(body).toHaveProperty('title');
  expect(body).toHaveProperty('price');
  expect(body).toHaveProperty('category');
});
