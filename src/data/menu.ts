// Full menu, transcribed from the printed Nine Bees & Co. menu.
// Price: number, or [half, full] tuple, or null ("ask at the counter").

export type Kind = "veg" | "nonveg";
export type Price = number | [number, number] | null;
export interface Dish {
  name: string;
  price: Price;
  kind: Kind;
  note?: string;
}
export interface Category {
  id: string;
  title: string;
  sub: string;
  image: string;
  dishes: Dish[];
}

import { img } from "./media";

const mk =
  (kind: Kind) =>
  (rows: [string, Price, string?][]): Dish[] =>
    rows.map(([name, price, note]) => ({ name, price, kind, note }));
const V = mk("veg");
const N = mk("nonveg");

export const categories: Category[] = [
  {
    id: "soups",
    title: "Soups",
    sub: "Steaming bowls to begin",
    image: img.chowmein,
    dishes: [
      ...V([
        ["Veg Clear Soup", 119],
        ["Veg Manchow Soup", 129],
        ["Tomato Soup", 129],
        ["Veg Hot & Sour Soup", 129],
        ["Veg Sweet Corn Soup", 149],
        ["Veg Thuppa Soup", 179],
        ["Veg Khow Suey Soup", 199],
      ]),
      ...N([
        ["Chicken Clear Soup", 129],
        ["Chicken Manchow Soup", 139],
        ["Chicken Hot & Sour Soup", 139],
        ["Chicken Mushroom Soup", 139],
        ["Chicken Lung Fung Soup", 159],
        ["Chicken Sweet Corn Soup", 169],
        ["Chicken Thuppa Soup", 199],
        ["Chicken Khow Suey Soup", 249],
      ]),
    ],
  },
  {
    id: "starters-chinese",
    title: "Starters · Chinese",
    sub: "Wok-tossed, crisp & fiery",
    image: img.chilliChicken,
    dishes: [
      ...V([
        ["Veg Manchurian Dry", 179],
        ["Veg 65", 179],
        ["Veg Crispy", 179],
        ["Salt & Pepper Corn", 189],
        ["Crispy Chilli Baby Corn", 189],
        ["Paneer Manchurian Dry", 219],
        ["Paneer Hot Garlic", 219],
        ["Paneer 65", 219],
        ["Paneer Chilly Dry", 219],
        ["Paneer Crispy", 229],
        ["Stir Fried", 229],
      ]),
      ...N([
        ["Chicken Lollipop (6 pcs)", 159],
        ["Chicken Lollipop Schezwan Dry (6 pcs)", 209],
        ["Chicken Manchurian Dry", 209],
        ["Chicken Hot Garlic", 209],
        ["Chicken 65", 209],
        ["Chicken Schezwan Dry", 209],
        ["Chicken Chilly Dry", 239],
        ["Chicken Crispy", 239],
        ["Prawns Chilli", 329],
        ["Fish Chilli", 329],
        ["Golden Fried Prawns", 329],
      ]),
    ],
  },
  {
    id: "starters-tandoor",
    title: "Starters · Tandoor",
    sub: "Smoke, char & marinade",
    image: img.kebabFlame,
    dishes: [
      ...V([
        ["Paneer Tikka (6 pcs)", 259],
        ["Paneer Pahadi Tikka (6 pcs)", 269],
        ["Paneer Malai Tikka (6 pcs)", 269],
      ]),
      ...N([
        ["Chicken Tikka (6 pcs)", 299],
        ["Chicken Hajari Kebab", 319],
        ["Chicken Pahari Kebab (6 pcs)", 339],
        ["Chicken Malai Tikka (6 pcs)", 359],
        ["Chicken Sikhari Kebab (6 pcs)", 359],
        ["Chicken Tangdi Kebab (4 pcs)", 409],
        ["Chicken Malai Tangdi Kebab (4 pcs)", 429],
        ["Chicken Tandoori", [279, 489]],
        ["Pomphret Fry", null],
        ["Prawns Tikka", 369],
        ["Prawns Pahadi Tikka", 379],
      ]),
    ],
  },
  {
    id: "noodles",
    title: "Noodles",
    sub: "Hakka to triple schezwan",
    image: img.hakka,
    dishes: [
      ...V([
        ["Veg Hakka Noodles", 179],
        ["Veg Schezwan Noodles", 219],
        ["Veg Singapore Noodles", 239],
        ["Veg Malaysian Noodles", 239],
        ["Veg Hongkong Noodles", 239],
        ["Veg Burnt Garlic Noodles", 259],
        ["Veg Gravy Noodles", 259],
        ["Veg Triple Noodles", 269],
      ]),
      ...N([
        ["Egg Hakka Noodles", 189],
        ["Egg Schezwan Noodles", 229],
        ["Chicken Hakka Noodles", 249],
        ["Chicken Schezwan Noodles", 269],
        ["Chicken Singapore Noodles", 269],
        ["Chicken Malaysian Noodles", 269],
        ["Chicken Burnt Garlic Noodles", 289],
        ["Mixed Hakka Noodles", 299],
        ["Chicken Gravy Noodles", 299],
        ["Chicken Triple Schezwan Noodles", 299],
      ]),
    ],
  },
  {
    id: "rice-chinese",
    title: "Rice · Chinese",
    sub: "Fried rice, with gravy",
    image: img.wokFlame,
    dishes: [
      ...V([
        ["Veg Fried Rice", 199],
        ["Veg Schezwan Fried Rice", 219],
        ["Mushroom Fried Rice", 229],
        ["Paneer Fried Rice", 239],
        ["Veg Burnt Garlic Rice", 259],
        ["Veg Triple Schezwan Fried Rice", 269],
        ["Veg Manchurian Rice", 269],
        ["Paneer Kepsa Rice", 349],
      ]),
      ...N([
        ["Egg Fried Rice", 209],
        ["Chicken Fried Rice", 239],
        ["Chicken Schezwan Fried Rice", 259],
        ["Chicken Triple Schezwan Fried Rice", 269],
        ["Mixed Fried Rice", 279],
        ["Mixed Schezwan Fried Rice", 299],
        ["Chicken Pot Rice", 329],
        ["Chicken Thousand Fried Rice", 349],
        ["Chicken Chopper Rice", 389],
        ["Chicken Kepsa Rice", 499],
      ]),
    ],
  },
  {
    id: "biryani",
    title: "Dum Biryani",
    sub: "Sealed, slow & fragrant",
    image: img.biryaniHandi,
    dishes: [
      ...V([
        ["Veg Dum Biryani", 189],
        ["Mushroom Dum Biryani", 209],
        ["Paneer Dum Biryani", 219],
        ["Paneer Tikka Dum Biryani", 249],
      ]),
      ...N([
        ["Egg Dum Biryani", 199],
        ["Chicken Dum Biryani", 249],
        ["Chicken Tikka Dum Biryani", 289],
        ["Kolkata Style Egg Dum Biryani", 299],
        ["Prawns Dum Biryani", 349],
        ["Kolkata Style Chicken Dum Biryani", 359],
        ["Mutton Dum Biryani", 429],
        ["Kolkata Style Mutton Dum Biryani", 449],
      ]),
    ],
  },
  {
    id: "matka-biryani",
    title: "Matka Biryani",
    sub: "Clay-pot sealed, cracked at the table",
    image: img.biryaniMatka,
    dishes: [
      ...V([
        ["Veg Matka Biryani", 279],
        ["Mushroom Matka Biryani", 309],
        ["Paneer Matka Biryani", 319],
        ["Paneer Tikka Matka Biryani", 349],
      ]),
      ...N([
        ["Egg Matka Biryani", 299],
        ["Chicken Matka Biryani", 339],
        ["Chicken Tikka Matka Biryani", 369],
        ["Prawns Matka Biryani", 449],
        ["Mutton Matka Biryani", 499],
      ]),
    ],
  },
  {
    id: "rice-indian",
    title: "Rice · Indian",
    sub: "H = half · F = full",
    image: img.biryaniPlate,
    dishes: V([
      ["Steam Rice", [69, 109]],
      ["Jeera Rice", [89, 139]],
      ["Veg Pulav", 209],
      ["Mushroom Pulav", 229],
      ["Paneer Pulav", 259],
    ]),
  },
  {
    id: "main-course",
    title: "Main Course",
    sub: "Gravies for naan & roti",
    image: img.paneerSkillet,
    dishes: [
      ...V([
        ["Aloo Palak", 169],
        ["Aloo Mattar", 169],
        ["Dum Aloo", 189],
        ["Veg Kadai", 209],
        ["Veg Kolhapuri", 209],
        ["Veg Handi", 209],
        ["Mushroom Masala", 229],
        ["Paneer Masala", 229],
        ["Paneer Kadai", 239],
        ["Paneer Mattar", 239],
        ["Veg Makhanwala", 249],
        ["Paneer Palak", 249],
        ["Paneer Butter Masala", 249],
        ["Veg Kofta", 269],
        ["Paneer Tikka Masala", 279],
        ["Paneer Mushroom Masala", 289],
        ["Paneer Malai Kofta", 299],
      ]),
      ...N([
        ["Egg Masala", 199],
        ["Chicken Masala", 229],
        ["Chicken Kolhapuri", 249],
        ["Chicken Kadai", 249],
        ["Chicken Do Plazza", 259],
        ["Chicken Tikka Masala", 269],
        ["Butter Chicken", 269],
        ["Chicken Handi", [299, 499]],
        ["Murgh Musallam", [359, 599]],
        ["Mutton Masala", 349],
        ["Mutton Kadai", 379],
        ["Mutton Handi", [399, 599]],
      ]),
    ],
  },
  {
    id: "oriental",
    title: "Oriental",
    sub: "Thai curries, coconut-rich",
    image: img.manchurian,
    dishes: N([
      ["Chicken Green Thai Curry", 399],
      ["Chicken Red Thai Curry", 399],
    ]),
  },
  {
    id: "dal",
    title: "Dal",
    sub: "Comfort in a bowl",
    image: img.thaliNaan,
    dishes: V([
      ["Dal Fry", 139],
      ["Dal Tadka", 159],
      ["Dal Khichdi", 159],
      ["Dal Khichdi Tadka", 179],
    ]),
  },
  {
    id: "thali",
    title: "Thali",
    sub: "A full plate, every day",
    image: img.thali,
    dishes: [
      ...V([["Veg Thali", 119]]),
      ...N([
        ["Egg Thali", 139],
        ["Chicken Thali", 159],
        ["Fish Thali", 169],
        ["Kolkata Special Thali", 199],
      ]),
    ],
  },
  {
    id: "combo",
    title: "Super Combo",
    sub: "Two plates, one price",
    image: img.manchurianDry,
    dishes: [
      ...V([
        ["Veg Noodles + Veg Manchurian", 199],
        ["Veg Fried Rice + Veg Manchurian", 249],
        ["Veg Noodles + Paneer 65 / Chilli", 249],
        ["Veg Fried Rice + Paneer 65 / Chilli", 269],
      ]),
      ...N([
        ["Chicken Noodles + Chicken Chilli / 65", 279],
        ["Chicken Fried Rice + Chicken Chilli / 65", 299],
      ]),
    ],
  },
  {
    id: "breads",
    title: "Breads",
    sub: "From the tandoor",
    image: img.tikkaSkewers,
    dishes: V([
      ["Chapati", 12],
      ["Tandoori Roti", 25],
      ["Butter Tandoori Roti", 35],
      ["Plain Naan", 30],
      ["Lachcha Paratha", 40],
      ["Kulcha", 45],
      ["Butter Naan", 45],
      ["Butter Lachcha Paratha", 50],
      ["Butter Garlic Naan", 55],
    ]),
  },
  {
    id: "sides",
    title: "Side Orders",
    sub: "Little extras",
    image: img.momosPlate,
    dishes: [
      ...V([
        ["Roasted Papad", 29],
        ["Fried Papad", 39],
        ["Masala Papad", 49],
        ["Mixed Raita", 59],
        ["Boondi Raita", 59],
        ["Green Salad", 59],
        ["Gulab Jamun", 29],
        ["Fruit Custard", 89],
      ]),
      ...N([
        ["Boiled Egg", 29],
        ["Egg Half Fry", 39],
        ["Double Omelette", 59],
        ["Cheese Single Omelette", 59],
        ["Egg Bhurji", 79],
      ]),
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    sub: "Cool, fizzy & hot",
    image: img.boba,
    dishes: V([
      ["Tea", 15],
      ["Nescafe", 19],
      ["Butter Milk", 39],
      ["Fresh Lime Soda", 49],
      ["Jaljeera Soda", 49],
      ["Cold Coffee", 69],
      ["Cool Floats", 69],
      ["Mojito", 69],
      ["Water (500 ml / 1 L)", [10, 20]],
      ["Cold Drinks", null, "MRP"],
    ]),
  },
];

export const formatPrice = (p: Price) =>
  p === null ? "Ask" : Array.isArray(p) ? `₹${p[0]} / ₹${p[1]}` : `₹${p}`;

// Chef's picks used across the site (price pulled from the menu above)
export interface Signature {
  id: string;
  name: string;
  tagline: string;
  price: number;
  kind: Kind;
  image: string;
  tags: string[];
}
export const signatures: Signature[] = [
  {
    id: "prawns-matka",
    name: "Prawns Matka Biryani",
    tagline: "A clay pot sealed with dough and cracked open at your table — saffron steam, plump prawns.",
    price: 449,
    kind: "nonveg",
    image: img.biryaniMatka,
    tags: ["smoky", "comfort", "rich"],
  },
  {
    id: "veg-matka",
    name: "Veg Matka Biryani",
    tagline: "The guest favourite for vegetarians — layered, fragrant, impossibly good.",
    price: 279,
    kind: "veg",
    image: img.biryaniClay,
    tags: ["comfort", "rich"],
  },
  {
    id: "chicken-tandoori",
    name: "Chicken Tandoori",
    tagline: "Charred at the edges, juicy inside. Order half, or the full bird for the table.",
    price: 279,
    kind: "nonveg",
    image: img.kebabFlame,
    tags: ["smoky", "spicy"],
  },
  {
    id: "schezwan-dry",
    name: "Chicken Schezwan Dry",
    tagline: "Fiery wok-tossed bites with a garlic-chilli kick. Pair it with fried rice.",
    price: 209,
    kind: "nonveg",
    image: img.chilliChicken,
    tags: ["spicy", "crunch"],
  },
  {
    id: "paneer-pahadi",
    name: "Paneer Pahadi Tikka",
    tagline: "Green herb marinade, tandoor-kissed paneer — six pieces of mint and smoke.",
    price: 269,
    kind: "veg",
    image: img.paneerSkewers,
    tags: ["smoky", "light"],
  },
  {
    id: "red-thai",
    name: "Chicken Red Thai Curry",
    tagline: "Silky coconut, red curry heat, built for steamed rice.",
    price: 399,
    kind: "nonveg",
    image: img.manchurian,
    tags: ["rich", "spicy", "comfort"],
  },
  {
    id: "hakka",
    name: "Veg Hakka Noodles",
    tagline: "Slick, smoky 'wok hei' noodles — the late-night classic.",
    price: 179,
    kind: "veg",
    image: img.chowmein,
    tags: ["light", "crunch", "comfort"],
  },
  {
    id: "momos",
    name: "Momos & Soup Combo",
    tagline: "Steamed momos with fiery red chutney and a hot bowl on the side — a regular's order.",
    price: 59,
    kind: "veg",
    image: img.momos,
    tags: ["light", "comfort", "spicy"],
  },
];
