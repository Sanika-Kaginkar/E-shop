// ProductDetails.js
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ProductDetails = () => {
  const { id } = useParams(); // Extracting the product ID from the URL
  const navigate = useNavigate(); // For navigation
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch product details from the API
  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch product details.");
        }
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  // Update count
  useEffect(() => {
      localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

  if (loading) return <div className="text-center mt-12">Loading...</div>;
  if (error) return <div className="text-center mt-12 text-red-500">{error}</div>;

  return (
    <div className="container mx-auto py-12">
      <button
        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded mb-6"
        onClick={() => navigate(-1)} // Navigate to the previous page
      >
        Back
      </button>

      {product && (
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-96 object-contain bg-gray-100"
          />
          <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">{product.title}</h1>
            <p className="text-gray-700 text-lg">{product.description}</p>
            <p className="text-gray-900 font-bold text-xl mt-4">${product.price}</p>
            <div className="mt-6">
              <button
                className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
                onClick={() => alert(`${product.title} added to cart!`)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
