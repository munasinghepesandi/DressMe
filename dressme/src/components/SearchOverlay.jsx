import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";

const TRENDING_TERMS = ["Linen", "Dress", "Oxford Shirt", "Sneakers", "Tote Bag", "Kids"];

const SearchDialog = ({ onClose, setQuickViewProduct, addToCart }) => {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-modal="true" aria-label="Search store">
      <div
        className="fixed inset-0 bg-[#171512]/55 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 w-full border-b border-[#171512]/10 bg-[#F8F6F2] shadow-xl animate-fade-in">
        <div className="mx-auto max-w-6xl px-5 py-6 md:px-10 md:py-8">
          <div className="flex items-center gap-4 border-b border-[#171512] pb-3">
            <Search className="h-5 w-5 shrink-0 text-[#6E685F]" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search linen shirts, dresses, sneakers, bags..."
              className="w-full bg-transparent font-display text-2xl md:text-3xl text-[#171512] placeholder:text-[#6E685F]/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs uppercase tracking-[0.2em] text-[#6E685F] hover:text-[#171512]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="rounded-full p-2 text-[#171512] transition hover:bg-[#171512]/5"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          {/* Trending chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6E685F]">
              Trending:
            </span>
            {TRENDING_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="rounded-full border border-[#171512]/15 bg-white px-3.5 py-1 text-xs font-medium text-[#171512] transition hover:border-[#171512] hover:bg-[#171512] hover:text-[#F8F6F2]"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="mt-7">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#6E685F]">
              {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Popular Picks"}
            </p>

            {results.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#6E685F]">
                No pieces matched &ldquo;{query}&rdquo;. Try searching for linen, shirt, dress, or sneakers.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6 max-h-[55vh] overflow-y-auto pb-2">
                {results.slice(0, 8).map((product) => (
                  <div key={product.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        setQuickViewProduct(product);
                      }}
                      className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE6] text-left"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#171512] opacity-0 transition group-hover:opacity-100">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <div className="mt-2.5 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E685F]">
                          {product.category}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-[#171512] line-clamp-1">
                          {product.name}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#171512]">
                        ${product.price}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(product, product.sizes[0], product.colors[0]?.name, true);
                        onClose();
                      }}
                      className="mt-2 w-full border border-[#171512]/15 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171512] transition hover:bg-[#171512] hover:text-[#F8F6F2]"
                    >
                      Quick Add
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchOverlay = () => {
  const { isSearchOpen, setIsSearchOpen, setQuickViewProduct, addToCart } = useStore();
  if (!isSearchOpen) return null;

  return (
    <SearchDialog
      onClose={() => setIsSearchOpen(false)}
      setQuickViewProduct={setQuickViewProduct}
      addToCart={addToCart}
    />
  );
};

export default SearchOverlay;
