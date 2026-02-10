// src/pages/ProductsPage.jsx
import React from "react";
import ProductCard from "../components/ProductCard";

export default function ProductsPage({ products, addToCart }) {
  return (
    <main className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold">Products</h2>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            price={p.price}
            image={p.image}
            description={p.description}
            onAddToCart={() => addToCart(p.id)}
          />
        ))}
      </div>
    </main>
  );
}
