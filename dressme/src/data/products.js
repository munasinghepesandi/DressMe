import img1 from "../assets/img1.avif";
import img2 from "../assets/img2.webp";
import img3 from "../assets/img3.avif";
import img4 from "../assets/img4.avif";
import img5 from "../assets/img5.avif";
import img6 from "../assets/img6.webp";
import img7 from "../assets/img7.webp";
import img8 from "../assets/img8.avif";
import img9 from "../assets/img9.jpg";
import img10 from "../assets/img10.webp";
import img15 from "../assets/img15.avif";
import imgl from "../assets/imgl.webp";

export const PRODUCTS = [
  {
    id: 1,
    name: "Sand Crinkled Linen Co-Ord",
    category: "Women",
    subcategory: "Sets & Shirts",
    price: 68,
    originalPrice: 89,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 124,
    image: img6,
    colors: [
      { name: "Warm Sand", hex: "#D6BE9C" },
      { name: "Ivory", hex: "#F2EDE4" },
      { name: "Espresso", hex: "#3B312B" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "100% Breathable Crinkled Cotton-Linen",
    description:
      "Effortlessly draped button-down crafted in soft textured linen. Designed with a relaxed shoulder, pearlized buttons, and airy movement from morning café runs to evening dinners.",
  },
  {
    id: 2,
    name: "Tailored Navy Oxford Shirt",
    category: "Men",
    subcategory: "Shirts",
    price: 58,
    originalPrice: null,
    badge: "New",
    rating: 4.8,
    reviews: 89,
    image: img2,
    colors: [
      { name: "Midnight Navy", hex: "#28334A" },
      { name: "Crisp White", hex: "#F4F4F1" },
      { name: "Slate", hex: "#5F666D" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabric: "Organic Long-Staple Cotton Poplin",
    description:
      "A sharp, modern silhouette cut cleanly through the chest and waist. Subtle luster cotton fabric holds structure all day without feeling stiff.",
  },
  {
    id: 3,
    name: "Blush Smocked Floral Dress",
    category: "Women",
    subcategory: "Dresses",
    price: 54,
    originalPrice: 72,
    badge: "Sale",
    rating: 4.9,
    reviews: 201,
    image: img5,
    colors: [
      { name: "Blush Petal", hex: "#EBD6D8" },
      { name: "Alabaster", hex: "#F6F3EE" },
    ],
    sizes: ["XS", "S", "M", "L"],
    fabric: "Lightweight Viscose Crepe",
    description:
      "Romantic flutter sleeves meet a sculpting smocked bodice in this effortless warm-weather mini dress. Pairs seamlessly with block heels or white sneakers.",
  },
  {
    id: 4,
    name: "Pearl & Cognac Tote Bag",
    category: "Accessories",
    subcategory: "Bags",
    price: 48,
    originalPrice: null,
    badge: "Trending",
    rating: 4.9,
    reviews: 156,
    image: img8,
    colors: [
      { name: "Pearl / Cognac", hex: "#EDE4D8" },
      { name: "Noir", hex: "#1F1D1B" },
      { name: "Taupe", hex: "#A8998A" },
    ],
    sizes: ["One Size"],
    fabric: "Structured Vegan Pebble Leather",
    description:
      "Minimalist everyday tote featuring contrast cognac straps, belted side cinches, and a spacious lined interior built to carry your laptop, journal, and daily essentials.",
  },
  {
    id: 5,
    name: "Waffle Knit Resort Shirt",
    category: "Men",
    subcategory: "Shirts",
    price: 46,
    originalPrice: 60,
    badge: "Sale",
    rating: 4.7,
    reviews: 67,
    image: img10,
    colors: [
      { name: "Oatmeal", hex: "#DEC7A8" },
      { name: "Chalk", hex: "#EFECE6" },
      { name: "Olive", hex: "#59604D" },
    ],
    sizes: ["S", "M", "L", "XL"],
    fabric: "Textured Cotton Waffle Weave",
    description:
      "Breathable short-sleeve camp-inspired shirt in tactile waffle knit. Ideal layered open over a tank or buttoned up with tailored linen trousers.",
  },
  {
    id: 6,
    name: "Dusty Rose Wide-Leg Trouser",
    category: "Women",
    subcategory: "Bottoms",
    price: 62,
    originalPrice: null,
    badge: "New",
    rating: 4.8,
    reviews: 93,
    image: img3,
    colors: [
      { name: "Dusty Rose", hex: "#CFA5A8" },
      { name: "Stone", hex: "#CFC9BF" },
      { name: "Charcoal", hex: "#353331" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "Soft-Touch Cotton Twill Blend",
    description:
      "Relaxed wide-leg silhouette with high-rise drawstring comfort and architectural patch pockets. Moves effortlessly from travel days to off-duty weekends.",
  },
  {
    id: 7,
    name: "Cream Cloud Runner Sneakers",
    category: "Accessories",
    subcategory: "Footwear",
    price: 74,
    originalPrice: 95,
    badge: "Bestseller",
    rating: 4.9,
    reviews: 248,
    image: img9,
    colors: [
      { name: "Cream / Sand", hex: "#EBE3D5" },
      { name: "All Ivory", hex: "#F7F5F0" },
    ],
    sizes: ["37", "38", "39", "40", "41", "42"],
    fabric: "Layered Suede & Smooth Eco-Leather",
    description:
      "Sculptural chunky soles cushioned for all-day walking, balanced with tonal suede overlays in soft cream and sand.",
  },
  {
    id: 8,
    name: "Pinstripe Tailored Trousers",
    category: "Men",
    subcategory: "Bottoms",
    price: 66,
    originalPrice: null,
    badge: "Trending",
    rating: 4.8,
    reviews: 74,
    image: imgl,
    colors: [
      { name: "Slate Pinstripe", hex: "#6F757D" },
      { name: "Espresso", hex: "#3A312C" },
    ],
    sizes: ["30", "32", "34", "36"],
    fabric: "Wrinkle-Resistant Wool-Blend Suiting",
    description:
      "Precision-cut slim tapered trousers finished with micro-pinstripe weave and concealed hook fastening. Effortless dressed up or styled down with knits.",
  },
  {
    id: 9,
    name: "Ribbed Noir Stripe Crop Top",
    category: "Women",
    subcategory: "Tops",
    price: 32,
    originalPrice: null,
    badge: "Essential",
    rating: 4.6,
    reviews: 112,
    image: img1,
    colors: [
      { name: "Noir / Ivory", hex: "#202022" },
      { name: "Espresso", hex: "#43342C" },
    ],
    sizes: ["XS", "S", "M", "L"],
    fabric: "Fine-Gauge Stretch Ribbed Cotton",
    description:
      "A sleek capsule staple with crisp pinstripe ribbing and a flattering scooped neckline. Made to pair with high-waisted denim or tailored trousers.",
  },
  {
    id: 10,
    name: "Cobalt Mosaic Shift Dress",
    category: "Women",
    subcategory: "Dresses",
    price: 56,
    originalPrice: 70,
    badge: "Sale",
    rating: 4.7,
    reviews: 83,
    image: img4,
    colors: [
      { name: "Cobalt / White", hex: "#2D6BB3" },
      { name: "Terracotta", hex: "#B85D3B" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    fabric: "Printed Airy Cotton Lawn",
    description:
      "Sun-washed Mediterranean tile print on an easy button-front silhouette. Crisp mandarin collar and breezy A-line drape built for sunny days.",
  },
  {
    id: 11,
    name: "Ivory Geometric Dress Shirt",
    category: "Men",
    subcategory: "Shirts",
    price: 52,
    originalPrice: null,
    badge: "New",
    rating: 4.8,
    reviews: 61,
    image: img7,
    colors: [
      { name: "Pearl Print", hex: "#E9E3DF" },
      { name: "Warm White", hex: "#F7F5F1" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    fabric: "Breathable Jacquard Cotton",
    description:
      "Refined tonal geometric jacquard texture adds quiet character to this slim-modern long-sleeve shirt. Transition effortlessly from studio to dinner.",
  },
  {
    id: 12,
    name: "Navy Graphic Comfort Set",
    category: "Kids",
    subcategory: "Sets",
    price: 38,
    originalPrice: 48,
    badge: "Kids Pick",
    rating: 4.9,
    reviews: 142,
    image: img15,
    colors: [
      { name: "Deep Navy", hex: "#25314C" },
      { name: "Oatmeal", hex: "#DED5C8" },
    ],
    sizes: ["4-5Y", "6-7Y", "8-9Y", "10-12Y"],
    fabric: "100% Brushed Organic Fleece Cotton",
    description:
      "Ultra-soft relaxed hoodie and matching shorts set made for play, weekends, and cozy travel days. Gentle on skin and built to last wash after wash.",
  },
];

export const CATEGORIES = ["All", "Women", "Men", "Kids", "Accessories"];
export const FREE_SHIPPING_THRESHOLD = 100;
