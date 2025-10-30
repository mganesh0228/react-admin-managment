import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadOrders } from "../store/slices/ordersSlice";
import WishlistItem from "../components/dashboard/WishlistItem";
import CartItem from "../components/dashboard/CartItem";
import OrderCard from "../components/dashboard/OrderCard";

/**
 * Dashboard shows tabs:
 * - Wishlist
 * - Cart
 * - Orders
 */
const Dashboard: React.FC = () => {
  const [tab, setTab] = useState<"wishlist"|"cart"|"orders">("orders");
  const dispatch = useAppDispatch();
  const auth = useAppSelector((s) => s.auth);
  const wishlist = useAppSelector((s) => s.wishlist.items);
  const cart = useAppSelector((s) => s.cart.items);
  const orders = useAppSelector((s) => s.orders.list);

  useEffect(() => {
    // load orders for this user
    if (auth.user) {
      dispatch(loadOrders({ userId: auth.user.uid }));
    } else {
      dispatch(loadOrders()); // load all (admin) or none; json-server supports query by userId
    }
  }, [dispatch, auth.user]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">My Dashboard</h2>

      <div className="flex items-center gap-3 mb-4">
        <button onClick={()=>setTab("orders")} className={`px-3 py-1 rounded ${tab==="orders" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>Orders</button>
        <button onClick={()=>setTab("cart")} className={`px-3 py-1 rounded ${tab==="cart" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>Cart</button>
        <button onClick={()=>setTab("wishlist")} className={`px-3 py-1 rounded ${tab==="wishlist" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>Wishlist</button>
      </div>

      <div>
        {tab==="orders" && (
          <div className="space-y-3">
            {orders.filter(o => !auth.user || o.userId === auth.user.uid).length===0 && <div className="text-gray-600">No orders yet.</div>}
            {orders.filter(o => !auth.user || o.userId === auth.user.uid).map(o => <OrderCard key={o.id} order={o} />)}
          </div>
        )}

        {tab==="cart" && (
          <div className="space-y-3">
            {cart.length===0 && <div className="text-gray-600">Your cart is empty.</div>}
            {cart.map(it => <CartItem key={it.productId} productId={it.productId} qty={it.qty} price={it.price} />)}
          </div>
        )}

        {tab==="wishlist" && (
          <div className="space-y-3">
            {wishlist.length===0 && <div className="text-gray-600">Your wishlist is empty.</div>}
            {wishlist.map(id => <WishlistItem key={id} productId={id} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
