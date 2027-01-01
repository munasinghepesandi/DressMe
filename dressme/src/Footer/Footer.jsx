import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowRight, Check, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "../components/BrandMark";
import { useStore } from "../context/StoreContext";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { setActiveCategory } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const goCategory = (cat) => {
    setActiveCategory(cat);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative overflow-hidden bg-[#171512] text-[#F8F6F2]">
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #F8F6F2 1px, transparent 1px), linear-gradient(to bottom, #F8F6F2 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pt-16 pb-10 md:px-10 md:pt-20">
        {/* Top Row: Brand + Newsletter */}
        <div className="grid gap-12 border-b border-[#F8F6F2]/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BrandLogo light size="lg" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F8F6F2]/65">
              Contemporary wardrobe essentials crafted for timeless silhouette, breathable comfort, and effortless everyday confidence.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#top"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F6F2]/20 text-[#F8F6F2]/80 transition hover:border-[#B85D3B] hover:bg-[#B85D3B] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="mailto:dressme@dress.lk"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F6F2]/20 text-[#F8F6F2]/80 transition hover:border-[#B85D3B] hover:bg-[#B85D3B] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E09B7F]">
              Private List &mdash; 10% Off First Order
            </p>
            <h3 className="font-display mt-2 text-3xl md:text-4xl font-normal text-[#F8F6F2]">
              Be the first to know about seasonal drops.
            </h3>

            {subscribed ? (
              <div className="mt-5 inline-flex items-center gap-2.5 border border-[#2F4A3B] bg-[#2F4A3B]/25 px-5 py-3 text-sm text-[#D8E9DF]">
                <Check className="h-4 w-4" />
                <span>Welcome to the Dress Me Private List. Watch your inbox for 10% off.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:max-w-lg"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 border border-[#F8F6F2]/25 bg-transparent px-4 py-3.5 text-sm text-[#F8F6F2] placeholder:text-[#F8F6F2]/40 outline-none transition focus:border-[#E09B7F]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#F8F6F2] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#171512] transition hover:bg-[#B85D3B] hover:text-white"
                >
                  Subscribe
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-2 gap-10 py-12 md:grid-cols-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8F6F2]/45">
              Collections
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F2]/80">
              {["Women", "Men", "Kids", "Accessories"].map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => goCategory(cat)}
                    className="transition hover:text-[#E09B7F]"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8F6F2]/45">
              Maison
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F2]/80">
              <li><Link to="/About" className="transition hover:text-[#E09B7F]">Our Story</Link></li>
              <li><Link to="/Contact" className="transition hover:text-[#E09B7F]">Contact Atelier</Link></li>
              <li><Link to="/SignIn" className="transition hover:text-[#E09B7F]">Sign In</Link></li>
              <li><Link to="/SignUp" className="transition hover:text-[#E09B7F]">Create Account</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8F6F2]/45">
              Client Care
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F2]/80">
              <li>Shipping &amp; Delivery</li>
              <li>30-Day Returns</li>
              <li>Size &amp; Fit Guide</li>
              <li>Garment Care</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F8F6F2]/45">
              Flagship Studio
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#F8F6F2]/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E09B7F]" />
                <span>42 Ward Place, Colombo 07, Sri Lanka</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#E09B7F]" />
                <span>+94 112 123 4567</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#E09B7F]" />
                <a href="mailto:dressme@dress.lk" className="transition hover:text-[#E09B7F]">
                  dressme@dress.lk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Giant Editorial Wordmark */}
        <div className="select-none overflow-hidden border-t border-[#F8F6F2]/10 pt-6 pb-2 text-center">
          <p className="font-display text-[17vw] sm:text-[13vw] lg:text-[11rem] font-normal leading-[0.82] tracking-[0.06em] text-[#F8F6F2]/[0.06] whitespace-nowrap">
            DRESS ME
          </p>
        </div>

        {/* Legal & Payments */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 border-t border-[#F8F6F2]/10 pt-6 text-xs text-[#F8F6F2]/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Dress Me &middot; P&amp;M Technologies. All rights reserved.</p>
          <div className="flex items-center gap-2">
            {["VISA", "MASTERCARD", "AMEX", "COD"].map((method) => (
              <span
                key={method}
                className="border border-[#F8F6F2]/20 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F8F6F2]/75"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
