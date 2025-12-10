const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('PUT Update Product', async ({ request }) => {
  const api = new ApiClient(request);

  const updatePayload = {
    title: "Updated Test Product",
    price: 149.99,
    description: "Updated description for Playwright API Automation.",
    image: "https://i.pravatar.cc",
    category: "jewelery"
  };

  const res = await api.put('products/1', updatePayload);
  expect(res.status()).toBe(200);

  const body = await res.json();
  console.log(body);

  // Validate updated fields
  expect(body.title).toBe(updatePayload.title);
  expect(body.price).toBe(updatePayload.price);
  expect(body.category).toBe(updatePayload.category);
});
