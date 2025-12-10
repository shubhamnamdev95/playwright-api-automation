const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('GET invalid product ID should return 404 or empty object', async ({ request }) => {
  const api = new ApiClient(request);

  const res = await api.get('products/999999'); // random invalid ID

  // Acceptable status codes
  expect([200, 404]).toContain(res.status());

  let body;

  // Only parse JSON when response has content
  const text = await res.text();
  if (text.trim() === "") {
    body = {};      // empty body
  } else {
    body = JSON.parse(text);
  }

  console.log(body);

  // Should not contain valid product fields
  expect(body.id).toBeUndefined();
});
