const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('POST Create Product', async ({ request }) => {
  const api = new ApiClient(request);

  const payload = {
    title: "Playwright Test Product",
    price: 99.99,
    description: "This product was created during Playwright API Automation.",
    image: "https://i.pravatar.cc",
    category: "electronics"
  };

  const res = await api.post('products', payload);
  expect(res.status()).toBe(200);

  const body = await res.json();
  console.log(body);

  // Validate response fields
  expect(body).toHaveProperty('id');
  expect(body.title).toBe(payload.title);
  expect(body.price).toBe(payload.price);
  expect(body.category).toBe(payload.category);
});
