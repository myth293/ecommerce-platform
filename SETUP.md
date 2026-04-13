# E-Commerce Assignment - Setup Guide

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will run on **http://localhost:5173** (or next available port)

---

## 📡 MockAPI.io Setup (REQUIRED for API Integration)

### Step-by-Step Instructions:

1. **Visit https://mockapi.io** and create a free account
2. **Click "Create Project"** and name it `ecommerce` (or any name you prefer)
3. **You'll receive a Base URL** like:
   ```
   https://YOUR_PROJECT_ID.mockapi.io/api/v1
   ```

4. **Update `src/services/mockAPI.js`** - Replace `YOUR_PROJECT_ID`:
   ```javascript
   export const MOCKAPI_BASE_URL = 'https://YOUR_PROJECT_ID.mockapi.io/api/v1/ecommerce';
   ```

5. **First Load**: When you run the app, it will automatically create all 25 products in MockAPI

### ✅ Features After Setup:
- ✅ All product data fetched from MockAPI
- ✅ Add, Edit, Delete products sync to MockAPI
- ✅ Data persists online
- ✅ Real images from Unsplash (no placeholder URLs)

---

## 🖼️ Image Fix

Images are now fetched from **Unsplash** (real, working URLs) instead of placeholder URLs. All product images will display correctly.

---

## 📊 Architecture

### Global State (Redux):
- **Products**: Async thunks for CRUD operations
- **Cart**: Persisted to localStorage

### Local State (useState):
- Filters (category, price, rating, stock, search)
- View modes (grid/list)
- Modal and form states

### Features:
✅ Product Catalog with advanced filtering  
✅ Admin Panel with full CRUD operations  
✅ Shopping Cart with persistence  
✅ Responsive design (mobile, tablet, desktop)  
✅ Animations and micro-interactions  
✅ MockAPI integration for data management

---

## 🔄 Project Structure

```
src/
├── App.jsx (Redux Provider setup)
├── main.jsx
├── index.css & App.css (Global styles)
├── components/
│   ├── Navigation.jsx
│   ├── ProductCard.jsx
│   └── Cart.jsx
├── pages/
│   ├── Catalog.jsx (with filters)
│   └── AdminPanel.jsx (CRUD)
├── redux/
│   ├── store.js
│   └── slices/
│       ├── productSlice.js (async thunks)
│       └── cartSlice.js
└── services/
    └── mockAPI.js (API calls)
```

---

## 🎯 MUST-HAVE Features Implemented

### ✅ Product Catalog (Customer View)
- Grid/List toggle view with smooth transitions
- Advanced nested filtering (Category → Subcategory → Brand)
- Price range slider with live updates
- Rating filter (4+, 3+, 2+, 1+ stars)
- In-stock/Out-of-stock toggle
- Real-time search with debouncing
- Sort by Price, Rating, Newest
- Responsive product cards with hover effects
- Lazy loading images
- Stock status badges and discount badges

### ✅ Admin Panel (Product Management)
- Paginated product list (10/20/50 items per page)
- Quick actions: Edit, Delete, Duplicate
- Bulk selection for batch operations
- Add/Edit product modal with form validation
- All CRUD operations with API persistence

### ✅ Shopping Cart (Customer View)
- Cart icon with badge showing item count
- Badge bounce animation
- Cart drawer sliding from right
- Quantity adjustment (+/- buttons)
- Remove item option
- Subtotal & total calculations
- Checkout functionality
- Cart persists via localStorage

### ✅ UI/UX
- Modern, clean design system
- Animations & micro-interactions (critical!)
- Responsive design (mobile-first)
- Accessibility (keyboard navigation, ARIA labels)
- Loading states and error handling

---

## 🛠️ Tech Stack

- **Vite** - Fast build tool
- **React** - UI framework
- **Redux Toolkit** - Global state management
- **Ant Design** - UI component library
- **React Router** - Navigation
- **MockAPI.io** - Backend API (no server needed)
- **Unsplash** - Product images

---

## 📝 Notes

- App works offline with localStorage fallback if MockAPI is not configured
- Images are real URLs from Unsplash - they will display correctly
- All data persists to localStorage as backup
- First load will take a moment to populate MockAPI with 25 products

---

