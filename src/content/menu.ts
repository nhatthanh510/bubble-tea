/* ---------------------------------------------------------------------------
   Live menu, transcribed from the Boba House Uber Eats storefront
   (ubereats.com/au/store/boba-house/6tSjJcq1Qmid-oyikU08FA) on 2 Aug 2026.

   Item names are kept verbatim, including the spellings Uber Eats carries
   ("Peach Olong Milk Tea", "Wintermelon Soda", lowercase "lychee smoothie").
   Fix them here and they change everywhere.

   Prices are AUD in cents.
--------------------------------------------------------------------------- */

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  badge?: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

export function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

function item(
  id: string,
  name: string,
  description: string,
  priceCents: number,
  badge?: string,
): MenuItem {
  return { id, name, description, priceCents, badge };
}

/**
 * Uber Eats' four top-ranked items, in its own order. `categoryId` tells the
 * artwork which vessel to draw.
 */
export const featured = [
  {
    id: "brown-sugar-milk",
    name: "Brown Sugar Milk",
    description: "Sweet and creamy milk infused with brown sugar.",
    priceCents: 810,
    badge: "No. 1 most liked",
    categoryId: "milk-tea",
  },
  {
    id: "taiwanese-chicken-bites",
    name: "Taiwanese style chicken bites",
    description:
      "Crispy bites filled with juicy chicken, bursting with Taiwanese-inspired flavours.",
    priceCents: 1350,
    badge: "No. 2 most liked",
    categoryId: "snack-and-desserts",
  },
  {
    id: "taro-milk-tea-featured",
    name: "Taro Milk Tea",
    description: "Creamy tea infused with taro flavour.",
    priceCents: 790,
    badge: "No. 3 most liked",
    categoryId: "milk-tea",
  },
  {
    id: "original-large-fried-chicken",
    name: 'Taiwanese "Original" Large Fried Chicken',
    description: "Crispy fried chicken with a Taiwanese twist.",
    priceCents: 1550,
    badge: "Kitchen favourite",
    categoryId: "snack-and-desserts",
  },
] as const;

export const categories: MenuCategory[] = [
  {
    id: "brewed-tea",
    label: "Brewed Tea",
    items: [
      item("jasmine-green-tea", "Jasmine Green Tea", "Floral and refreshing, this tea is perfect for a calming break.", 540),
      item("oolong-tea", "Oolong Tea", "A partially fermented tea with a smooth, floral flavour.", 540),
      item("assam-black-tea", "Assam Black Tea", "Strong and malty black tea from Assam region.", 540),
    ],
  },
  {
    id: "tea-and-flavour",
    label: "Tea and Flavour",
    items: [
      item("strawberry-green-tea", "Strawberry Green Tea", "A refreshing blend of green tea infused with sweet strawberry flavour.", 750),
      item("guava-green-tea", "Guava Green Tea", "Guava-infused green tea.", 750),
      item("grapefruit-green-tea", "Grapefruit Green Tea", "Refreshing grapefruit-infused jasmine green tea.", 750),
      item("peach-jasmine-green-tea", "Peach Jasmine Green Tea", "Delicate green tea infused with sweet peach and jasmine flavours.", 750),
      item("lychee-oolong-tea", "Lychee Oolong Tea", "A refreshing tea infused with the sweet and floral flavours of lychee.", 750),
      item("passionfruit-jasmine-green-tea", "Passionfruit Jasmine Green Tea", "Fragrant green tea infused with passionfruit and jasmine.", 750),
      item("winter-melon-assam-black-tea", "Winter Melon Assam Black Tea", "Refreshing black tea infused with sweet winter melon flavour.", 750),
      item("mango-jasmine-green-tea", "Mango Jasmine Green Tea", "Sweet and refreshing green tea infused with mango and jasmine.", 750),
      item("dragon-fruit-black-tea", "Dragon Fruit Black tea", "Fruity and refreshing black tea infused with dragon fruit flavour.", 750),
      item("grape-green-tea", "Grape Green tea", "Freshly brewed green tea infused with sweet grape flavour.", 750),
      item("kiwi-green-tea", "Kiwi Green tea", "Freshly brewed green tea infused with kiwi flavour.", 750),
      item("watermelon-black-tea", "Watermelon black tea", "Refreshing black tea infused with sweet watermelon flavour.", 750),
      item("lychee-green-tea", "Lychee Green Tea", "Refreshing green tea infused with Lychee flavour.", 750),
      item("peach-black-tea", "Peach Black Tea", "Refreshing black tea infused with peach flavour.", 750),
      item("passionfruit-black-tea", "Passionfruit Black Tea", "Refreshing black tea infused with passionfruit flavour.", 750),
    ],
  },
  {
    id: "milk-tea",
    label: "Milk Tea",
    items: [
      item("brown-sugar-milk", "Brown Sugar Milk", "Sweet and creamy milk infused with brown sugar.", 810, "No. 1 most liked"),
      item("taro-milk-tea", "Taro Milk Tea", "Creamy tea infused with taro flavour.", 790, "No. 3 most liked"),
      item("jasmine-green-milk-tea", "Jasmine Green Milk Tea", "Floral and creamy tea infused with jasmine green tea leaves.", 750),
      item("matcha-milk-tea", "Matcha Milk Tea", "Green tea infused milk tea with a subtle matcha flavour.", 790),
      item("mango-milk-tea", "Mango Milk Tea", "Sweet and creamy tea infused with mango flavour.", 790),
      item("coconut-milk-tea", "Coconut Milk Tea", "Creamy tea infused with coconut milk.", 790),
      item("chocolate-milk-tea", "Chocolate Milk Tea", "Rich and creamy tea infused with chocolate flavour.", 790),
      item("honeydew-milk-tea", "Honeydew Milk Tea", "Creamy tea infused with honeydew flavour.", 790),
      item("strawberry-milk-tea", "Strawberry Milk Tea", "Sweet and creamy tea infused with strawberry flavour.", 790),
      item("classic-milk-tea", "Classic Milk Tea", "Smooth and creamy black tea infused with milk.", 790),
      item("oolong-milk-tea", "Oolong Milk Tea", "Smooth and creamy tea infused with the subtle flavour of oolong.", 750),
      item("thai-milk-tea", "Thai Milk Tea", "Sweet and creamy black tea drink.", 790),
      item("peach-olong-milk-tea", "Peach Olong Milk Tea", "Smooth and creamy tea infused with peach flavour.", 790),
      item("watermelon-milk-tea", "Watermelon Milk Tea", "Refreshing tea infused with sweet watermelon flavour.", 790),
      item("strawberry-matcha", "Strawberry Matcha", "Creamy matcha milk tea infused with strawberry flavour.", 810),
    ],
  },
  {
    id: "snack-and-desserts",
    label: "Snack and desserts",
    items: [
      item("taiwanese-chicken-bites", "Taiwanese style chicken bites", "Crispy bites filled with juicy chicken, bursting with Taiwanese-inspired flavours.", 1350, "No. 2 most liked"),
      item("original-large-fried-chicken", 'Taiwanese "Original" Large Fried Chicken', "Crispy fried chicken with a Taiwanese twist.", 1550),
      item("chicken-nuggets-and-chips", "Chicken Nuggets and Chips", "Crispy chicken pieces served with golden chips.", 1300),
      item("calamari-squid-rings-and-chips", "Calamari Squid Rings and Chips", "Crispy squid rings served with chips.", 1300),
      item("flathead-and-chips", "Flathead and Chips", "Crispy battered flathead served with chips.", 1300),
    ],
  },
  {
    id: "smoothie",
    label: "Smoothie",
    items: [
      item("mango-smoothie", "Mango Smoothie", "Sweet and refreshing blend of mango puree.", 890),
      item("mix-berry-smoothie", "Mix Berry Smoothie", "Blend of mixed berries in a refreshing smoothie.", 890),
      item("strawberry-smoothie", "Strawberry Smoothie", "Fresh strawberries blended to a smooth and refreshing drink.", 890),
      item("lychee-smoothie", "lychee smoothie", "Refreshing lychee blended to a smooth delight.", 890),
      item("dragon-fruit-smoothie", "Dragon Fruit Smoothie", "Refreshing blend of dragon fruit.", 890),
      item("watermelon-smoothie", "Watermelon Smoothie", "Refreshing blend of watermelon puree.", 890),
    ],
  },
  {
    id: "slushie",
    label: "Slushie",
    items: [
      item("mango-slushie", "Mango Slushie", "Sweet and refreshing mango drink.", 890),
      item("lychee-slushie", "Lychee Slushie", "Refreshing lychee drink blended to a slushy treat.", 890),
      item("strawberry-slushie", "Strawberry Slushie", "Sweet and refreshing strawberry drink.", 890),
      item("taro-slushie", "Taro Slushie", "Sweet and refreshing taro flavoured drink.", 890),
      item("mix-berry-slushie", "Mix Berry Slushie", "A refreshing blend of mixed berries in a slushy treat.", 890),
      item("passionfruit-slushie", "Passionfruit Slushie", "Refreshing tropical drink with a sweet passionfruit twist.", 890),
      item("matcha-frappe", "Matcha Frappe", "Refreshing green tea slushy.", 910),
      item("milo-slushie", "Milo Slushie", "Chocolate-flavoured slushie made with Milo.", 890),
      item("grape-slushie", "Grape Slushie", "Sweet and refreshing grape flavoured drink.", 890),
      item("watermelon-slushie", "Watermelon Slushie", "Refreshing watermelon blended into a cool slush.", 890),
      item("chocolate-frappe", "Chocolate Frappe", "Chocolate slushie blended to a smooth, icy treat.", 910),
    ],
  },
  {
    id: "popping-soda",
    label: "Popping Soda",
    items: [
      item("grapefruit-soda", "Grapefruit Soda", "Fizzy soda infused with grapefruit flavour.", 750),
      item("passionfruit-and-mango-soda", "Passionfruit and Mango Soda", "Fruity soda bursting with passionfruit and mango flavours.", 750),
      item("wintermelon-soda", "Wintermelon Soda", "Refreshing wintermelon flavoured soda.", 750),
      item("peach-soda", "Peach Soda", "Fizzy soda infused with sweet peach flavour.", 750),
      item("strawberry-soda", "Strawberry Soda", "Fizzy soda infused with sweet strawberry flavour.", 750),
      item("lychee-soda", "Lychee Soda", "Fizzy soda infused with sweet lychee flavour.", 750),
      item("mango-soda", "Mango Soda", "Fizzy soda infused with sweet mango flavour.", 750),
      item("grape-soda", "Grape soda", "Fizzy soda with a sweet grape flavour.", 750),
      item("kiwi-soda", "Kiwi soda", "Fizzy soda infused with kiwi flavour.", 750),
    ],
  },
];

/** Rail order: the featured block first, then every category. */
export const railSections = [
  { id: "popular", label: "Most Popular" },
  ...categories.map(({ id, label }) => ({ id, label })),
];
