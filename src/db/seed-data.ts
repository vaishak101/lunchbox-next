// Demo dataset. Plain data only (no app imports) so scripts/seed.ts can load it.
import type { Category } from "./schema.ts";

export const DEMO_USER_ID = "00000000-0000-4000-8000-000000000001";
export const DEMO_ADMIN_ID = "00000000-0000-4000-8000-0000000000a1";

type SeedUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string | null;
  role: "user" | "admin";
  isDemo: boolean;
};

export const seedUsers: SeedUser[] = [
  {
    id: DEMO_USER_ID,
    name: "Demo Diner",
    email: "demo@lunchbox.dev",
    phone: "+91 98765 43210",
    address: "42 MG Road, Bengaluru, Karnataka",
    role: "user",
    isDemo: true,
  },
  {
    id: DEMO_ADMIN_ID,
    name: "Demo Admin",
    email: "admin@lunchbox.dev",
    phone: "+91 90000 00001",
    address: null,
    role: "admin",
    isDemo: true,
  },
  // Sample customers so the admin views have data (names from the original testimonials).
  ...[
    ["Audrey Romero", "audrey"],
    ["Brennan Moore", "brennan"],
    ["Andrea Neal", "andrea"],
    ["Austin Montgomery", "austin"],
    ["Lily Hansen", "lily"],
  ].map(([name, handle], i) => ({
    id: `00000000-0000-4000-8000-00000000010${i}`,
    name: name!,
    email: `${handle}@example.com`,
    phone: `+91 91234 5670${i}`,
    address: `${10 + i * 7} Residency Road, Bengaluru`,
    role: "user" as const,
    isDemo: true,
  })),
];

type SeedMenuItem = { id: number; name: string; description: string; category: Category; price: number; veg: boolean };

// Prices in rupees here; converted to paise on insert.
export const seedMenu: SeedMenuItem[] = [
  { id: 1, name: "Paneer Tikka", description: "Char-grilled cottage cheese, peppers and onion in a smoky tandoori marinade.", category: "starter", price: 249, veg: true },
  { id: 2, name: "Chicken 65", description: "Crisp, fiery fried chicken tossed with curry leaves and green chilli.", category: "starter", price: 279, veg: false },
  { id: 3, name: "Hara Bhara Kebab", description: "Spinach, peas and potato patties, pan-seared and served with mint chutney.", category: "starter", price: 199, veg: true },
  { id: 4, name: "Butter Chicken", description: "Tandoori chicken simmered in a velvety tomato, butter and fenugreek gravy.", category: "maincourse", price: 349, veg: false },
  { id: 5, name: "Dal Makhani", description: "Black lentils slow-cooked overnight with butter and cream.", category: "maincourse", price: 249, veg: true },
  { id: 6, name: "Palak Paneer", description: "Soft paneer cubes in a garlicky spinach purée.", category: "maincourse", price: 279, veg: true },
  { id: 7, name: "Mutton Rogan Josh", description: "Kashmiri-style lamb curry with aromatic spices and chilli.", category: "maincourse", price: 429, veg: false },
  { id: 8, name: "Chole Masala", description: "Punjabi chickpea curry with tangy, spiced onion-tomato masala.", category: "maincourse", price: 219, veg: true },
  { id: 9, name: "Veg Biryani", description: "Fragrant basmati layered with vegetables, saffron and fried onions.", category: "rice", price: 259, veg: true },
  { id: 10, name: "Chicken Dum Biryani", description: "Hyderabadi-style biryani, sealed and slow-cooked with marinated chicken.", category: "rice", price: 329, veg: false },
  { id: 11, name: "Jeera Rice", description: "Basmati rice tempered with cumin and ghee.", category: "rice", price: 149, veg: true },
  { id: 12, name: "Curd Rice", description: "South Indian comfort food: rice, yoghurt, mustard seeds and curry leaves.", category: "rice", price: 139, veg: true },
  { id: 13, name: "Butter Naan", description: "Tandoor-baked leavened bread brushed with butter.", category: "bread", price: 59, veg: true },
  { id: 14, name: "Garlic Naan", description: "Naan topped with garlic and fresh coriander.", category: "bread", price: 69, veg: true },
  { id: 15, name: "Tandoori Roti", description: "Whole-wheat flatbread from the clay oven.", category: "bread", price: 35, veg: true },
  { id: 16, name: "Gulab Jamun", description: "Warm milk-solid dumplings soaked in rose-cardamom syrup (2 pcs).", category: "dessert", price: 99, veg: true },
  { id: 17, name: "Rasmalai", description: "Soft cheese patties in chilled saffron milk with pistachio.", category: "dessert", price: 129, veg: true },
  { id: 18, name: "Gajar Halwa", description: "Slow-cooked carrot pudding with ghee, milk and nuts.", category: "dessert", price: 119, veg: true },
];

export const seedMessages = [
  { name: "Audrey Romero", email: "audrey@example.com", message: "Loved the biryani last Friday! Do you cater for office lunches of around 30 people?" },
  { name: "Justin Fleming", email: "justin@example.com", message: "Could you add a few more vegan options to the menu? The chole was fantastic." },
  { name: "Andrea Neal", email: "andrea@example.com", message: "Is the dining space available for a small birthday dinner next month?" },
];

/** Small deterministic PRNG so the demo data is identical on every reset. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** ~60 orders spread over the last 60 days, weighted towards popular dishes. */
export function buildSeedOrders(now = new Date()) {
  const rand = mulberry32(20240501);
  const customers = seedUsers.filter((u) => u.role === "user");
  const popular = [10, 4, 13, 5, 9, 1, 16, 14];
  const orders: { id: string; userId: string; createdAt: Date; items: { menuItemId: number; qty: number }[] }[] = [];

  for (let n = 0; n < 60; n++) {
    const customer = customers[Math.floor(rand() * customers.length)]!;
    const daysAgo = Math.floor(rand() * 60);
    const createdAt = new Date(now.getTime() - daysAgo * 86_400_000 - Math.floor(rand() * 8) * 3_600_000);
    const count = 1 + Math.floor(rand() * 4);
    const picked = new Map<number, number>();
    for (let i = 0; i < count; i++) {
      const id = rand() < 0.65 ? popular[Math.floor(rand() * popular.length)]! : 1 + Math.floor(rand() * seedMenu.length);
      picked.set(id, (picked.get(id) ?? 0) + 1 + Math.floor(rand() * 2));
    }
    orders.push({
      id: `00000000-0000-4000-9000-${String(n).padStart(12, "0")}`,
      userId: customer.id,
      createdAt,
      items: [...picked].map(([menuItemId, qty]) => ({ menuItemId, qty })),
    });
  }
  return orders;
}
