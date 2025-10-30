import React from "react";
import type { Product } from "../../types";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { addToWishlist } from "../../store/slices/wishlistSlice";

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector((s) => s.wishlist.items);
  const inWishlist = wishlist.includes(product.id);

  const handleAddToCart = () => {
    if (product.stock <= 0) return;
    dispatch(addToCart({ productId: product.id, qty: 1, price: product.price }));
  };

  const handleAddToWishlist = () => {
    if (product.stock <= 0) return;
    dispatch(addToWishlist(product.id));
  };

  return (
    <div className="border rounded-md bg-white shadow-sm overflow-hidden">
      <Link to={`/product/${product.id}`}>
        <img src={product.image || `https://via.placeholder.com/400x300?text=${encodeURIComponent(product.name)}`} alt={product.name} className="w-full h-44 object-cover" />
      </Link>

      <div className="p-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm">{product.name}</h3>
          <span className="text-sm text-gray-600">${product.price.toFixed(2)}</span>
        </div>

        <p className="text-xs text-gray-500 mt-1">{product.category}</p>

        <div className="mt-3 flex items-center justify-between">
          {product.stock <= 0 ? (
            <span className="text-xs px-2 py-1 bg-red-100 text-red-600 rounded">Out of Stock</span>
          ) : (
            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">In stock: {product.stock}</span>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={handleAddToCart}
              className={`px-3 py-1 text-xs rounded ${product.stock<=0 ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
              disabled={product.stock <= 0}
            >
              Add
            </button>

            <button
              onClick={handleAddToWishlist}
              className={`px-2 py-1 text-xs rounded ${product.stock<=0 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : inWishlist ? "bg-yellow-400 text-black" : "bg-gray-100 hover:bg-gray-200"}`}
              disabled={product.stock <= 0}
            >
              ♥
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
