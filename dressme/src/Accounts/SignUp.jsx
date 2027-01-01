import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
import Header from "../Header/Head";
import Footer from "../Footer/Footer";
import imgMen from "../assets/img2.webp";
import { useStore } from "../context/StoreContext";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast("Registration UI ready — connect backend /api/auth/register to enable live signup");
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#171512]">
      <Header />

      <main className="mx-auto max-w-[1280px] px-5 py-12 md:px-10 md:py-16">
        <div className="grid overflow-hidden border border-[#171512]/12 bg-white shadow-[0_24px_60px_rgba(23,21,18,0.06)] lg:grid-cols-12">
          {/* Editorial Photo Panel */}
          <div className="relative hidden lg:block lg:col-span-6 bg-[#171512] min-h-[620px]">
            <img
              src={imgMen}
              alt="Dress Me Menswear Editorial"
              className="h-full w-full object-cover object-top opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/85 via-[#171512]/20 to-transparent" />
            <div className="absolute inset-x-10 bottom-10 text-[#F8F6F2]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E09B7F]">
                Join the Atelier
              </p>
              <h2 className="font-display mt-2 text-4xl font-normal leading-tight">
                Unlock 10% off your first curated order.
              </h2>
              <p className="mt-2 text-xs text-[#F8F6F2]/70">
                Save wishlists, enjoy faster checkout, and receive private collection invites.
              </p>
            </div>
          </div>

          {/* Form Panel */}
          <div className="flex flex-col justify-center p-7 sm:p-12 lg:col-span-6 lg:p-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
              Create Account
            </p>
            <h1 className="font-display mt-2 text-4xl font-normal text-[#171512] sm:text-5xl">
              Join Dress Me
            </h1>
            <p className="mt-2 text-sm text-[#6E685F]">
              Start building your personalized style profile in under a minute.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="signup-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="signup-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#171512] outline-none transition focus:border-[#171512]"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="signup-email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#171512] outline-none transition focus:border-[#171512]"
                />
              </div>

              <div>
                <label
                  htmlFor="signup-password"
                  className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                >
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    type={showPw ? "text" : "password"}
                    id="signup-password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 pr-11 text-sm text-[#171512] outline-none transition focus:border-[#171512]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6E685F] hover:text-[#171512]"
                  >
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 bg-[#171512] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] transition hover:bg-[#B85D3B]"
              >
                Create Account
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-8 border-t border-[#171512]/10 pt-6 text-center text-sm text-[#6E685F]">
              Already have an account?{" "}
              <Link to="/SignIn" className="font-semibold text-[#171512] underline underline-offset-4 hover:text-[#B85D3B]">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SignUp;
