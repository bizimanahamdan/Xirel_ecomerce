import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL not set');
  process.exit(1);
}

async function seed() {
  const connection = await mysql.createConnection(DATABASE_URL);

  try {
    console.log('Seeding database...');

    // Create categories
    await connection.execute(
      'INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
      ['Electronics', 'electronics', 'Premium electronic devices and gadgets']
    );

    await connection.execute(
      'INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)',
      ['Outfits', 'outfits', 'Stylish clothing and fashion items']
    );

    console.log('✓ Categories created');

    // Create products - Electronics
    const electronicsProducts = [
      {
        name: 'Premium Wireless Headphones',
        description: 'High-quality noise-cancelling wireless headphones with 30-hour battery life',
        price: '199.99',
        categoryId: 1,
        stock: 50,
        sku: 'ELEC-001',
      },
      {
        name: 'Smart Watch Pro',
        description: 'Advanced fitness tracking smartwatch with heart rate monitor and GPS',
        price: '299.99',
        categoryId: 1,
        stock: 35,
        sku: 'ELEC-002',
      },
      {
        name: 'Portable Phone Charger',
        description: '20000mAh portable power bank with fast charging support',
        price: '49.99',
        categoryId: 1,
        stock: 100,
        sku: 'ELEC-003',
      },
      {
        name: '4K Webcam',
        description: 'Professional 4K webcam with auto-focus and built-in microphone',
        price: '129.99',
        categoryId: 1,
        stock: 25,
        sku: 'ELEC-004',
      },
      {
        name: 'Wireless Charging Pad',
        description: 'Fast wireless charging pad compatible with all Qi-enabled devices',
        price: '39.99',
        categoryId: 1,
        stock: 60,
        sku: 'ELEC-005',
      },
    ];

    for (const product of electronicsProducts) {
      await connection.execute(
        'INSERT INTO products (name, description, price, categoryId, stock, sku, isActive) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [product.name, product.description, product.price, product.categoryId, product.stock, product.sku, true]
      );
    }

    console.log('✓ Electronics products created');

    // Create products - Outfits
    const outfitsProducts = [
      {
        name: 'Premium Cotton T-Shirt',
        description: 'Comfortable 100% organic cotton t-shirt in various colors',
        price: '34.99',
        categoryId: 2,
        stock: 80,
        sku: 'OUTF-001',
      },
      {
        name: 'Classic Denim Jeans',
        description: 'Timeless denim jeans with perfect fit and durability',
        price: '79.99',
        categoryId: 2,
        stock: 45,
        sku: 'OUTF-002',
      },
      {
        name: 'Elegant Blazer',
        description: 'Professional blazer perfect for business and casual wear',
        price: '149.99',
        categoryId: 2,
        stock: 30,
        sku: 'OUTF-003',
      },
      {
        name: 'Comfortable Sneakers',
        description: 'Stylish and comfortable sneakers for everyday wear',
        price: '89.99',
        categoryId: 2,
        stock: 55,
        sku: 'OUTF-004',
      },
      {
        name: 'Summer Dress',
        description: 'Light and breathable summer dress perfect for warm weather',
        price: '59.99',
        categoryId: 2,
        stock: 40,
        sku: 'OUTF-005',
      },
    ];

    for (const product of outfitsProducts) {
      await connection.execute(
        'INSERT INTO products (name, description, price, categoryId, stock, sku, isActive) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [product.name, product.description, product.price, product.categoryId, product.stock, product.sku, true]
      );
    }

    console.log('✓ Outfits products created');

    // Create payment settings
    await connection.execute(
      'INSERT INTO paymentSettings (stripeEnabled, paypalEnabled) VALUES (?, ?)',
      [false, false]
    );

    console.log('✓ Payment settings initialized');

    console.log('\n✅ Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await connection.end();
  }
}

seed();
