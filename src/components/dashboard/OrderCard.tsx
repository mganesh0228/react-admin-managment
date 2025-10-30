import React from "react";
import type { Order } from "../../types";

const OrderCard: React.FC<{ order: Order }> = ({ order }) => {
  return (
    <div className="border rounded p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">Order #{order.id}</div>
          <div className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</div>
        </div>
        <div className="text-sm">
          <span className="px-2 py-1 rounded bg-yellow-100 text-yellow-800">{order.status}</span>
        </div>
      </div>

      <div className="mt-3">
        {order.products.map((p) => (
          <div key={p.productId} className="flex items-center justify-between text-sm py-1 border-t">
            <div>Product ID: {p.productId} × {p.qty}</div>
            <div>${(p.price * p.qty).toFixed(2)}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 text-right font-semibold">Total: ${order.total.toFixed(2)}</div>
    </div>
  );
};

export default OrderCard;
