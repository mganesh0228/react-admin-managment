import React from "react";
import ProductList from "../components/products/ProductList";

const Home: React.FC = () => {
  return (
    <div>
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Products</h1>
        <p className="text-sm text-gray-600">Browse available products</p>
      </header>

      <ProductList />
    </div>
  );
};

export default Home;
