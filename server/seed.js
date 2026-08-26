const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/warrantyvault';
    console.log(`Connecting to MongoDB at ${mongoUri}...`);
    await mongoose.connect(mongoUri);

    console.log('Clearing existing products...');
    await Product.deleteMany();

    const today = new Date();

    // Helper functions to generate realistic past/future dates for testing
    const createFutureDate = (daysInFuture) => {
      const targetDate = new Date();
      targetDate.setDate(today.getDate() + daysInFuture);
      return targetDate;
    };

    const createPastDate = (daysInPast) => {
      const targetDate = new Date();
      targetDate.setDate(today.getDate() - daysInPast);
      return targetDate;
    };

    const sampleProducts = [
      {
        productName: 'Logitech G102 LightSync Mouse',
        brand: 'Logitech',
        category: 'Electronics / Peripherals',
        purchaseDate: createPastDate(180),
        warrantyExpiry: createFutureDate(185), // Active warranty (~6 months remaining)
        serialNumber: 'SN-LOG-99210-G102',
        store: 'Amazon India',
        notes: '2-year limited hardware warranty. Keep the original retail box.'
      },
      {
        productName: 'Samsung Galaxy M17 5G',
        brand: 'Samsung',
        category: 'Smartphones',
        purchaseDate: createPastDate(350),
        warrantyExpiry: createFutureDate(15), // Expiring soon (15 days remaining)
        serialNumber: 'SM-M176B-883921',
        store: 'Samsung Official Store',
        notes: '1-year standard warranty + battery coverage included.'
      },
      {
        productName: 'Sony WH-CH520 Wireless Headphones',
        brand: 'Sony',
        category: 'Audio',
        purchaseDate: createPastDate(390),
        warrantyExpiry: createPastDate(25), // Expired 25 days ago
        serialNumber: 'SONY-CH520-41093',
        store: 'Croma Electronics',
        notes: 'Includes USB-C charging cable and 1-year manufacturer warranty.'
      },
      {
        productName: 'Redmi Note Series 13 Pro',
        brand: 'Xiaomi',
        category: 'Smartphones',
        purchaseDate: createPastDate(60),
        warrantyExpiry: createFutureDate(305), // Active warranty (~10 months remaining)
        serialNumber: 'REDMI-13PRO-67120',
        store: 'Flipkart',
        notes: 'Purchased during Diwali sale. Invoice downloaded to cloud storage.'
      },
      {
        productName: 'HP Pavilion 15 Gaming Laptop',
        brand: 'HP',
        category: 'Computers & Laptops',
        purchaseDate: createPastDate(355),
        warrantyExpiry: createFutureDate(10), // Expiring soon (10 days remaining)
        serialNumber: 'HP-PAV15-CND98231',
        store: 'HP World Official Store',
        notes: 'Extended accidental damage protection expires together with base warranty.'
      },
      {
        productName: 'Boat Rockerz 450 Bluetooth Headset',
        brand: 'boAt',
        category: 'Audio',
        purchaseDate: createPastDate(450),
        warrantyExpiry: createPastDate(85), // Expired 85 days ago
        serialNumber: 'BOAT-RK450-10294',
        store: 'Amazon India',
        notes: '1-year warranty already elapsed.'
      }
    ];

    await Product.insertMany(sampleProducts);
    console.log(`Successfully added ${sampleProducts.length} sample products to MongoDB.`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding sample data:', error.message);
    process.exit(1);
  }
};

seedData();
