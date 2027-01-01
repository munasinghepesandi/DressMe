import { useState } from "react";
import { Heart, Eye, Star, Plus } from "lucide-react";
import { useStore } from "../context/StoreContext";

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist, setQuickViewProduct } = useStore();
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");
  const isSaved = wishlist.includes(product.id);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article className="group flex flex-col">
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE6]">
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="block h-full w-full text-left"
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </button>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badge && (
            <span
              className={`px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] ${
                product.badge === "Sale"
                  ? "bg-[#B85D3B] text-white"
                  : "bg-[#171512]/90 text-[#F8F6F2]"
              }`}
            >
              {product.badge}
            </span>
          )}
          {discount > 0 && product.badge !== "Sale" && (
            <span className="w-fit bg-[#B85D3B] px-2 py-0.5 text-[9px] font-semibold tracking-wider text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* Action buttons top-right */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
            className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition ${
              isSaved
                ? "bg-[#B85D3B] text-white"
                : "bg-white/85 text-[#171512] hover:bg-[#171512] hover:text-white"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} strokeWidth={1.8} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="hidden sm:flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#171512] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 hover:bg-[#171512] hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" strokeWidth={1.8} />
          </button>
        </div>

        {/* Slide-up Quick Size Add Bar (Desktop hover) */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#F8F6F2]/95 p-2.5 backdrop-blur-md transition-transform duration-300 ease-out group-hover:translate-y-0 hidden sm:block border-t border-[#171512]/10">
          <p className="mb-1.5 text-center text-[9px] font-semibold uppercase tracking-[0.24em] text-[#6E685F]">
            Quick Add Size
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => addToCart(product, size, selectedColor, true)}
                className="min-w-[34px] border border-[#171512]/15 bg-white px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#171512] transition hover:border-[#171512] hover:bg-[#171512] hover:text-[#F8F6F2]"
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Quick Add pill */}
        <button
          type="button"
          onClick={() => addToCart(product, product.sizes[0], selectedColor, true)}
          aria-label={`Add ${product.name} to bag`}
          className="sm:hidden absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#171512] text-[#F8F6F2] shadow-md active:scale-95"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Product Meta */}
      <div className="mt-3.5 flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#6E685F]">
          <span>{product.subcategory}</span>
          <span className="inline-flex items-center gap-1 text-[#171512]">
            <Star className="h-2.5 w-2.5 fill-[#B85D3B] text-[#B85D3B]" />
            {product.rating}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="text-left text-sm font-medium leading-snug text-[#171512] transition hover:text-[#B85D3B]"
        >
          {product.name}
        </button>

        <div className="mt-0.5 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-semibold text-[#171512]">
              ${product.price}.00
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#6E685F] line-through">
                ${product.originalPrice}.00
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                aria-label={`Select color ${c.name}`}
                onClick={() => setSelectedColor(c.name)}
                className={`h-3.5 w-3.5 rounded-full border transition ${
                  selectedColor === c.name
                    ? "ring-1 ring-[#171512] ring-offset-1 ring-offset-[#F8F6F2] border-transparent"
                    : "border-[#171512]/25 hover:scale-110"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
