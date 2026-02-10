// src/pages/HomePage.jsx
import React from "react";
// If you already have a Hero component, use this instead:
// import Hero from "../components/Hero";

export default function HomePage() {
  return (
    <main className="container mx-auto px-6 py-10">
      {/* Replace this section with your existing Hero component/code */}
      <section className="rounded-2xl p-10 shadow-md bg-white">
        <h2 className="text-3xl font-bold">Welcome to ComponentCorner</h2>
        <p className="mt-3 text-gray-600">
          Build your store with reusable components, clean UI, and smooth navigation.
        </p>
      </section>

      <section className="mt-10">
        <h3 className="text-2xl font-semibold">Why Shop with Us?</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          <li className="rounded-xl p-6 shadow bg-white">
            <h4 className="font-semibold">Quality Components</h4>
            <p className="mt-2 text-gray-600">
              Products are displayed with consistent, reusable UI.
            </p>
          </li>
          <li className="rounded-xl p-6 shadow bg-white">
            <h4 className="font-semibold">Fast Navigation</h4>
            <p className="mt-2 text-gray-600">
              React Router keeps everything smooth without page reloads.
            </p>
          </li>
          <li className="rounded-xl p-6 shadow bg-white">
            <h4 className="font-semibold">Cart That Sticks</h4>
            <p className="mt-2 text-gray-600">
              localStorage saves your cart even if you refresh.
            </p>
          </li>
        </ul>
      </section>
    </main>
  );
}
