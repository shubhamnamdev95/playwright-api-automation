const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('DELETE Product', async ({ request }) => {
  const api = new ApiClient(request);

  // Delete product with ID 1
  const res = await api.delete('products/1');
  expect(res.status()).toBe(200);

  const body = await res.json();
  console.log(body);

  // Response should contain the deleted product details
  expect(body).toHaveProperty('id');
  expect(body.id).toBe(1);
});
