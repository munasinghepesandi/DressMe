import { useState } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, ArrowRight } from "lucide-react";
import Header from "./Header/Head";
import Footer from "./Footer/Footer";
import imgBag from "./assets/img8.avif";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "Order Inquiry", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", subject: "Order Inquiry", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#171512]">
      <Header />

      <main className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
        <div className="border-b border-[#171512]/12 pb-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B85D3B]">
            Client Concierge
          </p>
          <h1 className="font-display mt-2 text-5xl font-normal leading-none text-[#171512] sm:text-6xl">
            Get in <span className="italic">Touch</span>
          </h1>
          <p className="mt-3 max-w-lg text-sm text-[#6E685F] sm:text-base">
            Questions about sizing, styling, or an existing order? Our studio team replies within one business day.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left Studio Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE6]">
              <img
                src={imgBag}
                alt="Dress Me Colombo Atelier"
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-[#171512]/90 px-4 py-2 text-[#F8F6F2]">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#E09B7F]">Flagship</p>
                <p className="font-display text-lg">Colombo 07 Studio</p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {[
                { icon: MapPin, label: "Visit Us", value: "42 Ward Place, Colombo 07, Sri Lanka" },
                { icon: Phone, label: "Call Us", value: "+94 112 123 4567" },
                { icon: Mail, label: "Email", value: "dressme@dress.lk", href: "mailto:dressme@dress.lk" },
                { icon: Clock, label: "Studio Hours", value: "Mon – Sat, 9:00 AM – 8:00 PM" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 border border-[#171512]/10 bg-white p-4"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" strokeWidth={1.6} />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6E685F]">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a href={item.href} className="mt-0.5 block text-sm font-medium text-[#171512] hover:text-[#B85D3B]">
                          {item.value}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm font-medium text-[#171512]">{item.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 border border-[#171512]/12 bg-white p-6 sm:p-10 md:p-12">
            {sent ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#2F4A3B]/10 text-[#2F4A3B]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="font-display text-3xl text-[#171512]">Message Received</h2>
                <p className="mt-2 max-w-sm text-sm text-[#6E685F]">
                  Thank you for reaching out. One of our stylists will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 border border-[#171512] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#171512] transition hover:bg-[#171512] hover:text-white"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-display text-3xl text-[#171512]">Send a Note</h2>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="mt-2 w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#171512] outline-none transition focus:border-[#171512]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-2 w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#171512] outline-none transition focus:border-[#171512]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="mt-2 w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#171512] outline-none transition focus:border-[#171512]"
                  >
                    <option>Order Inquiry</option>
                    <option>Sizing &amp; Fit Help</option>
                    <option>Returns &amp; Exchanges</option>
                    <option>Private Styling Appointment</option>
                    <option>Wholesale &amp; Press</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171512]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="5"
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can we help?"
                    className="mt-2 w-full border border-[#171512]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#171512] outline-none transition focus:border-[#171512] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 bg-[#171512] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] transition hover:bg-[#B85D3B]"
                >
                  Send Message
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
