const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('GET All Products', async ({ request }) => {
  const api = new ApiClient(request);
  const res = await api.get('products');

  expect(res.status()).toBe(200);

  const body = await res.json();
  console.log(body);

  expect(Array.isArray(body)).toBe(true);
  expect(body.length).toBeGreaterThan(0);
});
