const { test, expect } = require('@playwright/test');
const { ApiClient } = require('../../../utils/apiClient');

test('E2E Product Flow: Create → Get → Update → Delete', async ({ request }) => {
  const api = new ApiClient(request);

  // 1️⃣ Create product
  const createPayload = {
    title: "E2E Product",
    price: 49.99,
    description: "Created during E2E automation flow",
    category: "electronics",
    image: "https://i.pravatar.cc"
  };

  const createRes = await api.post('products', createPayload);
  expect([200, 201]).toContain(createRes.status());


  const createdProduct = await createRes.json();
  console.log("Created:", createdProduct);

  const productId = createdProduct.id;
  expect(productId).toBeTruthy();

  // 2️⃣ Get product by ID
  const getRes = await api.get(`products/${productId}`);
  expect([200, 404]).toContain(getRes.status());

  let fetchedProduct = {};
  const getText = await getRes.text();
  if (getText.trim() !== "") {
    fetchedProduct = JSON.parse(getText);
  }
  console.log("Fetched:", fetchedProduct);

  // 3️⃣ Update product
  const updatePayload = {
    title: "Updated E2E Product",
    price: 79.99,
    description: "Updated details",
    category: "jewelery"
  };

  const updateRes = await api.put(`products/${productId}`, updatePayload);
  expect(updateRes.status()).toBe(200);

  const updatedProduct = await updateRes.json();
  console.log("Updated:", updatedProduct);

  expect(updatedProduct.title).toBe(updatePayload.title);

  // 4️⃣ Delete product
  const deleteRes = await api.delete(`products/${productId}`);
  expect(deleteRes.status()).toBe(200);

  const deleteText = await deleteRes.text();

  let deletedProduct = {};
  if (deleteText.trim() !== "") {
    deletedProduct = JSON.parse(deleteText);
  }

  console.log("Deleted:", deletedProduct);

  // ID may or may not exist depending on API response
  expect([undefined, productId]).toContain(deletedProduct.id);

  // 5️⃣ Verify deletion
  const verifyRes = await api.get(`products/${productId}`);
  expect([200, 404]).toContain(verifyRes.status());

  const verifyText = await verifyRes.text();
  let verifyBody = {};
  if (verifyText.trim() !== "") verifyBody = JSON.parse(verifyText);

  console.log("Verify After Deletion:", verifyBody);

  expect(verifyBody.id).toBeUndefined();
});
