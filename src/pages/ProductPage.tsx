import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadProductById } from "../store/slices/productsSlice";
import Loader from "../components/common/Loader";
import { addToCart } from "../store/slices/cartSlice";
import { addToWishlist } from "../store/slices/wishlistSlice";

const ProductPage: React.FC = () => {
  const { id } = useParams();
  const pid = Number(id);
  const dispatch = useAppDispatch();
  const { current: product, loading } = useAppSelector((s) => s.products);
  const wishlist = useAppSelector((s) => s.wishlist.items);
  const inWishlist = product ? wishlist.includes(product.id) : false;

  useEffect(() => {
    if (pid) dispatch(loadProductById(pid));
  }, [dispatch, pid]);

  if (loading || !product) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <img src={product.image} alt={product.name} className="w-full h-80 object-cover rounded" />
      </div>

      <div>
        <h2 className="text-2xl font-semibold">{product.name}</h2>
        <div className="text-xl text-indigo-600">${product.price.toFixed(2)}</div>
        <div className="text-sm text-gray-500 mt-2">{product.category}</div>
        <p className="mt-4 text-gray-700">{product.description || "No description available."}</p>

        <div className="mt-6 flex items-center gap-3">
          <button onClick={() => dispatch(addToCart({ productId: product.id, qty: 1, price: product.price }))} disabled={product.stock<=0}
            className={`px-4 py-2 rounded ${product.stock<=0 ? "bg-gray-200 text-gray-500" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>
            Add to Cart
          </button>

          <button onClick={() => dispatch(addToWishlist(product.id))} disabled={product.stock<=0}
            className={`px-3 py-2 rounded ${inWishlist ? "bg-yellow-400 text-black" : "bg-gray-100 hover:bg-gray-200"}`}>
            {inWishlist ? "Saved" : "Add to Wishlist"}
          </button>

          {product.stock <= 0 && <span className="text-sm text-red-600">Out of stock</span>}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
