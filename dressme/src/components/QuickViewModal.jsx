import { useEffect, useState } from "react";
import { X, Heart, Star, Truck, RefreshCw, ShieldCheck, Check } from "lucide-react";
import { useStore } from "../context/StoreContext";

const QuickViewContent = ({
  product,
  onClose,
  addToCart,
  wishlist,
  toggleWishlist,
}) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const isSaved = wishlist.includes(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0 bg-[#171512]/60 backdrop-blur-xs animate-fade-in"
        onClick={onClose}
      />

      <div className="relative z-10 grid w-full max-w-4xl overflow-hidden bg-[#F8F6F2] shadow-2xl md:grid-cols-2 max-h-[90vh] animate-modal-pop">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171512] shadow-sm transition hover:bg-[#171512] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Image */}
        <div className="relative bg-[#EFECE6] aspect-[4/4] md:aspect-auto md:min-h-[520px] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover object-top"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 bg-[#171512] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F8F6F2]">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute bottom-4 left-4 bg-[#B85D3B] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
              Save {discount}%
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 md:p-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B85D3B]">
              {product.category} &mdash; {product.subcategory}
            </p>
            <h2 className="font-display mt-2 text-3xl sm:text-4xl font-medium leading-tight text-[#171512]">
              {product.name}
            </h2>

            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl font-semibold text-[#171512]">
                  ${product.price}.00
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#6E685F] line-through">
                    ${product.originalPrice}.00
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-xs text-[#6E685F]">
                <Star className="h-3.5 w-3.5 fill-[#B85D3B] text-[#B85D3B]" />
                <span className="font-semibold text-[#171512]">{product.rating}</span>
                <span>({product.reviews} reviews)</span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#6E685F]">
              {product.description}
            </p>

            <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[#2C2824]">
              <Check className="h-3.5 w-3.5 text-[#2F4A3B]" />
              {product.fabric}
            </p>

            {/* Color selector */}
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#171512]">
                Color: <span className="font-normal text-[#6E685F]">{selectedColor}</span>
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    aria-label={c.name}
                    className={`h-7 w-7 rounded-full border transition ${
                      selectedColor === c.name
                        ? "ring-2 ring-[#171512] ring-offset-2 ring-offset-[#F8F6F2] border-transparent"
                        : "border-[#171512]/25 hover:scale-105"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#171512]">
                  Select Size
                </p>
                <span className="text-[11px] text-[#6E685F] underline underline-offset-4">
                  True to size
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[48px] border px-3 py-2 text-xs font-semibold tracking-wider transition ${
                      selectedSize === size
                        ? "border-[#171512] bg-[#171512] text-[#F8F6F2]"
                        : "border-[#171512]/15 bg-white text-[#171512] hover:border-[#171512]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 space-y-4">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(product, selectedSize, selectedColor, true);
                  onClose();
                }}
                className="flex-1 bg-[#171512] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] transition hover:bg-[#B85D3B]"
              >
                Add to Bag &mdash; ${product.price}
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className={`flex h-[46px] w-[46px] items-center justify-center border transition ${
                  isSaved
                    ? "border-[#B85D3B] bg-[#B85D3B] text-white"
                    : "border-[#171512]/20 bg-white text-[#171512] hover:border-[#171512]"
                }`}
              >
                <Heart className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-[#171512]/10 pt-4 text-[10px] text-[#6E685F]">
              <div className="flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 shrink-0 text-[#171512]" />
                <span>48H Express</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[#171512]" />
                <span>30D Returns</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#171512]" />
                <span>Secure Pay</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuickViewModal = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    wishlist,
    toggleWishlist,
  } = useStore();

  if (!quickViewProduct) return null;

  return (
    <QuickViewContent
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={() => setQuickViewProduct(null)}
      addToCart={addToCart}
      wishlist={wishlist}
      toggleWishlist={toggleWishlist}
    />
  );
};

export default QuickViewModal;
