import { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, CheckCircle2, ArrowRight } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { FREE_SHIPPING_THRESHOLD } from "../data/products";

const CartDrawer = () => {
  const {
    cart,
    cartCount,
    subtotal,
    shippingRemaining,
    shippingProgress,
    isCartOpen,
    setIsCartOpen,
    updateQty,
    removeFromCart,
    clearCart,
  } = useStore();

  const [checkedOut, setCheckedOut] = useState(false);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setCheckedOut(false), 250);
  };

  const shippingFee = subtotal === 0 || shippingRemaining === 0 ? 0 : 8;
  const total = subtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#171512]/50 backdrop-blur-[2px] animate-fade-in"
        onClick={handleClose}
      />

      {/* Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F8F6F2] text-[#171512] shadow-2xl animate-drawer-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#171512]/10 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5" strokeWidth={1.6} />
            <h2 className="font-display text-2xl font-medium tracking-wide">Your Bag</h2>
            <span className="rounded-full bg-[#171512] px-2 py-0.5 text-[11px] font-medium text-[#F8F6F2]">
              {cartCount}
            </span>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="rounded-full p-2 text-[#6E685F] transition hover:bg-[#171512]/5 hover:text-[#171512]"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free shipping progress */}
        {!checkedOut && cart.length > 0 && (
          <div className="border-b border-[#171512]/10 bg-[#EFECE6]/70 px-6 py-3.5">
            <div className="flex items-center gap-2 text-xs text-[#2C2824]">
              <Truck className="h-3.5 w-3.5 text-[#B85D3B]" />
              {shippingRemaining === 0 ? (
                <span className="font-medium text-[#2F4A3B]">
                  You&apos;ve unlocked <strong>complimentary express shipping</strong>!
                </span>
              ) : (
                <span>
                  Add <strong>${shippingRemaining.toFixed(2)}</strong> more for free express shipping (over ${FREE_SHIPPING_THRESHOLD})
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#171512]/10">
              <div
                className="h-full rounded-full bg-[#B85D3B] transition-all duration-500"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#2F4A3B]/10 text-[#2F4A3B]">
                <CheckCircle2 className="h-8 w-8" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-3xl font-medium text-[#171512]">Order Confirmed</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6E685F]">
                Thank you for shopping with Dress Me. This is a preview checkout — once connected to the backend, your order will be dispatched within 48 hours.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 inline-flex items-center gap-2 bg-[#171512] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F6F2] transition hover:bg-[#2C2824]"
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#171512]/15 text-[#6E685F]">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.4} />
              </div>
              <h3 className="font-display text-2xl text-[#171512]">Your bag is empty</h3>
              <p className="mt-2 max-w-xs text-sm text-[#6E685F]">
                Explore our new season essentials and curate pieces built for effortless everyday wear.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-7 inline-flex items-center gap-2 bg-[#171512] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F6F2] transition hover:bg-[#B85D3B]"
              >
                Explore Collection
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#171512]/10">
              {cart.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <div className="h-28 w-22 shrink-0 overflow-hidden bg-[#EFECE6]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-medium leading-snug text-[#171512]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#6E685F] transition hover:text-[#B85D3B]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#6E685F]">
                        {item.color} &middot; Size {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#171512]/15 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-[#171512] transition hover:bg-[#EFECE6]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[28px] text-center text-xs font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-[#171512] transition hover:bg-[#EFECE6]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#171512]">
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {!checkedOut && cart.length > 0 && (
          <div className="border-t border-[#171512]/10 bg-white px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6E685F]">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#6E685F]">
                <span>Express Shipping</span>
                <span>{shippingFee === 0 ? "Complimentary" : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between border-t border-[#171512]/10 pt-2.5 text-base font-semibold text-[#171512]">
                <span>Estimated Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="flex w-full items-center justify-center gap-2 bg-[#171512] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] transition hover:bg-[#B85D3B]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center text-[11px] text-[#6E685F]">
              Taxes calculated at checkout &middot; 30-day complimentary returns
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};

export default CartDrawer;
