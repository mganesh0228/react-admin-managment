import React, { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { loadProducts } from "../../store/slices/productsSlice";

/**
 * Simple local filter: search by name, sort dropdown (price asc/desc, name, category)
 * For performance you'd use query params and server-side filtering; here we call loadProducts without params
 */
const ProductFilters: React.FC = () => {
  const dispatch = useAppDispatch();
  const allProducts = useAppSelector((s) => s.products.list);

  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<string>("");

  useEffect(() => {
    // initial load once (ProductList also loads)
    if (!allProducts.length) dispatch(loadProducts());
  }, [dispatch]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = allProducts;
    if (q) out = out.filter((p) => p.name.toLowerCase().includes(q));
    if (sort === "price_asc") out = [...out].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") out = [...out].sort((a, b) => b.price - a.price);
    if (sort === "name") out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "category") out = [...out].sort((a, b) => a.category.localeCompare(b.category));
    return out;
  }, [allProducts, query, sort]);

  // We'll push filtered result back to products slice by dispatching a local action would be more correct,
  // but to keep it simple, we can render a small preview and let ProductList still use server results.
  // For now we dispatch loadProducts when query is empty, but show filtered results via a small context.
  // To keep UI consistent, emit a custom event that ProductList can listen to is overkill; instead replace ProductList's list mapping to use selector that can be filtered.
  // Simpler approach: store filtered list in component state and render here.

  return (
    <div className="bg-white p-4 rounded-md shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <input value={query} onChange={handleSearch} placeholder="Search products..." className="flex-1 border rounded px-3 py-2" />
        <select value={sort} onChange={(e)=>setSort(e.target.value)} className="border rounded px-3 py-2">
          <option value="">Sort by</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="name">Name</option>
          <option value="category">Category</option>
        </select>
      </div>

      {/* quick preview grid based on filtered results (limit 24) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {filtered.slice(0, 24).map((p) => (
          <div key={p.id} className="border rounded p-2">
            <div className="text-sm font-semibold">{p.name}</div>
            <div className="text-xs text-gray-500">${p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductFilters;
