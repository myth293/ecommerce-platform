// ✅ SETUP: Replace with your actual MockAPI project ID
// Your project ID: 69dcaa2884f912a26403f93c (example from your setup)
// Full base URL: https://69dcaa2884f912a26403f93c.mockapi.io

export const MOCKAPI_BASE_URL = 'https://69dcaa2884f912a26403f93c.mockapi.io';

export const fetchProductsFromAPI = async () => {
  try {
    const response = await fetch(`${MOCKAPI_BASE_URL}/products`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return await response.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const createProductAPI = async (product) => {
  try {
    const response = await fetch(`${MOCKAPI_BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    return await response.json();
  } catch (error) {
    console.error('Error creating product:', error);
    throw error;
  }
};

export const updateProductAPI = async (id, updates) => {
  try {
    const response = await fetch(`${MOCKAPI_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    return await response.json();
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
};

export const deleteProductAPI = async (id) => {
  try {
    await fetch(`${MOCKAPI_BASE_URL}/products/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
};
