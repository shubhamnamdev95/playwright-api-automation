const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('POST missing required fields', async ({ request }) => {
  const api = new ApiClient(request);

  const payload = {
    title: "Incomplete Product"
    // missing price, category, etc.
  };

  const res = await api.post('products', payload);
  expect(res.status()).toBe(200);

  const body = await res.json();
  console.log(body);

  expect(body).toHaveProperty('id');
  expect(body.title).toBe(payload.title);
});
