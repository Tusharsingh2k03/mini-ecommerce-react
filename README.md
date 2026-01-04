# Mini E-Commerce Product & Cart (React)

This project is a small e-commerce UI built using **React (Functional Components)** as part of a technical assignment.

## 🚀 Features

### Product Listing
- Displays 15 products in a grid layout
- Shows product name, price, category, and stock status
- "Add to Cart" button disabled for out-of-stock products

### Filters & Search
- Search products by name
- Filter products by category
- Sort products by price (Low → High, High → Low)
- Clear all filters
- Filters work together seamlessly

### Cart Functionality
- Add items to cart
- Remove items from cart
- Update item quantity
- Quantity cannot exceed available stock
- Displays total items and total price
- Instant cart updates
- Empty cart state handled

### UI & State Handling
- Clean state management using React hooks
- Product list does not re-render unnecessarily
- Proper empty states for products and cart

## 🛠 Tech Stack
- React (Functional Components)
- Vite
- JavaScript (ES6)
- CSS (No UI libraries)

## ▶️ How to Run Locally

```bash
npm install
npm run dev
