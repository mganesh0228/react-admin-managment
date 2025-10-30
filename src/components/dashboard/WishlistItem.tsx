import React from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { removeFromWishlist } from "../../store/slices/wishlistSlice";
import { addToCart } from "../../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";

const WishlistItem: React.FC<{ productId: number }> = ({ productId }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const product = useAppSelector((s) => s.products.list.find((p) => p.id === productId));
  if (!product) return null;

  return (
    <div className="flex items-center gap-4 border rounded p-3">
      <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" onClick={() => navigate(`/product/${product.id}`)} />
      <div className="flex-1">
        <div className="font-semibold">{product.name}</div>
        <div className="text-sm text-gray-500">${product.price.toFixed(2)}</div>
      </div>

      <div className="flex items-center gap-2">
        <button className="px-3 py-1 bg-indigo-600 text-white rounded" onClick={() => dispatch(addToCart({ productId: product.id, qty: 1, price: product.price }))} disabled={product.stock<=0}>
          Add to Cart
        </button>
        <button className="text-red-600" onClick={() => dispatch(removeFromWishlist(productId))}>Remove</button>
      </div>
    </div>
  );
};

export default WishlistItem;
