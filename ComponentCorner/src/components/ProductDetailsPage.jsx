// src/pages/ProductDetailsPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

export default function ProductDetailsPage({ products, addToCart }) {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
      <main className="container mx-auto px-6 py-10">
        <p className="text-gray-600">Product not found.</p>
        <Link className="text-blue-600 underline" to="/products">
          Back to Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-6 py-10">
      <Link className="text-blue-600 underline" to="/products">
        ← Back to Products
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl shadow bg-white object-cover"
        />

        <div className="rounded-2xl bg-white p-8 shadow">
          <h2 className="text-3xl font-bold">{product.name}</h2>
          <p className="mt-3 text-gray-600">{product.description}</p>
          <p className="mt-6 text-2xl font-bold">${product.price}</p>

          <button
            className="mt-6 rounded-xl px-6 py-3 shadow font-semibold bg-black text-white"
            onClick={() => addToCart(product.id)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </main>
  );
}
