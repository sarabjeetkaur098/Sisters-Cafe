/* ===== EDIT ME: all cafe details, menu items and photos live here ===== */
const CAFE = {
  address: "Shop 12, Main Market, Ropar, Punjab 140001",   // placeholder
  phone: "+91 98765 43210",                                 // placeholder
  email: "hello@sisterscafe.example",                       // reservation requests are sent here
  orderUrl: "",   // paste Zomato/Swiggy/WhatsApp link; if empty, Order buttons call the phone number
  instagram: "https://www.instagram.com/sisterscafe",
  facebook: "https://www.facebook.com/sisterscafe",
  hours: ["Mon – Fri: 10:00 am – 10:30 pm", "Sat – Sun: 9:00 am – 11:00 pm"]
};

/* cat: veg | non | bev   —   img: put photos in /images (or use any URL) */
const MENU = [
  { name:"Paneer Tikka Panini", cat:"veg", price:249, desc:"Smoky paneer, peppers and mint chutney, pressed golden.", img:["images/paneer-panini.jpg","https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=70"] },
  { name:"Classic Margherita Flatbread", cat:"veg", price:229, desc:"Slow-cooked tomato, mozzarella and fresh basil.", img:["images/margherita.jpg","https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=70"] },
  { name:"Loaded Veggie Flatbread", cat:"veg", price:279, desc:"Roasted vegetables, olives, corn and melted cheese.", img:["images/veggie-flatbread.jpg","https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=70"] },
  { name:"Crispy Veg Burger", cat:"veg", price:199, desc:"Crunchy golden patty, lettuce and house sauce.", img:["images/veg-burger.jpg","https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=70"] },
  { name:"Grilled Veggie Sandwich", cat:"veg", price:219, desc:"Grilled seasonal vegetables with herbed spread.", img:["images/veg-sandwich.jpg","https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=70"] },
  { name:"Peri-Peri Fries", cat:"veg", price:149, desc:"Hot, crisp fries tossed in peri-peri seasoning.", img:["images/fries.jpg","https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=70"] },
  { name:"Cheesy Garlic Bread", cat:"veg", price:169, desc:"Buttery garlic bread baked under bubbling cheese.", img:["images/garlic-bread.jpg","https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=900&q=70"] },
  { name:"Grilled Chicken Club Sandwich", cat:"non", price:299, desc:"Layers of grilled chicken, egg, lettuce and tomato.", img:["images/club-sandwich.jpg","https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=900&q=70"] },
  { name:"Spicy Chicken Tikka Wrap", cat:"non", price:279, desc:"Tandoori-spiced chicken, onions and mint mayo.", img:["images/tikka-wrap.jpg","https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=70"] },
  { name:"Chicken Tikka Burger", cat:"non", price:269, desc:"Juicy tikka-marinated chicken in a toasted bun.", img:["images/tikka-burger.jpg","https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=70"] },
  { name:"BBQ Grilled Chicken Bowl", cat:"non", price:329, desc:"BBQ chicken over rice with sautéed vegetables.", img:["images/bbq-bowl.jpg","https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=70"] },
  { name:"Herb Grilled Chicken Bowl", cat:"non", price:329, desc:"Herb-marinated chicken, greens and lemon dressing.", img:["images/herb-bowl.jpg","https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=70"] },
  { name:"Crispy Chicken Wings", cat:"non", price:299, desc:"Double-crisped wings with your choice of glaze.", img:["images/wings.jpg","https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=900&q=70"] },
  { name:"Chicken Strips", cat:"non", price:249, desc:"Golden, tender strips with a creamy dip.", img:["images/strips.jpg","https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=70"] },
  { name:"Hot Cappuccino", cat:"bev", price:149, desc:"Rich espresso under velvety steamed milk.", img:["images/cappuccino.jpg","https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=70"] },
  { name:"Iced Cappuccino", cat:"bev", price:169, desc:"Chilled espresso with cold foam.", img:["images/iced-cappuccino.jpg","https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=70"] },
  { name:"Classic Latte", cat:"bev", price:159, desc:"Smooth, milky and gently sweet.", img:["images/latte.jpg","https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=70"] },
  { name:"Cold Coffee", cat:"bev", price:179, desc:"Thick, creamy and blended cold.", img:["images/cold-coffee.jpg","https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=70"] },
  { name:"Caramel Frappe", cat:"bev", price:199, desc:"Blended coffee, caramel drizzle and cream.", img:["images/frappe.jpg","https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=70"] },
  { name:"Signature Blue Lagoon Mocktail", cat:"bev", price:179, desc:"Blue curaçao, lemon and sparkling soda.", img:["images/blue-lagoon.jpg","https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=70"] },
  { name:"Fresh Mint Mojito", cat:"bev", price:169, desc:"Muddled mint, lime and fizz over ice.", img:["images/mojito.jpg","https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=900&q=70"] },
  { name:"Iced Lemon Tea", cat:"bev", price:129, desc:"Brewed black tea, lemon and a touch of honey.", img:["images/lemon-tea.jpg","https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=70"] },
  { name:"Rich Hot Chocolate", cat:"bev", price:179, desc:"Dark chocolate melted into warm milk.", img:["images/hot-chocolate.jpg","https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=900&q=70"] },
  { name:"Masala Chai", cat:"bev", price:99, desc:"Slow-simmered with ginger, cardamom and spice.", img:["images/chai.jpg","https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=900&q=70"] },
  { name:"Fresh Fruit Smoothie", cat:"bev", price:199, desc:"Seasonal fruit blended with yogurt.", img:["images/smoothie.jpg","https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=900&q=70"] }
];

const GALLERY = [
  { img:["images/g1.jpg","https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=70"], alt:"Sunlit cafe interior with wooden tables", size:"tall" },
  { img:["images/g2.jpg","https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=70"], alt:"Barista pouring latte art", size:"" },
  { img:["images/g3.jpg","https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=70"], alt:"Close-up of a grilled flatbread", size:"" },
  { img:["images/g4.jpg","https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=70"], alt:"Blue lagoon mocktail with mint", size:"tall" },
  { img:["images/g5.jpg","https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=70"], alt:"Cozy corner with cushioned seating", size:"" },
  { img:["images/g6.jpg","https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=70"], alt:"Friends laughing over coffee", size:"wide" },
  { img:["images/g7.jpg","https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=70"], alt:"Freshly baked pastries on a stand", size:"" }
];

/* Page photos. First = your own file in /images (used if present), second = temporary free Unsplash photo. */
const PHOTOS = {
  "images/hero.jpg": ["images/hero.jpg", "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=900&q=70"],
  "images/story.jpg": ["images/story.jpg", "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=900&q=70"],
  "images/statement.jpg": ["images/statement.jpg", "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=70"]
};
