// ============================================
// BULK ADD PRODUCTS TO MOCKAPI
// ============================================
// Use this script to add all sample products to MockAPI.io
//
// HOW TO USE:
// 1. Open http://localhost:5174 in browser
// 2. Press F12 → Console tab
// 3. Copy this entire script
// 4. Paste in console and press Enter
// 5. Wait for all products to be added ✅
//
// Prerequisites:
// - Have a "products" resource created in MockAPI
// - Update MOCKAPI_URL below with your project ID

const MOCKAPI_URL = 'https://69dcaa2884f912a26403f93c.mockapi.io/products';

const products = [
  {"name": "Wireless Headphones", "price": 89.99, "category": "Electronics", "subcategory": "Audio", "brand": "SoundTech", "stock": 15, "rating": 4.5, "discount": 10, "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", "description": "Premium wireless headphones with noise cancellation"},
  {"name": "USB-C Cable", "price": 12.99, "category": "Electronics", "subcategory": "Cables", "brand": "TechLink", "stock": 50, "rating": 4, "discount": 0, "image": "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=300&h=300&fit=crop", "description": "Durable USB-C charging and data cable"},
  {"name": "4K Webcam", "price": 149.99, "category": "Electronics", "subcategory": "Cameras", "brand": "ClearView", "stock": 8, "rating": 4.8, "discount": 15, "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=300&fit=crop", "description": "Professional 4K webcam for streaming"},
  {"name": "Portable Charger", "price": 34.99, "category": "Electronics", "subcategory": "Power", "brand": "PowerMax", "stock": 25, "rating": 4.3, "discount": 5, "image": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=300&h=300&fit=crop", "description": "20000mAh portable power bank"},
  {"name": "Smart Speaker", "price": 79.99, "category": "Electronics", "subcategory": "Smart Home", "brand": "VoiceAI", "stock": 0, "rating": 4.2, "discount": 0, "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=300&fit=crop", "description": "Voice-controlled smart speaker"},
  {"name": "Mechanical Keyboard", "price": 119.99, "category": "Electronics", "subcategory": "Accessories", "brand": "KeyMaster", "stock": 12, "rating": 4.6, "discount": 8, "image": "https://images.unsplash.com/photo-1587829191301-72a7e8f1dd3f?w=300&h=300&fit=crop", "description": "Professional mechanical keyboard with RGB lighting"},
  {"name": "Wireless Mouse", "price": 34.99, "category": "Electronics", "subcategory": "Accessories", "brand": "TechPro", "stock": 42, "rating": 4.1, "discount": 10, "image": "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=300&fit=crop", "description": "Precision wireless mouse with ergonomic design"},
  {"name": "Monitor Stand", "price": 49.99, "category": "Electronics", "subcategory": "Accessories", "brand": "DeskPro", "stock": 8, "rating": 4.2, "discount": 5, "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop", "description": "Adjustable monitor stand for better ergonomics"},
  {"name": "Cotton T-Shirt", "price": 24.99, "category": "Fashion", "subcategory": "Tops", "brand": "StyleWear", "stock": 40, "rating": 4.1, "discount": 20, "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop", "description": "100% organic cotton comfortable t-shirt"},
  {"name": "Denim Jeans", "price": 54.99, "category": "Fashion", "subcategory": "Bottoms", "brand": "DenimCo", "stock": 20, "rating": 4.4, "discount": 15, "image": "https://images.unsplash.com/photo-1542272604-787c62d465d1?w=300&h=300&fit=crop", "description": "Classic blue denim jeans with perfect fit"},
  {"name": "Leather Jacket", "price": 199.99, "category": "Fashion", "subcategory": "Outerwear", "brand": "LeatherPro", "stock": 5, "rating": 4.7, "discount": 10, "image": "https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=300&h=300&fit=crop", "description": "Premium genuine leather jacket"},
  {"name": "Sneakers", "price": 89.99, "category": "Fashion", "subcategory": "Footwear", "brand": "StepStyle", "stock": 30, "rating": 4.6, "discount": 25, "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", "description": "Comfortable casual sneakers for everyday wear"},
  {"name": "Running Shoes", "price": 109.99, "category": "Fashion", "subcategory": "Footwear", "brand": "StepStyle", "stock": 25, "rating": 4.5, "discount": 20, "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", "description": "Professional running shoes for athletes"},
  {"name": "Wool Sweater", "price": 64.99, "category": "Fashion", "subcategory": "Tops", "brand": "CozyWear", "stock": 16, "rating": 4.3, "discount": 12, "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop", "description": "Warm wool sweater perfect for winter"},
  {"name": "Summer Dress", "price": 44.99, "category": "Fashion", "subcategory": "Dresses", "brand": "DressUp", "stock": 12, "rating": 4.3, "discount": 0, "image": "https://images.unsplash.com/photo-1595777712802-5fbf5260f9d4?w=300&h=300&fit=crop", "description": "Lightweight summer dress with beautiful design"},
  {"name": "Winter Coat", "price": 159.99, "category": "Fashion", "subcategory": "Outerwear", "brand": "WarmStyle", "stock": 7, "rating": 4.6, "discount": 0, "image": "https://images.unsplash.com/photo-1539533057440-7814baea1002?w=300&h=300&fit=crop", "description": "Warm winter coat with insulation"},
  {"name": "Sunglasses", "price": 74.99, "category": "Fashion", "subcategory": "Accessories", "brand": "StyleView", "stock": 19, "rating": 4.3, "discount": 20, "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop", "description": "UV protection sunglasses with stylish design"},
  {"name": "React Guide", "price": 39.99, "category": "Books", "subcategory": "Programming", "brand": "TechPress", "stock": 18, "rating": 4.5, "discount": 0, "image": "https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=300&h=300&fit=crop", "description": "Complete guide to React development"},
  {"name": "Design Patterns", "price": 44.99, "category": "Books", "subcategory": "Programming", "brand": "CodeBooks", "stock": 10, "rating": 4.7, "discount": 5, "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=300&fit=crop", "description": "Software design patterns explained clearly"},
  {"name": "Python Book", "price": 49.99, "category": "Books", "subcategory": "Programming", "brand": "CodeBooks", "stock": 28, "rating": 4.4, "discount": 15, "image": "https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=300&h=300&fit=crop", "description": "Comprehensive Python programming guide"},
  {"name": "Business Strategy", "price": 32.99, "category": "Books", "subcategory": "Business", "brand": "BusinessHub", "stock": 22, "rating": 4.2, "discount": 10, "image": "https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=300&h=300&fit=crop", "description": "Modern business strategy playbook"},
  {"name": "Fiction Novel", "price": 28.99, "category": "Books", "subcategory": "Fiction", "brand": "PageTurner", "stock": 35, "rating": 4.4, "discount": 0, "image": "https://images.unsplash.com/photo-1507842217343-583f7270bfba?w=300&h=300&fit=crop", "description": "Bestselling fiction novel you won't put down"},
  {"name": "Self-Help Book", "price": 19.99, "category": "Books", "subcategory": "Self-Help", "brand": "GrowthBooks", "stock": 45, "rating": 4.0, "discount": 15, "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=300&fit=crop", "description": "Personal development and growth guide"},
  {"name": "Web Development Course", "price": 99.99, "category": "Books", "subcategory": "Programming", "brand": "TechAcademy", "stock": 100, "rating": 4.8, "discount": 30, "image": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=300&fit=crop", "description": "Complete web development course materials"}
];

async function bulkAddProducts() {
  console.log(`🚀 Starting bulk add of ${products.length} products...`);
  console.log(`📍 Endpoint: ${MOCKAPI_URL}\n`);

  let success = 0;
  let failed = 0;

  for (let i = 0; i < products.length; i++) {
    try {
      const response = await fetch(MOCKAPI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(products[i])
      });

      if (response.ok) {
        success++;
        console.log(`✅ [${i + 1}/${products.length}] ${products[i].name}`);
      } else {
        failed++;
        console.error(`❌ [${i + 1}/${products.length}] ${products[i].name} - Status: ${response.status}`);
      }
    } catch (error) {
      failed++;
      console.error(`❌ [${i + 1}/${products.length}] ${products[i].name} - ${error.message}`);
    }

    // Delay to avoid rate limiting (200ms between requests)
    await new Promise(resolve => setTimeout(resolve, 200));
  }

  console.log(`\n========================================`);
  console.log(`✅ Success: ${success}/${products.length}`);
  console.log(`❌ Failed: ${failed}/${products.length}`);
  console.log(`========================================`);
  console.log(`\n🎉 Done! Refresh the page to see products in the app.`);
}

// Execute the function
bulkAddProducts();
