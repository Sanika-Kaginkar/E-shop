import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CartPage = ({ setCartCount }) => {
  const [cart, setCart] = useState([]);

  // Initialize cart from localStorage if available
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
    setCartCount(storedCart.length); // Update the cart count when the component mounts
  }, [setCartCount]);

  // Remove product from cart
  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.id !== productId);
    setCart(updatedCart);
    setCartCount(updatedCart.length); // Update cart count after removal
    localStorage.setItem("cart", JSON.stringify(updatedCart)); // Save updated cart to localStorage
  };

  // Add product to cart
  const addToCart = (product) => {
    const updatedCart = [...cart, product];
    setCart(updatedCart);
    setCartCount(updatedCart.length); // Update cart count after addition
    localStorage.setItem("cart", JSON.stringify(updatedCart)); // Save updated cart to localStorage
  };

  return (
    <div className="container mx-auto py-12">
      <h2 className="text-xl font-semibold">Your Cart</h2>
      {cart.length > 0 ? (
        <ul>
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between items-center mt-4">
              <span>{item.title}</span>
              <span className="font-bold">${item.price}</span> {/* Display price */}
              <button
                className="bg-red-500 text-white py-2 px-4 rounded-full"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>Your cart is empty.</p>
      )}

      <div className="mt-8">
        <Link to="/products" className="bg-blue-500 text-white py-2 px-4 rounded">
          Back to Products
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
