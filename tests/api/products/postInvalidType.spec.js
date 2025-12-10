const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('POST invalid type for price', async ({ request }) => {
  const api = new ApiClient(request);

  const payload = {
    title: "Invalid Price",
    price: "abc", // wrong type
    category: "electronics"
  };

  const res = await api.post('products', payload);
  expect(res.status()).toBe(200); // FakeStore accepts but returns unchanged payload

  const body = await res.json();
  console.log(body);

  expect(body.price).toBe("abc");
});
