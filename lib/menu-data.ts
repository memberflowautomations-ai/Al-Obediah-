export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  tag?: "sign" | "veg" | "non-veg";
};

export type MenuSubgroup = {
  title?: string;
  items: MenuItem[];
};

export type MenuCategory = {
  id: string;
  title: string;
  eyebrow?: string;
  subgroups: MenuSubgroup[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "rice",
    title: "Rice",
    eyebrow: "Wok & Skillet",
    subgroups: [
      {
        items: [
          { name: "Veg Fried Rice", price: "190", tag: "veg" },
          { name: "Egg Fried Rice", price: "210", tag: "non-veg" },
          { name: "Chicken Fried Rice", price: "240", tag: "non-veg" },
          { name: "Prawns Fried Rice", price: "260", tag: "non-veg" },
          { name: "Veg Schezwan Fried Rice", price: "200", tag: "veg" },
          { name: "Egg Schezwan Fried Rice", price: "230", tag: "non-veg" },
          { name: "Chicken Schezwan Fried Rice", price: "250", tag: "non-veg" },
          { name: "Prawns Schezwan Fried Rice", price: "270", tag: "non-veg" },
          { name: "Mix Fried Rice", price: "299", tag: "non-veg" },
          { name: "Schezwan Mix Fried Rice", price: "310", tag: "non-veg" },
          { name: "Chicken Shawarma Rice", price: "250", tag: "non-veg" },
          { name: "Moru Moru Rice", price: "280", tag: "sign" },
          { name: "Chicken Pot Rice", price: "280", tag: "sign" },
          { name: "Ghee Rice", price: "170", tag: "veg" },
          { name: "Jeera Rice", price: "190", tag: "veg" },
          { name: "Curd Rice", price: "160", tag: "veg" },
          { name: "Dal Khicdi", price: "180", tag: "veg" },
        ],
      },
    ],
  },
  {
    id: "special-rice",
    title: "Al Obediah Special Rice",
    eyebrow: "The House Legacy",
    subgroups: [
      {
        items: [
          { name: "Chicken Bryani", price: "249", tag: "non-veg" },
          { name: "Mutton Bryani", price: "349", tag: "non-veg" },
          {
            name: "Sultani Chawal Chicken",
            price: "270",
            tag: "sign",
            description:
              "Signature rice prepared with handcrafted masala, chicken chunks, tossed with egg, topped with a sunny-side-up.",
          },
          {
            name: "Sultani Chawal Mutton",
            price: "370",
            tag: "sign",
            description:
              "Signature rice prepared with handcrafted masala, mutton chunks, tossed with egg, topped with a sunny-side-up.",
          },
          {
            name: "Begum Ki Chawal Chicken",
            price: "470 / 799",
            tag: "sign",
            description:
              "Fluffy mandi rice with chicken grill / alfaham, served with mayo and chutney.",
          },
          {
            name: "Begum Ki Chawal Mutton",
            price: "520 / 899",
            tag: "sign",
            description:
              "Fluffy mandi rice with mutton pepper fry, served with mayo and chutney.",
          },
          {
            name: "Begum Ki Chawal Fish",
            price: "699",
            tag: "sign",
            description:
              "Fluffy mandi rice served with fish alfaham, mayo and chutney.",
          },
          {
            name: "Begum Ki Chawal Mix",
            price: "1199",
            tag: "sign",
            description:
              "Fluffy mandi rice with mutton pepper (4 pcs), alfaham/grill (4 pcs), fish alfaham, mayo and chutney.",
          },
        ],
      },
    ],
  },
  {
    id: "appetizers",
    title: "Appetizers",
    eyebrow: "Small Bites",
    subgroups: [
      {
        title: "Veg",
        items: [
          { name: "Classic French Fries", price: "140", tag: "veg" },
          { name: "Peri Peri French Fries", price: "150", tag: "veg" },
          { name: "Cheesy Fries / Cheese Corn Nuggets", price: "170", tag: "veg" },
          { name: "Cheese Shots", price: "180", tag: "veg" },
          { name: "Bun-Buddy Veg", price: "210", tag: "sign" },
        ],
      },
      {
        title: "Non-Veg",
        items: [
          { name: "Loaded Moru Moru Fries", price: "240", tag: "non-veg" },
          { name: "Bigil Chicken (Half / Full)", price: "120 / 220", tag: "non-veg" },
          { name: "Japan Chicken", price: "270", tag: "sign" },
          { name: "Bun Buddy Chicken", price: "260", tag: "sign" },
        ],
      },
    ],
  },
  {
    id: "burgers",
    title: "Burger's",
    eyebrow: "Stacked & Toasted",
    subgroups: [
      {
        items: [
          { name: "Classic Veg Burger", price: "170", tag: "veg" },
          { name: "Paneer Cheese Burger", price: "190", tag: "veg" },
          { name: "Grilled Chicken Burger", price: "210", tag: "non-veg" },
          { name: "Shawarma Burger", price: "220", tag: "non-veg" },
          { name: "Moru Moru Chicken Burger", price: "230", tag: "non-veg" },
          { name: "Dynamite Chicken Burger", price: "240", tag: "non-veg" },
          { name: "Chicken Tower Burger", price: "290", tag: "non-veg" },
        ],
      },
    ],
  },
  {
    id: "momos",
    title: "Momo's",
    eyebrow: "Steamed & Tossed",
    subgroups: [
      {
        items: [
          { name: "Chicken Steam Momo's (6 pc)", price: "150", tag: "non-veg" },
          { name: "Chicken Fried Momo's (6 pc)", price: "160", tag: "non-veg" },
          { name: "Chicken Schezwan Momo's (6 pc)", price: "170", tag: "non-veg" },
        ],
      },
    ],
  },
  {
    id: "shawarma",
    title: "Shawarma Rolls & Plates",
    eyebrow: "From the Spit",
    subgroups: [
      {
        title: "Rolls",
        items: [
          { name: "Classic Shawarma Roll", price: "130", tag: "non-veg" },
          { name: "Mexican Shawarma Roll", price: "140", tag: "non-veg" },
          { name: "Tandoori Shawarma Roll", price: "150", tag: "non-veg" },
          { name: "Moroccan Shawarma", price: "170", tag: "non-veg" },
          { name: "Only Chicken Classic Roll", price: "190", tag: "non-veg" },
          { name: "Only Chicken Mexican Roll", price: "200", tag: "non-veg" },
        ],
      },
      {
        title: "Plates",
        items: [
          { name: "Classic Plate", price: "200", tag: "non-veg" },
          { name: "Mexican Plate", price: "210", tag: "non-veg" },
          { name: "Tandoori Plate", price: "240", tag: "non-veg" },
          { name: "Moru Moru Plate", price: "270", tag: "non-veg" },
          { name: "Only Chicken Classic Plate", price: "270", tag: "non-veg" },
          { name: "Only Chicken Mexican Plate", price: "280", tag: "non-veg" },
        ],
      },
    ],
  },
  {
    id: "signature-rolls",
    title: "Signature Rolls",
    eyebrow: "Al Obediah Originals",
    subgroups: [
      {
        items: [
          {
            name: "Chicken Sheek Roll (Normal / Jumbo)",
            price: "130 / 200",
            tag: "non-veg",
          },
          {
            name: "Mutton Sheek Roll (Normal / Jumbo)",
            price: "170 / 270",
            tag: "non-veg",
          },
          { name: "Moru Moru Shawarma Roll", price: "220", tag: "sign" },
        ],
      },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    eyebrow: "From the Tandoor",
    subgroups: [
      {
        items: [
          { name: "Seviyan (2 pc)", price: "20", tag: "veg" },
          { name: "Rumali Roti", price: "20", tag: "veg" },
          { name: "Kerala Parotha", price: "35", tag: "veg" },
          { name: "Lacha Parotha", price: "60", tag: "veg" },
          { name: "Tandoori Roti", price: "35", tag: "veg" },
          { name: "Tandoori Butter Roti", price: "40", tag: "veg" },
          { name: "Khubbos", price: "20", tag: "veg" },
          { name: "Naan", price: "40", tag: "veg" },
          { name: "Butter Naan", price: "45", tag: "veg" },
          { name: "Garlic Naan", price: "55", tag: "veg" },
          { name: "Kulcha", price: "45", tag: "veg" },
          { name: "Butter Kulcha", price: "50", tag: "veg" },
        ],
      },
    ],
  },
  {
    id: "addons",
    title: "Add-ons",
    eyebrow: "Extras",
    subgroups: [
      {
        items: [
          { name: "Extra Bun", price: "35", tag: "veg" },
          { name: "Extra Cheese", price: "30", tag: "veg" },
          { name: "Extra Mayo", price: "30", tag: "veg" },
          { name: "Extra Schezwan", price: "25", tag: "veg" },
          { name: "Extra Pickle", price: "20", tag: "veg" },
          { name: "Extra Chutney", price: "20", tag: "veg" },
          { name: "Plain Curd", price: "20", tag: "veg" },
          { name: "Extra Sauce", price: "20", tag: "veg" },
          { name: "Extra Peri Peri", price: "10", tag: "veg" },
          { name: "Packing Charge", price: "10" },
          { name: "Extra Begum Ki Chawal", price: "190", tag: "veg" },
        ],
      },
    ],
  },
  {
    id: "juice",
    title: "Fresh Juice",
    eyebrow: "Cold Pressed",
    subgroups: [
      {
        items: [
          { name: "Fresh Lime Juice", price: "50", tag: "veg" },
          { name: "Mosambi", price: "60", tag: "veg" },
          { name: "Orange", price: "60", tag: "veg" },
          { name: "Watermelon", price: "60", tag: "veg" },
          { name: "Pineapple", price: "60", tag: "veg" },
          { name: "Pomegranate", price: "90", tag: "veg" },
        ],
      },
    ],
  },
  {
    id: "falooda",
    title: "Falooda & Fruit Salad",
    eyebrow: "Chilled Indulgence",
    subgroups: [
      {
        items: [
          { name: "Falooda with Ice Cream", price: "130", tag: "veg" },
          { name: "Royal Falooda", price: "150", tag: "veg" },
          { name: "Kashmiri Falooda", price: "180", tag: "veg" },
          { name: "Al-Obediah Special Falooda", price: "200", tag: "sign" },
          { name: "Fruit Salad with Ice Cream", price: "100", tag: "veg" },
          { name: "Lychee Salad", price: "150", tag: "veg" },
          { name: "Al-Obediah Special Fruit Salad", price: "220", tag: "sign" },
        ],
      },
    ],
  },
  {
    id: "lassi",
    title: "Lassi",
    eyebrow: "Yogurt Coolers",
    subgroups: [
      {
        items: [
          { name: "Sweet Lassi", price: "70", tag: "veg" },
          { name: "Mango Lassi", price: "80", tag: "veg" },
          { name: "Fruit & Cream Lassi", price: "100", tag: "veg" },
          { name: "Al-Obediah Special Lassi", price: "120", tag: "sign" },
        ],
      },
    ],
  },
  {
    id: "sizzler",
    title: "Sizzler",
    eyebrow: "Served Sizzling",
    subgroups: [
      {
        items: [
          {
            name: "Sizzling Brownie with Ice Cream",
            price: "290",
            tag: "veg",
            description: "Choice of Vanilla, Chocolate or 3-in-1.",
          },
        ],
      },
    ],
  },
  {
    id: "desserts",
    title: "Ice Cream & Desserts",
    eyebrow: "Sweet Finale",
    subgroups: [
      {
        items: [
          { name: "Kulfi Cream & Nuts", price: "150", tag: "veg" },
          { name: "Brownie Fudge", price: "180", tag: "veg" },
          { name: "Gud Bud", price: "180", tag: "veg" },
          { name: "Black Forest", price: "180", tag: "veg" },
          { name: "Death by Chocolate", price: "220", tag: "veg" },
          { name: "Choco Bites", price: "230", tag: "veg" },
          { name: "Puttu Ice Cream", price: "280", tag: "veg" },
          { name: "Kunafa Classic", price: "270", tag: "sign" },
          { name: "Kunafa with Ice Cream", price: "299", tag: "sign" },
          { name: "Kunafa with Nutella", price: "299", tag: "sign" },
          { name: "Brownie Bomb", price: "250", tag: "veg" },
          { name: "Milky Way Biscoff", price: "270", tag: "veg" },
        ],
      },
    ],
  },
];
