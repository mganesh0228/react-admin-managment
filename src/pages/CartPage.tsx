import React from "react";
import { useAppSelector } from "../store/hooks";
import CartItem from "../components/dashboard/CartItem";
import { Link, useNavigate } from "react-router-dom";

const CartPage: React.FC = () => {
  const items = useAppSelector((s) => s.cart.items);
  const products = useAppSelector((s) => s.products.list);
  const navigate = useNavigate();

  const total = items.reduce((acc, it) => {
    const p = products.find((x) => x.id === it.productId);
    return acc + (p ? p.price * it.qty : (it.price || 0) * it.qty);
  }, 0);

  if (!items.length) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-600">Your cart is empty.</p>
        <Link to="/" className="mt-4 inline-block px-4 py-2 bg-indigo-600 text-white rounded">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

      <div className="space-y-3">
        {items.map((it) => (
          <CartItem key={it.productId} productId={it.productId} qty={it.qty} price={it.price} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg font-semibold">Total: ${total.toFixed(2)}</div>
        <div>
          <button onClick={() => navigate("/checkout")} className="px-4 py-2 bg-indigo-600 text-white rounded">Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
