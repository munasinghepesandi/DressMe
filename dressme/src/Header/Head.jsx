import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  ShoppingBag,
  UserRound,
  Heart,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "../components/BrandMark";
import { useStore } from "../context/StoreContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen, setActiveCategory } = useStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCategoryNav = (category) => {
    setActiveCategory(category);
    setIsMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "New In", action: () => handleCategoryNav("All") },
    { label: "Women", action: () => handleCategoryNav("Women") },
    { label: "Men", action: () => handleCategoryNav("Men") },
    { label: "Kids", action: () => handleCategoryNav("Kids") },
    { label: "Accessories", action: () => handleCategoryNav("Accessories") },
  ];

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim editorial announcement bar */}
      <div className="bg-[#171512] text-[#F8F6F2]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center px-4 py-2 text-[10px] font-medium uppercase tracking-[0.26em] sm:text-[11px]">
          <span>
            Complimentary Express Shipping Over $100 &nbsp;&middot;&nbsp;{" "}
            <span className="text-[#E09B7F]">New Season 2026 Out Now</span>
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-[#171512]/12 bg-[#F8F6F2]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(23,21,18,0.06)]"
            : "border-[#171512]/10 bg-[#F8F6F2]/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-20 md:px-10">
          {/* Left: Mobile Menu Toggle + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#171512] transition hover:bg-[#171512]/5 lg:hidden"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link to="/" onClick={() => setActiveCategory("All")} className="shrink-0">
              <BrandLogo />
            </Link>
          </div>

          {/* Center: Clean editorial navigation links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="link-underline text-[12px] font-medium uppercase tracking-[0.2em] text-[#2C2824] transition hover:text-[#171512]"
              >
                {item.label}
              </button>
            ))}
            <span className="h-3.5 w-px bg-[#171512]/15" aria-hidden="true" />
            <Link
              to="/About"
              className={`link-underline text-[12px] font-medium uppercase tracking-[0.2em] transition ${
                location.pathname === "/About" ? "text-[#B85D3B]" : "text-[#6E685F] hover:text-[#171512]"
              }`}
            >
              About
            </Link>
            <Link
              to="/Contact"
              className={`link-underline text-[12px] font-medium uppercase tracking-[0.2em] transition ${
                location.pathname === "/Contact" ? "text-[#B85D3B]" : "text-[#6E685F] hover:text-[#171512]"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right: Action icons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search store"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#171512] transition hover:bg-[#171512]/6"
            >
              <Search className="h-[19px] w-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => handleCategoryNav("All")}
              aria-label="Saved items"
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-[#171512] transition hover:bg-[#171512]/6"
              title="Saved Wishlist"
            >
              <Heart className="h-[19px] w-[19px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B85D3B] px-1 text-[9px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Account dropdown (properly hidden when inactive) */}
            <div className="relative group hidden sm:block">
              <Link
                to="/SignIn"
                aria-label="Account"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#171512] transition hover:bg-[#171512]/6"
              >
                <UserRound className="h-[19px] w-[19px]" strokeWidth={1.6} />
              </Link>
              <div className="invisible pointer-events-none absolute right-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100">
                <div className="w-48 border border-[#171512]/12 bg-[#F8F6F2] p-2 shadow-xl">
                  <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6E685F] border-b border-[#171512]/10">
                    My Account
                  </p>
                  <Link
                    to="/SignIn"
                    className="mt-1 flex items-center justify-between px-3 py-2 text-sm text-[#171512] transition hover:bg-[#EFECE6]"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#6E685F]" />
                  </Link>
                  <Link
                    to="/SignUp"
                    className="block px-3 py-2 text-sm text-[#171512] transition hover:bg-[#EFECE6]"
                  >
                    Create Account
                  </Link>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="relative flex h-10 items-center gap-2 rounded-full bg-[#171512] px-4 text-[#F8F6F2] transition hover:bg-[#B85D3B]"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.7} />
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] sm:inline">
                Bag
              </span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#F8F6F2] px-1 text-[10px] font-bold text-[#171512]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#171512]/10 bg-[#F8F6F2] px-5 py-6 lg:hidden animate-fade-in"
          >
            <div className="flex flex-col divide-y divide-[#171512]/10">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="flex items-center justify-between py-3.5 text-left font-display text-2xl text-[#171512]"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#6E685F]" />
                </button>
              ))}
              <Link
                to="/About"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between py-3.5 font-display text-2xl text-[#171512]"
              >
                <span>About</span>
                <ArrowRight className="h-4 w-4 text-[#6E685F]" />
              </Link>
              <Link
                to="/Contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-between py-3.5 font-display text-2xl text-[#171512]"
              >
                <span>Contact</span>
                <ArrowRight className="h-4 w-4 text-[#6E685F]" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <Link
                to="/SignIn"
                onClick={() => setIsMenuOpen(false)}
                className="border border-[#171512] py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#171512]"
              >
                Sign In
              </Link>
              <Link
                to="/SignUp"
                onClick={() => setIsMenuOpen(false)}
                className="bg-[#171512] py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F6F2]"
              >
                Sign Up
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
