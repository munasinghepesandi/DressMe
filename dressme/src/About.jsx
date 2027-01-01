import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Award, Globe2, HeartHandshake } from "lucide-react";
import Header from "./Header/Head";
import Footer from "./Footer/Footer";
import heroEditorial from "./assets/hero-editorial.jpg";
import imgWomen from "./assets/img6.webp";
import imgMen from "./assets/img2.webp";
import { EditorialStamp } from "./components/BrandMark";

const PILLARS = [
  {
    num: "01",
    icon: Leaf,
    title: "Thoughtful Sourcing",
    desc: "Breathable cottons, crinkled linens, and low-impact dyes selected for comfort and multi-season longevity.",
  },
  {
    num: "02",
    icon: Award,
    title: "Tailored Standards",
    desc: "Every seam, button, and drape is wear-tested in our Colombo studio before reaching your wardrobe.",
  },
  {
    num: "03",
    icon: Globe2,
    title: "Global Outlook",
    desc: "Designed in Sri Lanka for modern city living, shipped quickly to style-conscious wardrobes everywhere.",
  },
  {
    num: "04",
    icon: HeartHandshake,
    title: "Inclusive Sizing",
    desc: "Consistent, honest proportions across women's, men's, and kids' lines with complimentary exchanges.",
  },
];

export const About = () => {
  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#171512]">
      <Header />

      <main>
        {/* Editorial Banner */}
        <section className="relative h-[48vh] min-h-[360px] overflow-hidden bg-[#171512] flex items-end">
          <img
            src={heroEditorial}
            alt="Dress Me Studio Campaign"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171512]/90 via-[#171512]/35 to-transparent" />
          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 md:px-10 md:pb-16">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E09B7F]">
              Our Story &mdash; Est. 2022
            </p>
            <h1 className="font-display mt-3 text-5xl font-normal leading-none text-[#F8F6F2] sm:text-6xl md:text-7xl">
              Fashion with <span className="italic text-[#F0D5C5]">Character.</span>
            </h1>
          </div>
        </section>

        {/* Story Split */}
        <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
                The Philosophy
              </p>
              <h2 className="font-display text-4xl font-normal leading-[1.02] text-[#171512] sm:text-5xl">
                Built for real life,{" "}
                <span className="italic">refined down to the stitch.</span>
              </h2>
              <p className="text-sm leading-relaxed text-[#6E685F] sm:text-base">
                At Dress Me, style is the meeting point of confidence, craft, and culture. We create wearable statements for people who want their wardrobe to feel expressive yet effortless. Every seasonal drop blends contemporary tailoring with everyday practicality.
              </p>
              <p className="text-sm leading-relaxed text-[#6E685F] sm:text-base">
                We partner directly with responsible makers and prioritize natural fabrics to extend garment life far beyond a single season. Better design, mindful sourcing, and inclusive sizing sit at the heart of every piece we release.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
                {[
                  { n: "120k+", l: "Customers" },
                  { n: "40+", l: "Partner Makers" },
                  { n: "98%", l: "On-Time Rate" },
                  { n: "24/7", l: "Style Care" },
                ].map((s) => (
                  <div key={s.l} className="border-t border-[#171512]/20 pt-3">
                    <p className="font-display text-3xl text-[#171512]">{s.n}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E685F]">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 aspect-[3/4] overflow-hidden bg-[#EFECE6]">
                  <img
                    src={imgWomen}
                    alt="Linen craft"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="col-span-5 aspect-[3/4] overflow-hidden bg-[#EFECE6] mb-10">
                  <img
                    src={imgMen}
                    alt="Tailoring craft"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="hidden sm:block absolute -top-8 right-2">
                <EditorialStamp text="CRAFT • QUALITY • MINDSET • 2026 • " />
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section className="border-y border-[#171512]/12 bg-[#EFECE6]/70">
          <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-20">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
              What Guides Us
            </p>
            <h2 className="font-display mt-2 text-4xl font-normal text-[#171512] sm:text-5xl">
              Our Four Pillars
            </h2>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.num}
                    className="border border-[#171512]/10 bg-white p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-[#B85D3B]" strokeWidth={1.5} />
                        <span className="font-display text-xl text-[#6E685F]/60">{item.num}</span>
                      </div>
                      <h3 className="mt-5 font-display text-2xl text-[#171512]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6E685F]">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 flex justify-center">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 bg-[#171512] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] transition hover:bg-[#B85D3B]"
              >
                Explore the Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
