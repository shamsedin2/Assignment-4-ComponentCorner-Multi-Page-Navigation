// src/components/Header.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header({ cartCount }) {
  return (
    <header className="shadow bg-white">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">
          ComponentCorner
        </Link>

        <nav className="flex items-center gap-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "font-semibold underline" : "text-gray-700"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/products"
            className={({ isActive }) =>
              isActive ? "font-semibold underline" : "text-gray-700"
            }
          >
            Products
          </NavLink>

          <Link to="/cart" className="relative font-semibold">
            Cart
            <span className="ml-2 rounded-full px-2 py-1 text-sm bg-black text-white">
              {cartCount ?? 0}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
