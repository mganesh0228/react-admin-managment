import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { placeOrder } from "../store/slices/ordersSlice";
import { clearCart } from "../store/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import type { Address } from "../types";

/**
 * Checkout:
 * - choose address (we'll use auth.user.addresses if available)
 * - confirm order (create order with status "On Process"), save to json-server via placeOrder thunk
 */

const CheckoutPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const cartItems = useAppSelector((s) => s.cart.items);
  const products = useAppSelector((s) => s.products.list);
  const auth = useAppSelector((s) => s.auth);

  const userAddresses = (auth.user?.addresses || []) as Address[];
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(userAddresses[0] || null);
  const [newAddress, setNewAddress] = useState<Address | null>(null);

  const total = cartItems.reduce((acc, it) => {
    const p = products.find((x) => x.id === it.productId);
    return acc + (p ? p.price * it.qty : (it.price || 0) * it.qty);
  }, 0);

  const handleConfirm = async () => {
    if (!auth.user) {
      alert("You must be signed in to place an order.");
      navigate("/dashboard");
      return;
    }
    const address = selectedAddress || newAddress;
    if (!address) {
      alert("Please select or add an address.");
      return;
    }

    const orderPayload = {
      userId: auth.user.uid,
      products: cartItems.map((it) => ({ productId: it.productId, qty: it.qty, price: (products.find(p=>p.id===it.productId)?.price || it.price || 0) })),
      address,
      total,
      status: "On Process" as const,
    };

    try {
      await dispatch(placeOrder(orderPayload)).unwrap();
      dispatch(clearCart());
      navigate("/dashboard");
    } catch (err) {
      console.error("Order failed", err);
      alert("Failed to place order");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>

      <div className="bg-white p-4 rounded shadow-sm">
        <h3 className="font-medium mb-2">Select Address</h3>
        {userAddresses.length ? (
          <div className="space-y-2 mb-4">
            {userAddresses.map((a) => (
              <label key={a.id} className={`block border p-3 rounded ${selectedAddress?.id === a.id ? "border-indigo-400 bg-indigo-50" : ""}`}>
                <input type="radio" name="address" checked={selectedAddress?.id === a.id} onChange={()=>setSelectedAddress(a)} />
                <div className="ml-3">
                  <div className="font-semibold">{a.label || a.line1}</div>
                  <div className="text-sm text-gray-600">{a.line1} {a.line2} — {a.city}</div>
                </div>
              </label>
            ))}
          </div>
        ) : (
          <div className="text-sm text-gray-600 mb-4">No saved addresses. Add one below.</div>
        )}

        <div className="mb-4">
          <h4 className="font-medium">Add new address (optional)</h4>
          <input className="w-full border rounded px-3 py-2 my-2" placeholder="Line 1" onChange={(e)=>setNewAddress({...newAddress, line1: e.target.value} as any)} />
          <input className="w-full border rounded px-3 py-2 my-2" placeholder="City" onChange={(e)=>setNewAddress({...newAddress, city: e.target.value} as any)} />
        </div>

        <div className="text-right">
          <div className="mb-2 font-semibold">Total: ${total.toFixed(2)}</div>
          <button onClick={handleConfirm} className="px-4 py-2 bg-indigo-600 text-white rounded">Confirm Order</button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
