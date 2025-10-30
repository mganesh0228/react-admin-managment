import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadOrders, changeOrderStatus } from "../store/slices/ordersSlice";

/**
 * Admin panel simulation:
 * - show all orders
 * - change status On Process -> Shipped -> Delivered
 * For simplicity, we assume current user is admin via auth.user.role === 'admin'.
 */
const AdminPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector((s) => s.orders.list);
  const auth = useAppSelector((s) => s.auth);

  useEffect(() => {
    dispatch(loadOrders());
  }, [dispatch]);

  const nextStatus = (status: string) => {
    if (status === "On Process") return "Shipped";
    if (status === "Shipped") return "Delivered";
    return status;
  };

  const handleAdvance = (id: number, status: any) => {
    const n = nextStatus(status);
    if (n === status) return;
    dispatch(changeOrderStatus({ id, status: n as any }));
  };

  if (auth.user?.role !== "admin") {
    return <div className="text-center py-10 text-gray-600">You are not authorized to view this page.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Admin — Orders</h2>

      <div className="space-y-3">
        {orders.length===0 && <div className="text-gray-600">No orders found.</div>}

        {orders.map((o) => (
          <div key={o.id} className="border rounded p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">Order #{o.id}</div>
                <div className="text-sm text-gray-500">User: {o.userId}</div>
              </div>

              <div className="text-sm">
                <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800">{o.status}</span>
              </div>
            </div>

            <div className="mt-3 text-right">
              {o.status !== "Delivered" && (
                <button onClick={() => handleAdvance(o.id, o.status)} className="px-3 py-1 bg-indigo-600 text-white rounded">Advance to {nextStatus(o.status)}</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;
