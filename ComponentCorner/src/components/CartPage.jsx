// src/pages/CartPage.jsx
import React from "react";
import CartItem from "../components/CartItem";

export default function CartPage({ cartItems, products, removeFromCart }) {
  const cartWithDetails = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return { ...item, product };
  });

  const total = cartWithDetails.reduce((sum, item) => {
    const price = item.product?.price ?? 0;
    return sum + price * item.quantity;
  }, 0);

  return (
    <main className="container mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold">Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="mt-6 text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <div className="mt-8 grid gap-4">
            {cartWithDetails.map((item) => (
              <CartItem
                key={item.productId}
                item={item}
                product={item.product}
                onRemove={() => removeFromCart(item.productId)}
              />
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between rounded-xl bg-white p-6 shadow">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-lg font-bold">${total.toFixed(2)}</span>
          </div>
        </>
      )}
    </main>
  );
}
