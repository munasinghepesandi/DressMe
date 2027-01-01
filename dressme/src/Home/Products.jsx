import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const { activeCategory, setActiveCategory } = useStore();
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === "All"
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [activeCategory, sortBy]);

  return (
    <section
      id="catalog"
      className="mx-auto max-w-[1440px] scroll-mt-28 px-5 py-16 md:px-10 md:py-24"
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-6 border-b border-[#171512]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
            02 &nbsp;/&nbsp; Curated Catalog
          </p>
          <h2 className="font-display mt-2 text-4xl font-normal leading-none text-[#171512] sm:text-5xl md:text-6xl">
            Season <span className="italic">Essentials</span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[#6E685F]">
          Elevated silhouettes across linen tailoring, breathable cottons, and structured accessories. Hover any piece on desktop for instant size quick-add.
        </p>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          role="tablist"
          aria-label="Filter products by category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
                  isActive
                    ? "bg-[#171512] text-[#F8F6F2]"
                    : "border border-[#171512]/12 bg-white/70 text-[#2C2824] hover:border-[#171512]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <span className="text-xs text-[#6E685F]">
            Showing <strong className="text-[#171512]">{filteredProducts.length}</strong> pieces
          </span>

          <div className="inline-flex items-center gap-2 border border-[#171512]/15 bg-white px-3 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6E685F]" />
            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs font-medium text-[#171512] outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;
