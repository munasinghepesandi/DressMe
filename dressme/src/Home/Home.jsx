import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  RefreshCw,
  Leaf,
  Sparkles,
  Plus,
} from "lucide-react";
import heroEditorial from "../assets/hero-editorial.jpg";
import imgWomen from "../assets/img6.webp";
import imgMen from "../assets/img2.webp";
import imgKids from "../assets/img15.avif";
import imgBag from "../assets/img8.avif";
import imgShoes from "../assets/img9.jpg";
import imgDress from "../assets/img5.avif";
import imgShirt from "../assets/img10.webp";
import imgTrouser from "../assets/imgl.webp";
import Header from "../Header/Head";
import Footer from "../Footer/Footer";
import Products from "./Products";
import { EditorialStamp, StarSparkle } from "../components/BrandMark";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";

const MARQUEE_ITEMS = [
  "New Season 2026",
  "Free Express Shipping Over $100",
  "Tailored Silhouettes",
  "30-Day Effortless Returns",
  "Responsible Natural Fabrics",
  "Colombo to Global",
];

const LOOKBOOK = [
  {
    title: "The Warm Minimalist",
    subtitle: "Effortless weekend layering",
    image: imgWomen,
    productIds: [1, 4],
  },
  {
    title: "Tailored In Motion",
    subtitle: "Crisp modern menswear",
    image: imgShirt,
    productIds: [5, 8],
  },
  {
    title: "Soft Daylight Edit",
    subtitle: "Romantic warm-weather dressing",
    image: imgDress,
    productIds: [3, 7],
  },
];

const VALUES = [
  {
    num: "01",
    icon: Truck,
    title: "48H Express Dispatch",
    desc: "Fast, tracked delivery islandwide and international shipping options.",
  },
  {
    num: "02",
    icon: RefreshCw,
    title: "30-Day Easy Returns",
    desc: "Try pieces at home. Free size exchanges and hassle-free returns.",
  },
  {
    num: "03",
    icon: Leaf,
    title: "Mindful Materials",
    desc: "Breathable cottons, crinkled linens, and durable small-batch construction.",
  },
  {
    num: "04",
    icon: Sparkles,
    title: "Personal Styling",
    desc: "Complimentary fit and pairing advice from our Colombo studio team.",
  },
];

const Home = () => {
  const { setActiveCategory, setQuickViewProduct } = useStore();

  const jumpToCategory = (category) => {
    setActiveCategory(category);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  const heroFeatured = PRODUCTS[0];

  return (
    <div id="top" className="min-h-screen bg-[#F8F6F2] text-[#171512]">
      <Header />

      <main>
        {/* ═══ FULL-BLEED EDITORIAL HERO ═══ */}
        <section className="relative flex min-h-[78vh] md:min-h-[86vh] w-full items-end md:items-center overflow-hidden bg-[#171512]">
          {/* Background Campaign Photograph */}
          <img
            src={heroEditorial}
            alt="Dress Me 2026 Editorial Campaign"
            className="absolute inset-0 h-full w-full object-cover object-[70%_22%] md:object-center"
          />

          {/* Directional editorial scrim so left typography is crisp & legible */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/90 via-[#171512]/45 to-[#171512]/15 md:bg-gradient-to-r md:from-[#171512]/88 md:via-[#171512]/48 md:to-transparent" />

          {/* Floating rotating editorial stamp badge */}
          <div className="absolute right-6 top-6 hidden lg:block z-10">
            <EditorialStamp light text="DRESS ME • SS 2026 • CURATED • " />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-28 pb-14 md:px-10 md:py-24">
            <div className="max-w-xl reveal">
              <div className="inline-flex items-center gap-2.5 border border-[#F8F6F2]/25 bg-[#171512]/35 px-4 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E09B7F]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F8F6F2]">
                  Spring / Summer 2026 Collection
                </span>
              </div>

              <h1 className="font-display mt-6 text-5xl font-normal leading-[0.94] tracking-[-0.01em] text-[#F8F6F2] sm:text-6xl md:text-7xl lg:text-[5.4rem]">
                Quiet Luxury,
                <span className="block italic text-[#F0D5C5]">
                  Tailored for Today.
                </span>
              </h1>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F8F6F2]/80 sm:text-base">
                Architectural silhouettes, sunlit linen blends, and effortless everyday pieces designed to move from morning light to city evenings.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => jumpToCategory("All")}
                  className="inline-flex items-center gap-2.5 bg-[#F8F6F2] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#171512] transition hover:bg-[#B85D3B] hover:text-white"
                >
                  Shop New Drop
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#lookbook"
                  className="inline-flex items-center gap-2 border border-[#F8F6F2]/40 bg-[#171512]/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] backdrop-blur-sm transition hover:border-[#F8F6F2] hover:bg-[#F8F6F2]/10"
                >
                  Explore Lookbook
                </a>
              </div>

              {/* Minimal Editorial Stats Row */}
              <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-[#F8F6F2]/20 pt-6 text-[#F8F6F2]">
                <div>
                  <p className="font-display text-2xl sm:text-3xl leading-none">500+</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#F8F6F2]/60">
                    Curated Pieces
                  </p>
                </div>
                <span className="h-7 w-px bg-[#F8F6F2]/20" />
                <div>
                  <p className="font-display text-2xl sm:text-3xl leading-none">120k</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#F8F6F2]/60">
                    Happy Clients
                  </p>
                </div>
                <span className="h-7 w-px bg-[#F8F6F2]/20" />
                <div>
                  <p className="font-display text-2xl sm:text-3xl leading-none">4.9</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#F8F6F2]/60">
                    Avg. Rating
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Floating "Featured Piece" micro-card on large screens */}
          <button
            type="button"
            onClick={() => setQuickViewProduct(heroFeatured)}
            className="hidden lg:flex items-center gap-3.5 absolute right-10 bottom-10 z-10 w-72 border border-[#F8F6F2]/20 bg-[#F8F6F2]/95 p-2.5 text-left backdrop-blur-md shadow-2xl transition hover:-translate-y-1"
          >
            <img
              src={heroFeatured.image}
              alt={heroFeatured.name}
              className="h-20 w-16 shrink-0 object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                Campaign Pick
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-[#171512]">
                {heroFeatured.name}
              </p>
              <p className="mt-1 text-xs font-medium text-[#6E685F]">
                ${heroFeatured.price}.00
              </p>
            </div>
            <ArrowUpRight className="mr-1 h-4 w-4 shrink-0 text-[#171512]" />
          </button>
        </section>

        {/* ═══ INFINITE EDITORIAL MARQUEE TICKER ═══ */}
        <div className="overflow-hidden border-y border-[#171512]/12 bg-[#171512] py-3.5 text-[#F8F6F2]">
          <div className="animate-marquee items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-8 px-6 text-[11px] font-medium uppercase tracking-[0.26em]"
              >
                <span>{text}</span>
                <StarSparkle className="h-2.5 w-2.5 text-[#E09B7F]" />
              </span>
            ))}
          </div>
        </div>

        {/* ═══ 01 / SHOP BY DEPARTMENT (BENTO GRID) ═══ */}
        <section className="mx-auto max-w-[1440px] px-5 pt-16 pb-6 md:px-10 md:pt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
                01 &nbsp;/&nbsp; Departments
              </p>
              <h2 className="font-display mt-2 text-4xl font-normal leading-none text-[#171512] sm:text-5xl md:text-6xl">
                Shop by <span className="italic">Category</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => jumpToCategory("All")}
              className="link-underline inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#171512]"
            >
              View All Pieces
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-12 md:grid-rows-2 md:h-[620px]">
            {/* Women — Large Feature Card */}
            <button
              type="button"
              onClick={() => jumpToCategory("Women")}
              className="group relative h-[420px] md:h-auto md:col-span-5 md:row-span-2 overflow-hidden bg-[#EFECE6] text-left"
            >
              <img
                src={imgWomen}
                alt="Women's Collection"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/80 via-[#171512]/15 to-transparent" />
              <span className="absolute left-5 top-5 border border-white/40 bg-[#171512]/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-xs">
                05 Pieces
              </span>
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-[#F8F6F2]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#F0D5C5]">
                    Dresses, Sets &amp; Linen
                  </p>
                  <h3 className="font-display mt-1 text-4xl sm:text-5xl font-normal leading-none">
                    Women
                  </h3>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F6F2] text-[#171512] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </button>

            {/* Men Card */}
            <button
              type="button"
              onClick={() => jumpToCategory("Men")}
              className="group relative h-[320px] md:h-auto md:col-span-4 md:row-span-1 overflow-hidden bg-[#EFECE6] text-left"
            >
              <img
                src={imgMen}
                alt="Men's Collection"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/80 via-[#171512]/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-[#F8F6F2]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#F0D5C5]">
                    Tailoring &amp; Shirts
                  </p>
                  <h3 className="font-display mt-0.5 text-3xl sm:text-4xl font-normal leading-none">
                    Men
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F6F2] text-[#171512] transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>

            {/* Kids Card */}
            <button
              type="button"
              onClick={() => jumpToCategory("Kids")}
              className="group relative h-[320px] md:h-auto md:col-span-3 md:row-span-1 overflow-hidden bg-[#EFECE6] text-left"
            >
              <img
                src={imgKids}
                alt="Kids Collection"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/80 via-[#171512]/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-[#F8F6F2]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#F0D5C5]">
                    Everyday Play
                  </p>
                  <h3 className="font-display mt-0.5 text-3xl sm:text-4xl font-normal leading-none">
                    Kids
                  </h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F6F2] text-[#171512] transition-transform duration-300 group-hover:scale-110">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </button>

            {/* Accessories & Footwear — Creative Dual-Photo Collage Card */}
            <button
              type="button"
              onClick={() => jumpToCategory("Accessories")}
              className="group relative h-[300px] md:h-auto md:col-span-7 md:row-span-1 overflow-hidden bg-[#EAE3D8] text-left bg-editorial-grid"
            >
              <div className="grid h-full grid-cols-12 items-center gap-4 p-6 md:p-8">
                <div className="col-span-6 flex h-full flex-col justify-between z-10">
                  <span className="w-fit border border-[#171512]/20 bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#171512]">
                    Objects &amp; Footwear
                  </span>
                  <div>
                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal leading-none text-[#171512]">
                      Finishing <span className="italic">Touches</span>
                    </h3>
                    <p className="mt-2 max-w-xs text-xs sm:text-sm text-[#6E685F]">
                      Structured leather totes &amp; cushioned cloud runners in neutral palettes.
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B85D3B]">
                      Explore Accessories
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                {/* Layered editorial still life */}
                <div className="relative col-span-6 h-full">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[92%] w-[58%] overflow-hidden bg-white p-1.5 shadow-lg rotate-2 transition-transform duration-500 group-hover:rotate-0">
                    <img
                      src={imgBag}
                      alt="Structured Pearl Tote"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="absolute left-0 bottom-0 h-[72%] w-[54%] overflow-hidden bg-white p-1.5 shadow-xl -rotate-3 transition-transform duration-500 group-hover:-rotate-1">
                    <img
                      src={imgShoes}
                      alt="Cloud Runner Sneakers"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* ═══ 02 / INTERACTIVE PRODUCT CATALOG ═══ */}
        <Products />

        {/* ═══ DARK EDITORIAL CAMPAIGN SPLIT BANNER ═══ */}
        <section className="relative overflow-hidden bg-[#171512] text-[#F8F6F2]">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #F8F6F2 1px, transparent 1px), linear-gradient(to bottom, #F8F6F2 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-12">
            {/* Graphic / Copy Side */}
            <div className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E09B7F]">
                <StarSparkle className="h-3 w-3 text-[#E09B7F]" />
                Seasonal Offer &mdash; Limited Time
              </p>

              <h2 className="font-display mt-4 text-5xl font-normal leading-[0.95] sm:text-6xl md:text-7xl">
                The Linen &amp;{" "}
                <span className="block italic text-[#F0D5C5]">Tailoring Edit.</span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F8F6F2]/70 sm:text-base">
                Save up to <strong className="text-[#E09B7F]">30% off</strong> curated mid-season essentials crafted to pair effortlessly together. Light enough for warm days, sharp enough for every room.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => jumpToCategory("All")}
                  className="inline-flex items-center gap-2.5 bg-[#B85D3B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#F8F6F2] hover:text-[#171512]"
                >
                  Shop the Edit
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="text-xs text-[#F8F6F2]/60">
                  Use code{" "}
                  <span className="border border-dashed border-[#E09B7F]/60 px-2 py-0.5 font-semibold tracking-wider text-[#F0D5C5]">
                    DRESS10
                  </span>{" "}
                  for extra 10%
                </div>
              </div>
            </div>

            {/* Layered Graphic Photo Composition */}
            <div className="relative lg:col-span-7">
              <div className="relative mx-auto grid max-w-2xl grid-cols-12 items-center gap-4">
                <div className="col-span-8 aspect-[4/5] overflow-hidden bg-[#2C2824]">
                  <img
                    src={imgTrouser}
                    alt="Tailored Pinstripe Trousers"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="col-span-4 space-y-4">
                  <div className="aspect-[3/4] overflow-hidden border border-[#F8F6F2]/15 bg-[#2C2824] p-1">
                    <img
                      src={imgShirt}
                      alt="Waffle Knit Resort Shirt"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="border border-[#F8F6F2]/15 bg-[#F8F6F2]/5 p-4 backdrop-blur-xs">
                    <p className="font-display text-3xl text-[#E09B7F] leading-none">-30%</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#F8F6F2]/70">
                      Selected Icons
                    </p>
                  </div>
                </div>

                {/* Overlapping Stamp */}
                <div className="absolute -bottom-8 left-4 sm:-left-6">
                  <EditorialStamp light text="LIMITED EDIT • 2026 • SAVE 30% • " />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ 03 / SHOP THE LOOK (INTERACTIVE PINS) ═══ */}
        <section
          id="lookbook"
          className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-16 md:px-10 md:py-24"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
                03 &nbsp;/&nbsp; Editorial Lookbook
              </p>
              <h2 className="font-display mt-2 text-4xl font-normal leading-none text-[#171512] sm:text-5xl md:text-6xl">
                Shop the <span className="italic">Look</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#6E685F]">
              Tap any outfit pairing below to preview and add featured pieces directly to your bag.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LOOKBOOK.map((look, i) => {
              const items = look.productIds
                .map((id) => PRODUCTS.find((p) => p.id === id))
                .filter(Boolean);

              return (
                <div
                  key={look.title}
                  className="group relative flex flex-col border border-[#171512]/10 bg-white p-3"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#EFECE6]">
                    <img
                      src={look.image}
                      alt={look.title}
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 bg-[#F8F6F2]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#171512]">
                      Look 0{i + 1}
                    </span>

                    {/* Interactive product hotspot pins */}
                    {items[0] && (
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(items[0])}
                        title={`Shop ${items[0].name}`}
                        aria-label={`Shop ${items[0].name}`}
                        className="absolute left-[42%] top-[44%] flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#171512] shadow-lg ring-4 ring-white/40 transition hover:scale-110 hover:bg-[#171512] hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                    {items[1] && (
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(items[1])}
                        title={`Shop ${items[1].name}`}
                        aria-label={`Shop ${items[1].name}`}
                        className="absolute right-[26%] bottom-[22%] flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#171512] shadow-lg ring-4 ring-white/40 transition hover:scale-110 hover:bg-[#171512] hover:text-white"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="px-2 pt-4 pb-2">
                    <h3 className="font-display text-2xl font-medium text-[#171512]">
                      {look.title}
                    </h3>
                    <p className="text-xs text-[#6E685F]">{look.subtitle}</p>

                    <div className="mt-4 space-y-2 border-t border-[#171512]/10 pt-3">
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setQuickViewProduct(item)}
                          className="flex w-full items-center justify-between text-left text-xs transition hover:text-[#B85D3B]"
                        >
                          <span className="truncate font-medium text-[#171512] group-hover:text-current">
                            {item.name}
                          </span>
                          <span className="ml-2 shrink-0 text-[#6E685F]">
                            ${item.price} &rarr;
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══ BRAND VALUES & SERVICE STRIP ═══ */}
        <section className="border-y border-[#171512]/12 bg-[#EFECE6]/70">
          <div className="mx-auto grid max-w-[1440px] divide-y divide-[#171512]/12 px-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 md:px-10">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.num}
                  className={`flex flex-col gap-3 py-10 sm:px-6 ${
                    idx % 2 === 1 ? "sm:border-l sm:border-[#171512]/12" : ""
                  } ${idx > 0 ? "lg:border-l lg:border-[#171512]/12" : "lg:pl-0"} ${
                    idx === 3 ? "lg:pr-0" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#B85D3B]" strokeWidth={1.5} />
                    <span className="font-display text-lg text-[#6E685F]/70">{val.num}</span>
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[#171512]">
                    {val.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6E685F]">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══ BRAND STORY TEASER ═══ */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
          <div className="grid items-center gap-10 border border-[#171512]/12 bg-white p-6 md:grid-cols-12 md:p-12">
            <div className="md:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
                04 &nbsp;/&nbsp; Our Atelier
              </p>
              <h2 className="font-display mt-3 text-4xl font-normal leading-[1.02] text-[#171512] sm:text-5xl">
                Designed with restraint,{" "}
                <span className="italic">made for real life.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6E685F] sm:text-base">
                At Dress Me, every collection begins with tactile natural fabrics and timeless tailoring. We partner with responsible makers to deliver garments you&apos;ll reach for season after season.
              </p>
              <Link
                to="/About"
                className="mt-7 inline-flex items-center gap-2.5 border border-[#171512] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#171512] transition hover:bg-[#171512] hover:text-[#F8F6F2]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 md:col-span-5">
              {[
                { val: "120k+", label: "Clients Worldwide" },
                { val: "40+", label: "Partner Makers" },
                { val: "98%", label: "On-Time Delivery" },
                { val: "24/7", label: "Style Concierge" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#F8F6F2] p-5 text-center border border-[#171512]/8"
                >
                  <p className="font-display text-3xl sm:text-4xl text-[#171512]">
                    {stat.val}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#6E685F]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
