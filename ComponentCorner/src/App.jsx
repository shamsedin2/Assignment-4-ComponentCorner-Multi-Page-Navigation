import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import CartPage from "./pages/CartPage";

import "./App.css";

const CART_STORAGE_KEY = "componentcorner_cart_v1";

function App() {
  // ✅ Products Data Array (inside App, outside return)
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 99.99,
      image: "https://placehold.co/600x400",
      description: "Premium noise-cancelling headphones with 30-hour battery life",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 249.99,
      image: "https://placehold.co/600x400",
      description: "Fitness tracker with heart rate monitor and GPS",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: 79.99,
      image: "https://placehold.co/600x400",
      description: "Portable waterproof speaker with 360-degree sound",
    },
    {
      id: 4,
      name: "Laptop Stand",
      price: 49.99,
      image: "https://placehold.co/600x400",
      description: "Ergonomic aluminum stand for laptops and tablets",
    },
    {
      id: 5,
      name: "Webcam",
      price: 129.99,
      image: "https://placehold.co/600x400",
      description: "4K webcam with auto-focus and noise reduction",
    },
    {
      id: 6,
      name: "Mechanical Keyboard",
      price: 159.99,
      image: "https://placehold.co/600x400",
      description: "RGB backlit keyboard with custom switches",
    },
  ];

  // ✅ Cart state
  const [cart, setCart] = useState([]);

  // ✅ Load cart from localStorage (persistence)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) setCart(JSON.parse(stored));
    } catch (err) {
      console.warn("Failed to load cart from localStorage:", err);
    }
  }, []);

  // ✅ Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.warn("Failed to save cart to localStorage:", err);
    }
  }, [cart]);

  // ✅ Add to cart
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    console.log("Added to cart:", product.name);
  };

  // ✅ Remove ONE item using filter (by index)
  const removeFromCartByIndex = (removeIndex) => {
    setCart((prev) => prev.filter((_, i) => i !== removeIndex));
  };

  // ✅ Total using reduce
  const total = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  }, [cart]);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Header storeName="ComponentCorner" cartCount={cart.length} />

        <main className="main">
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route
              path="/products"
              element={<ProductsPage products={products} addToCart={addToCart} />}
            />

            <Route
              path="/products/:id"
              element={
                <ProductDetailsPage products={products} addToCart={addToCart} />
              }
            />

            <Route
              path="/cart"
              element={
                <CartPage
                  cart={cart}
                  removeFromCartByIndex={removeFromCartByIndex}
                  total={total}
                />
              }
            />

            {/* fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer copyright="2026 ComponentCorner" email="support@componentcorner.com" />
      </div>
    </BrowserRouter>
  );
}

export default App;
