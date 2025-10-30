import React from "react";
import { useAppSelector } from "../store/hooks";
import WishlistItem from "../components/dashboard/WishlistItem";

const WishlistPage: React.FC = () => {
  const items = useAppSelector((s) => s.wishlist.items);

  if (!items.length) return <div className="text-center py-10 text-gray-600">Your wishlist is empty.</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Wishlist</h2>
      <div className="space-y-3">
        {items.map((id) => <WishlistItem key={id} productId={id} />)}
      </div>
    </div>
  );
};

export default WishlistPage;
