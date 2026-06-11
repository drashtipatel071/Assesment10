// src/data/products.js

const products = [

  // ================= LAPTOP =================

  { id: 1, title: "MacBook M3", category: "Laptop", price: 2499, rating: 4.9, stock: "In Stock", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
  { id: 2, title: "ROG Strix", category: "Laptop", price: 2899, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6" },
  { id: 3, title: "XPS 15", category: "Laptop", price: 2199, rating: 4.7, stock: "Limited", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853" },
  { id: 4, title: "Legion 5", category: "Laptop", price: 1799, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed" },
  { id: 5, title: "Surface Laptop 6", category: "Laptop", price: 1899, rating: 4.6, stock: "In Stock", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3" },
  { id: 6, title: "Predator Helios", category: "Laptop", price: 1999, rating: 4.7, stock: "In Stock", image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302" },

  // ================= MOBILE =================

  { id: 7, title: "iPhone 15 Pro", category: "Mobile", price: 1499, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab" },
  { id: 8, title: "Galaxy S24", category: "Mobile", price: 1299, rating: 4.7, stock: "In Stock", image: "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00" },
  { id: 9, title: "Pixel 9", category: "Mobile", price: 1199, rating: 4.6, stock: "Limited", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97" },
  { id: 10, title: "OnePlus 12", category: "Mobile", price: 999, rating: 4.5, stock: "In Stock", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505" },
  { id: 11, title: "Xiaomi 14", category: "Mobile", price: 899, rating: 4.5, stock: "In Stock", image: "https://images.unsplash.com/photo-1555617778-02518510b9fa" },
  { id: 12, title: "Z Fold 5", category: "Mobile", price: 1799, rating: 4.6, stock: "In Stock", image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e" },

  // ================= HEADPHONE =================

  { id: 13, title: "Sony XM5", category: "Headphone", price: 499, rating: 4.9, stock: "In Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },
  { id: 14, title: "AirPods Max", category: "Headphone", price: 699, rating: 4.8, stock: "Limited", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b" },
  { id: 15, title: "JBL 760NC", category: "Headphone", price: 299, rating: 4.5, stock: "In Stock", image: "https://images.unsplash.com/photo-1484704849700-f032a568e944" },
  { id: 16, title: "Beats Studio", category: "Headphone", price: 549, rating: 4.7, stock: "Out of Stock", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b" },
  { id: 17, title: "HD 660S", category: "Headphone", price: 599, rating: 4.7, stock: "Limited", image: "https://images.unsplash.com/photo-1520170350707-b2da59970118" },
  { id: 18, title: "Sony CH720N", category: "Headphone", price: 199, rating: 4.4, stock: "In Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" },

  // ================= COMPUTER =================

  { id: 19, title: "RTX 4090 PC", category: "Computer", price: 4200, rating: 5.0, stock: "In Stock", image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7" },
  { id: 20, title: "iMac M3", category: "Computer", price: 2599, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf" },
  { id: 21, title: "RGB Gaming PC", category: "Computer", price: 3899, rating: 4.9, stock: "Limited", image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5" },
  { id: 22, title: "Mini PC", category: "Computer", price: 1199, rating: 4.4, stock: "In Stock", image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b" },
  { id: 23, title: "CyberPower PC", category: "Computer", price: 2999, rating: 4.7, stock: "In Stock", image: "https://images.unsplash.com/photo-1591488320449-011701bb6704" },
  { id: 24, title: "Gaming Setup", category: "Computer", price: 3299, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1593642634315-48f5414c3ad9" },

  // ================= WATCH =================

  { id: 25, title: "Apple Ultra", category: "Watch", price: 999, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },
  { id: 26, title: "Galaxy Watch 6", category: "Watch", price: 499, rating: 4.6, stock: "In Stock", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12" },
  { id: 27, title: "Rolex Sub", category: "Watch", price: 10999, rating: 5.0, stock: "Limited", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314" },
  { id: 28, title: "Fossil Gen 6", category: "Watch", price: 399, rating: 4.5, stock: "In Stock", image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9" },
  { id: 29, title: "Fenix 7", category: "Watch", price: 699, rating: 4.8, stock: "In Stock", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1" },
  { id: 30, title: "G-Shock", category: "Watch", price: 199, rating: 4.6, stock: "Limited", image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9" },

];

export default products;