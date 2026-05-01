export type ProductCategory = "hoodies" | "shirts" | "sweatpants";
export type ProductSize = "XS" | "S" | "M" | "L" | "XL";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  sizes: ProductSize[];
  images: string[]; // [front, back, model-front, model-back]
  badge?: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "kronos-classic-do-i-look-like-him",
    name: "Kronos Classic — Do I Look Like Him",
    category: "hoodies",
    price: 3499,
    originalPrice: 4499,
    description: "The signature Kronos statement. 380 GSM heavy cotton. Built for the silence.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/do-i-look-like-him-front.webp",
      "/images/products/do-i-look-like-him-back.webp",
    ],
    badge: "SIGNATURE",
    isBestseller: true,
  },
  {
    id: "3",
    slug: "f1-racing-hoodie",
    name: "F1 Racing Hoodie",
    category: "hoodies",
    price: 3299,
    description: "Motorsport aesthetic meet high-fashion streetwear.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/nobg-f1-front.webp",
      "/images/products/nobg-f1-back.webp",
    ],
    isNew: true,
  },
  {
    id: "6",
    slug: "they-come-they-go",
    name: "They Come They Go Hoodie",
    category: "hoodies",
    price: 3499,
    description: "A reminder of the ephemeral.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/nobg-they-come-they-go-front.webp",
      "/images/products/nobg-they-come-they-go-back.webp",
    ],
    isBestseller: true,
  },
  {
    id: "2",
    slug: "dragon-zipper-hoodie",
    name: "Pink Dragon Zipper Jacket",
    category: "hoodies",
    price: 3999,
    originalPrice: 4999,
    description: "Intricate dragon embroidery on premium heavy-duty fleece.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/zipper-front.webp",
      "/images/products/zipper-back.webp",
    ],
    badge: "LIMITED",
    isNew: true,
  },
  {
    id: "5",
    slug: "hotwheels-oversized-shirt",
    name: "Hot Wheels Shirt",
    category: "shirts",
    price: 1899,
    originalPrice: 2499,
    description: "Nostalgic graphics on a 240 GSM boxy-fit tee.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/shirt-front.webp",
      "/images/products/shirt-back.webp",
    ],
    badge: "TRENDING",
  },
  {
    id: "4",
    slug: "scorpion-sweatpants",
    name: "Scorpion Sweatpants",
    category: "sweatpants",
    price: 2499,
    description: "Tapered premium joggers with scorpion embroidery.",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/pant-front.webp",
      "/images/products/pant-back.webp",
    ],
  },
];

export interface CustomisationBlank {
  id: string;
  type: "hoodie" | "shirt" | "sweatpants";
  label: string;
  basePrice: number;
  colors: { name: string; hex: string; frontImage: string; backImage: string }[];
}

export const customisationBlanks: CustomisationBlank[] = [
  {
    id: "hoodie",
    type: "hoodie",
    label: "Signature Hoodie",
    basePrice: 1999,
    colors: [
      { name: "Onyx Black", hex: "#1A1A1A", frontImage: "/images/customise/customisation-hoodies-front-(1).webp", backImage: "/images/customise/customisation-hoodies-back-(1).webp" },
      { name: "Storm Grey", hex: "#4A4845", frontImage: "/images/customise/customisation-hoodies-front-(2).webp", backImage: "/images/customise/customisation-hoodies-back-(2).webp" },
      { name: "Desert Sand", hex: "#C8B89A", frontImage: "/images/customise/customisation-hoodies-front-(3).webp", backImage: "/images/customise/customisation-hoodies-back-(3).webp" },
      { name: "Arctic White", hex: "#F2F1EF", frontImage: "/images/customise/customisation-hoodies-front-(4).webp", backImage: "/images/customise/customisation-hoodies-back-(4).webp" },
      { name: "Navy Blue", hex: "#1A2744", frontImage: "/images/customise/customisation-hoodies-front-(5).webp", backImage: "/images/customise/customisation-hoodies-back-(5).webp" },
      { name: "Forest Green", hex: "#2D4A3E", frontImage: "/images/customise/customisation-hoodies-front-(6).webp", backImage: "/images/customise/customisation-hoodies-back-(6).webp" },
      { name: "Burgundy", hex: "#6B2D3E", frontImage: "/images/customise/customisation-hoodies-front-(7).webp", backImage: "/images/customise/customisation-hoodies-back-(7).webp" },
      { name: "Slate Blue", hex: "#4A5A6E", frontImage: "/images/customise/customisation-hoodies-front-(8).webp", backImage: "/images/customise/customisation-hoodies-back-(8).webp" },
    ],
  },
  {
    id: "shirt",
    type: "shirt",
    label: "Oversized Shirt",
    basePrice: 1299,
    colors: [
      { name: "Onyx Black", hex: "#1A1A1A", frontImage: "/images/customise/customisation-shirts--front-(1).webp", backImage: "/images/customise/customisation-shirts-back-(1).webp" },
      { name: "Storm Grey", hex: "#4A4845", frontImage: "/images/customise/customisation-shirts--front-(2).webp", backImage: "/images/customise/customisation-shirts-back-(2).webp" },
      { name: "Desert Sand", hex: "#C8B89A", frontImage: "/images/customise/customisation-shirts--front-(3).webp", backImage: "/images/customise/customisation-shirts-back-(3).webp" },
      { name: "Arctic White", hex: "#F2F1EF", frontImage: "/images/customise/customisation-shirts--front-(4).webp", backImage: "/images/customise/customisation-shirts-back-(4).webp" },
      { name: "Navy Blue", hex: "#1A2744", frontImage: "/images/customise/customisation-shirts--front-(5).webp", backImage: "/images/customise/customisation-shirts-back-(5).webp" },
      { name: "Forest Green", hex: "#2D4A3E", frontImage: "/images/customise/customisation-shirts--front-(6).webp", backImage: "/images/customise/customisation-shirts-back-(6).webp" },
    ],
  },
  {
    id: "pants",
    type: "sweatpants",
    label: "Signature Joggers",
    basePrice: 1799,
    colors: [
      { name: "Onyx Black", hex: "#1A1A1A", frontImage: "/images/customise/sweatpants-front-(1).webp", backImage: "/images/customise/sweatpants-back-(1).webp" },
      { name: "Storm Grey", hex: "#4A4845", frontImage: "/images/customise/sweatpants-front-(2).webp", backImage: "/images/customise/sweatpants-back-(2).webp" },
      { name: "Desert Sand", hex: "#C8B89A", frontImage: "/images/customise/sweatpants-front-(3).webp", backImage: "/images/customise/sweatpants-back-(3).webp" },
      { name: "Arctic White", hex: "#F2F1EF", frontImage: "/images/customise/sweatpants-front-(4).webp", backImage: "/images/customise/sweatpants-back-(4).webp" },
    ],
  },
];

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}
