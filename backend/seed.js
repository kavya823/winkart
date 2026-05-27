const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
  // MOBILES
  { name: "iPhone 15 Pro", description: "A17 Pro chip, Titanium design.", price: 134900, originalPrice: 144900, category: "Mobiles", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9", rating: 4.8, inStock: true, quantity: 50 },
  { name: "Samsung Galaxy S24 Ultra", description: "AI-powered flagship with S-Pen.", price: 129999, originalPrice: 139999, category: "Mobiles", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf", rating: 4.7, inStock: true, quantity: 40 },
  { name: "OnePlus 12", description: "Snapdragon 8 Gen 3, Hasselblad Camera.", price: 64999, originalPrice: 69999, category: "Mobiles", image: "https://images.unsplash.com/photo-1598327105666-5b89351cb315", rating: 4.6, inStock: true, quantity: 60 },
  
  // ELECTRONICS
  { name: "Sony WH-1000XM5", description: "Industry leading noise canceling headphones.", price: 29990, originalPrice: 34990, category: "Electronics", image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb", rating: 4.8, inStock: true, quantity: 25 },
  { name: "Apple MacBook Air M3", description: "13-inch liquid retina display, M3 chip.", price: 114900, originalPrice: 119900, category: "Electronics", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8", rating: 4.9, inStock: true, quantity: 15 },
  { name: "LG 55-inch OLED TV", description: "4K Smart OLED TV with Dolby Vision.", price: 124990, originalPrice: 169990, category: "Electronics", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1", rating: 4.7, inStock: true, quantity: 10 },
  
  // FASHION
  { name: "Nike Air Force 1 '07", description: "Classic white sneakers.", price: 7495, originalPrice: 8995, category: "Fashion", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a", rating: 4.7, inStock: true, quantity: 100 },
  { name: "Levi's 501 Original Jeans", description: "Straight fit blue denim jeans.", price: 3299, originalPrice: 4599, category: "Fashion", image: "https://images.unsplash.com/photo-1542272604-787c3835535d", rating: 4.5, inStock: true, quantity: 120 },
  { name: "Ray-Ban Aviator Classic", description: "Gold frame with green lenses.", price: 8590, originalPrice: 10590, category: "Fashion", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083", rating: 4.6, inStock: true, quantity: 45 },
  
  // FURNITURE
  { name: "Ergonomic Office Chair", description: "Adjustable lumbar support and headrest.", price: 8999, originalPrice: 14999, category: "Furniture", image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1", rating: 4.4, inStock: true, quantity: 30 },
  { name: "Modern 3-Seater Sofa", description: "Premium velvet fabric in navy blue.", price: 24999, originalPrice: 35000, category: "Furniture", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc", rating: 4.5, inStock: true, quantity: 15 },
  
  // GROCERY
  { name: "Organic Almonds 1kg", description: "Premium quality raw almonds.", price: 899, originalPrice: 1200, category: "Grocery", image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46", rating: 4.8, inStock: true, quantity: 200 },
  { name: "Pure Honey 500g", description: "Raw unfiltered wild forest honey.", price: 450, originalPrice: 600, category: "Grocery", image: "https://images.unsplash.com/photo-1587049352847-81a56d773c1c", rating: 4.6, inStock: true, quantity: 150 },

  // KITCHEN APPLIANCES
  { name: "Philips Air Fryer XL", description: "Fat removal technology, 4.1L capacity.", price: 7999, originalPrice: 11995, category: "Kitchen Appliances", image: "https://images.unsplash.com/photo-1626202476596-f9e42154c153", rating: 4.6, inStock: true, quantity: 40 },
  { name: "Nespresso Coffee Maker", description: "Compact espresso machine with pods.", price: 14500, originalPrice: 18000, category: "Kitchen Appliances", image: "https://images.unsplash.com/photo-1587734195503-904fca47e0e9", rating: 4.8, inStock: true, quantity: 25 },
  
  // HOME DECOR
  { name: "Bohemian Tapestry Wall Hanging", description: "Cotton macrame wall art.", price: 1299, originalPrice: 1999, category: "Home Decor", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f", rating: 4.3, inStock: true, quantity: 80 },
  { name: "Aromatherapy Essential Oil Diffuser", description: "Ultrasonic humidifier with LED lights.", price: 1899, originalPrice: 2499, category: "Home Decor", image: "https://images.unsplash.com/photo-1608516087560-61ba4f7cf445", rating: 4.5, inStock: true, quantity: 60 },

  // FITNESS
  { name: "Adjustable Dumbbell Set 20kg", description: "Space-saving home gym equipment.", price: 4999, originalPrice: 6999, category: "Fitness", image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2", rating: 4.6, inStock: true, quantity: 40 },
  { name: "Premium Yoga Mat", description: "Non-slip eco-friendly exercise mat.", price: 1499, originalPrice: 2499, category: "Fitness", image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f", rating: 4.7, inStock: true, quantity: 100 },

  // GAMING
  { name: "PlayStation 5 Console", description: "Next-gen gaming console.", price: 54990, originalPrice: 54990, category: "Gaming", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db", rating: 4.9, inStock: true, quantity: 20 },
  { name: "Razer DeathAdder V3 Pro", description: "Ultra-lightweight wireless gaming mouse.", price: 12999, originalPrice: 14999, category: "Gaming", image: "https://images.unsplash.com/photo-1527814050087-379381547969", rating: 4.7, inStock: true, quantity: 50 },

  // SPORTS
  { name: "Yonex Badminton Racket", description: "Carbon graphite lightweight frame.", price: 2499, originalPrice: 3500, category: "Sports", image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6", rating: 4.5, inStock: true, quantity: 70 },
  { name: "Spalding Basketball Size 7", description: "Official indoor/outdoor basketball.", price: 1899, originalPrice: 2200, category: "Sports", image: "https://images.unsplash.com/photo-1519861531473-9200262188bf", rating: 4.6, inStock: true, quantity: 60 },

  // BABY
  { name: "Pampers Premium Care Pants", description: "Ultra soft diapers for baby.", price: 1299, originalPrice: 1599, category: "Baby", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba", rating: 4.8, inStock: true, quantity: 150 },

  // TRAVEL
  { name: "American Tourister Trolley", description: "Hard-sided cabin luggage.", price: 3499, originalPrice: 7999, category: "Travel", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62", rating: 4.4, inStock: true, quantity: 80 },
  
  // STATIONERY
  { name: "Moleskine Classic Notebook", description: "Hard cover ruled pages.", price: 1699, originalPrice: 1999, category: "Stationery", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57", rating: 4.7, inStock: true, quantity: 120 },

  // BEAUTY
  { name: "MAC Ruby Woo Lipstick", description: "Classic retro matte red lipstick.", price: 1950, originalPrice: 1950, category: "Beauty", image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa", rating: 4.8, inStock: true, quantity: 90 },
  { name: "Estée Lauder Advanced Night Repair", description: "Anti-aging facial serum.", price: 8900, originalPrice: 9500, category: "Beauty", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be", rating: 4.6, inStock: true, quantity: 30 }
];

const seedProducts = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log("Database seeded successfully with new sample products");
  } catch (error) {
    console.error("Error seeding products:", error);
  }
};

if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/winkart')
    .then(async () => {
      await seedProducts();
      process.exit(0);
    })
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = seedProducts;
