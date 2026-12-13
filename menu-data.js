// Price ya item badalna ho to sirf is file mein badlo.

const MENU = [
  {
    id: "burgers", type: "food", title: "Burgers", columns: ["Aloo Tikki", "Veg Tikki"],
    items: [
      ["Simply", 79, 89], ["Tandoori", 89, 99], ["Makhani", 89, 99],
      ["Chilli Cheesy", 109, 119], ["Paneer Tikka", 129, 139], ["Double Trouble", 149, 159]
    ],
    note: "Add cheese slice: ₹20 extra"
  },
  {
    id: "burgerizaaa", type: "food", title: "Burgerizaaa",
    items: [["Burgerizaaa", 99], ["Cheesy Burgerizaaa", 109]]
  },
  {
    id: "pizza", type: "food", title: "Pizza", columns: ["Regular", "Premium"],
    items: [
      ["Margherita", 159, 239], ["OTC", 169, 259], ["Sweet Corn", 179, 269],
      ["Tandoori", 189, 279], ["Makhani", 189, 289], ["Paneer Tikka", 199, 299],
      ["Fully Loaded", 209, 319], ["CCC Special 6-Senses", null, 329]
    ],
    note: "Make it cheesy: ₹20 / ₹40 extra"
  },
  {
    id: "pasta", type: "food", title: "Pasta",
    items: [["Red Sauce", 169], ["White Sauce", 169], ["Pink Sauce", 179]]
  },
  {
    id: "garlic-bread", type: "food", title: "Garlic Bread",
    items: [["Simply", 89], ["Cheesy", 99], ["Spicy", 119], ["Paneer Tikka", 139], ["Garlic Pav", 139]],
    note: "Add cheese slice: ₹20 extra"
  },
  {
    id: "chinese", type: "food", title: "Chinese Cuisine",
    items: [
      ["Spring Roll (4 pcs)", 109], ["Spring Roll (8 pcs)", 189], ["Chilli Potato", 139],
      ["Manchurian (Dry/Gravy)", 139], ["Hakka Noodles", 149], ["Crispy Corn", 149],
      ["Chinese Bhel", 149], ["Honey Chilli Potato", 159], ["Chilli Garlic Noodles", 159],
      ["Chilli Paneer", 199]
    ]
  },
  {
    id: "fries", type: "food", title: "Fries",
    items: [["Simply Salted", 89], ["Peri Peri", 99], ["Makhani", 119], ["Cheesy", 139], ["Tropicana", 159]]
  },
  {
    id: "tea", type: "drinks", title: "Tea",
    items: [["Masala Tea", 25], ["Ginger Tea", 25], ["Black Tea", 25], ["Lemon Tea", 25], ["Green Tea", 30], ["Desi Kahwa", 30]]
  },
  {
    id: "hot-coffee", type: "drinks", title: "Hot Coffee",
    items: [
      ["Black Coffee", 30], ["Hot Milk", 30], ["Hot Bournvita", 40], ["Hot Coffee", 45],
      ["Hazelnut Coffee", 49], ["Special Ginger Coffee", 55], ["Hot Milk Chocolate", 75]
    ]
  },
  {
    id: "cold-coffee", type: "drinks", title: "Cold Coffee",
    items: [
      ["Simple Cold Coffee", 69], ["Thick Cold Coffee", 79], ["Hazelnut Cold Coffee", 89],
      ["Caramel Cold Coffee", 89], ["Special Crunch", 99]
    ],
    note: "Add vanilla ₹20 · Add chocolate ₹25"
  },
  {
    id: "shakes", type: "drinks", title: "Shakes",
    items: [
      ["Vanilla / Strawberry / Guava", 99], ["Butterscotch / Mango", 109], ["Black Currant / Chocolate", 109],
      ["Oreo / Kesar Pista / Dairy Milk", 119], ["Brownie / Kitkat", 129], ["Ferrero / Dry Fruits Shake", 149]
    ]
  },
  {
    id: "mastani", type: "drinks", title: "Mastani",
    items: [["Strawberry", 139], ["Pista", 139], ["Butterscotch", 149], ["Mango", 149], ["Chocolate", 149], ["Anjeer", 179], ["Dry Fruit", 179]]
  },
  {
    id: "mocktails", type: "drinks", title: "Mocktails",
    items: [
      ["Fresh Lemon (Soda)", 79], ["Strawberry / Mango", 89], ["Mint Mojito / Guava", 89], ["Black Currant", 89],
      ["Spicy Kiwi", 99], ["Watermelon", 99], ["Blue Lagoon", 99], ["Green Apple", 99]
    ]
  },
  {
    id: "iced-tea", type: "drinks", title: "Iced Tea",
    items: [["Lemon", 79], ["Watermelon", 89], ["Peach", 89], ["Guava", 99], ["Mango", 99], ["Green Apple", 99]]
  }
];

// start/end 24-hour format mein (13 = 1 PM)
const OFFERS = [
  { start: 9,  end: 10, time: "9 – 10 AM",   name: "Masala Tea + Bread Toast", price: "₹49" },
  { start: 10, end: 11, time: "10 – 11 AM",  name: "Veg Maggie",               price: "₹35" },
  { start: 12, end: 13, time: "12 – 1 PM",   name: "Peach Iced Tea",           price: "₹45" },
  { start: 13, end: 14, time: "1 – 2 PM",    name: "Any Noodles",              price: "₹99" },
  { start: 14, end: 15, time: "2 – 3 PM",    name: "Any Pasta",                price: "₹99" },
  { start: 15, end: 16, time: "3 – 4 PM",    name: "Caramel Cold Coffee",      price: "₹49" },
  { start: 17, end: 18, time: "5 – 6 PM",    name: "Small Bites",              price: "₹79" },
  { start: 19, end: 21, time: "7 – 9 PM",    name: "Any Soup",                 price: "₹49" },
  { start: 20, end: 24, time: "8 PM onwards", name: "Chocolava with Ice Cream", price: "₹59" },
  { start: 20, end: 24, time: "8 PM onwards", name: "Any Sundae",              price: "₹99" },
  { start: 20, end: 24, time: "8 PM onwards", name: "Pizza",                   price: "20% OFF" }
];
