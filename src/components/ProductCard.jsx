import React from "react";
import Price from "./Price";
import { Link } from "react-router-dom";
import { useCart } from "../store/cart-context";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="w-80 rounded-lg mx-auto border-2 border-primary shadow-lg shadow-primary/20 overflow-hidden flex flex-col bg-gray-900 hover:border-lighter hover:shadow-xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300">
      <Link
        to={`/products/${product.productId}`}
        state={{ product }}
        className="relative w-full h-80 border-b-2 border-primary overflow-hidden group"
      >
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </Link>
      <div className="relative h-52 p-5 flex flex-col font-primary">
        <h2 className="text-2xl font-bold text-white mb-3 hover:text-primary transition-colors duration-200">
          {product.name}
        </h2>
        <p className="text-base text-lighter mb-4 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-auto gap-3">
          <div className="bg-primary/20 border-2 border-primary text-primary font-bold text-lg py-2 px-5 rounded-md">
            <Price currency="$" price={product.price} />
          </div>
          <button
            className="bg-primary text-white font-semibold text-sm py-2.5 px-6 rounded-md hover:bg-lighter hover:scale-105 active:scale-95 transition-all duration-200 shadow-md shadow-primary/30"
            onClick={() => addToCart(product, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
