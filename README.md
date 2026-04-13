# E-Commerce Assessment

An e-commerce application built with React and Redux, featuring a product catalog, shopping cart, and admin panel for product management.

## Features

### Customer Features
- **Product Catalog** - Browse products with grid/list view options
- **Advanced Filters** - Filter by category, subcategory, price range, and rating
- **Search** - Search products by name or brand
- **Shopping Cart** - Add/remove products, manage quantities, checkout
- **Product Details** - View detailed product information with zoomed images
- **Responsive Design** - Fully responsive on desktop, tablet, and mobile

### Admin Features
- **Product Management** - Add, edit, delete, and duplicate products
- **Bulk Operations** - Delete multiple products at once
- **Product Details** - Edit all product attributes including price, stock, rating, and images
- **Table Management** - Sortable and paginated product table

## Tech Stack

- **Frontend**: React 18
- **State Management**: Redux Toolkit
- **UI Framework**: Ant Design
- **Routing**: React Router
- **Backend API**: MockAPI.io
- **Styling**: CSS3
- **Build Tool**: Vite

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd E-commerceAssessment
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5174](http://localhost:5174) in your browser

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx       # Top navbar
│   ├── ProductCard.jsx      # Product card component
│   └── Cart.jsx             # Shopping cart drawer
├── pages/
│   ├── Catalog.jsx          # Product catalog page
│   └── AdminPanel.jsx       # Admin product management
├── redux/
│   ├── store.js             # Redux store
│   ├── slices/
│   │   ├── productSlice.js  # Product state
│   │   └── cartSlice.js     # Cart state
│   └── services/
│       └── mockAPI.js       # API integration
├── App.jsx
└── main.jsx
```

## Usage

### Customer Usage
1. Browse products in the **Catalog**
2. Use filters to narrow down products
3. Click zoom icon to view product details
4. Add items to cart
5. View cart and proceed to checkout

### Admin Usage
1. Navigate to **Admin** panel
2. View all products in table format
3. **Add Product** - Click "+" button
4. **Edit Product** - Click edit icon
5. **Delete Product** - Click delete icon with confirmation
6. **Duplicate Product** - Click copy icon
7. **Bulk Delete** - Select rows and delete multiple products

## API Integration

- **Base URL**: https://69dcaa2884f912a26403f93c.mockapi.io
- **Resource**: /products
- **Operations**: GET, POST, PUT, DELETE

### Bulk Add Products

To add all sample products:
1. Open browser console
2. Copy and run the script from `BULK_ADD_TO_MOCKAPI.js`

## Features Highlights

✨ **Modern UI** - Clean, Amazon-inspired dark navbar with blue accents
📱 **Mobile Responsive** - Works seamlessly on all devices
🔍 **Advanced Filtering** - Search, category, price, rating, and stock filters
🛒 **Cart Management** - Add/remove items, update quantities, checkout
📦 **Product Images** - Fallback placeholder for missing images
⚡ **Performance** - Optimized re-renders with React.memo

## License

This project is part of an e-commerce assessment.
