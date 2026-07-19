import { PrismaClient, Role, OrderStatus, DeliveryStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.$executeRawUnsafe(`TRUNCATE TABLE "User", "Restaurant", "Menu", "MenuItem", "Order", "OrderItem", "Driver", "Delivery", "Review", "Promotion", "Session" CASCADE;`);

  // Hash password
  const passwordHash = await bcrypt.hash('BiteFlowPassword2026!', 10);

  // 1. Create Users
  const admin = await prisma.user.create({
    data: {
      email: 'admin@biteflow.com',
      name: 'Super Admin',
      passwordHash,
      role: Role.ADMIN,
    },
  });

  const owner = await prisma.user.create({
    data: {
      email: 'owner@biteflow.com',
      name: 'Mario Rossi',
      passwordHash,
      role: Role.RESTAURANT_OWNER,
    },
  });

  const driverUser = await prisma.user.create({
    data: {
      email: 'driver@biteflow.com',
      name: 'John Speedy',
      passwordHash,
      role: Role.DRIVER,
    },
  });

  const customer = await prisma.user.create({
    data: {
      email: 'customer@biteflow.com',
      name: 'Alice Cooper',
      passwordHash,
      role: Role.CUSTOMER,
    },
  });

  // 2. Create Driver Profile
  const driver = await prisma.driver.create({
    data: {
      userId: driverUser.id,
      vehicleInfo: 'Yamaha Scooter 125cc - Red',
      isAvailable: true,
    },
  });

  // 3. Create Restaurants
  const restaurant1 = await prisma.restaurant.create({
    data: {
      name: "Mario's Pizzeria & Grill",
      description: 'Authentic stone baked pizzas, homemade pastas, and fire-grilled meats.',
      cuisine: 'Italian',
      address: '456 Via Roma, Foodtown',
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80',
      ownerId: owner.id,
    },
  });

  const restaurant2 = await prisma.restaurant.create({
    data: {
      name: "Tokyo Sushi Club",
      description: 'Fresh sushi, sashimi platters, and hot premium ramen.',
      cuisine: 'Japanese',
      address: '789 Blossom Avenue, Foodtown',
      imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=500&q=80',
      ownerId: owner.id,
    },
  });

  // 4. Create Menus and MenuItems
  const menuPizza = await prisma.menu.create({
    data: {
      name: 'Signature Pizzas',
      restaurantId: restaurant1.id,
    },
  });

  const item1 = await prisma.menuItem.create({
    data: {
      name: 'Pizza Margherita',
      description: 'San Marzano tomatoes, fresh buffalo mozzarella, fresh basil, extra virgin olive oil.',
      price: 12.99,
      imageUrl: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=500&q=80',
      menuId: menuPizza.id,
    },
  });

  const item2 = await prisma.menuItem.create({
    data: {
      name: 'Diavola Pizza',
      description: 'Tomato sauce, mozzarella, spicy salami, chili flakes, and hot honey drizzle.',
      price: 14.99,
      imageUrl: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=500&q=80',
      menuId: menuPizza.id,
    },
  });

  const menuSushi = await prisma.menu.create({
    data: {
      name: 'Sushi Platters',
      restaurantId: restaurant2.id,
    },
  });

  const item3 = await prisma.menuItem.create({
    data: {
      name: 'Premium Salmon Roll',
      description: '8 pieces of salmon, avocado, cream cheese, topped with fresh seared salmon.',
      price: 16.50,
      imageUrl: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=500&q=80',
      menuId: menuSushi.id,
    },
  });

  // 5. Create Promotions
  await prisma.promotion.create({
    data: {
      code: 'PIZZA2026',
      discountPct: 15.0,
      validFrom: new Date('2026-01-01'),
      validTo: new Date('2026-12-31'),
      restaurantId: restaurant1.id,
    },
  });

  // 6. Create active and completed orders
  const activeOrder = await prisma.order.create({
    data: {
      customerId: customer.id,
      restaurantId: restaurant1.id,
      totalAmount: 27.98,
      address: '123 Cherry Lane, Foodtown',
      notes: 'Please leave at door and ring bell.',
      status: OrderStatus.PREPARING,
      items: {
        create: [
          { menuItemId: item1.id, quantity: 1, price: 12.99 },
          { menuItemId: item2.id, quantity: 1, price: 14.99 },
        ]
      }
    },
  });

  const pastOrder = await prisma.order.create({
    data: {
      customerId: customer.id,
      restaurantId: restaurant1.id,
      totalAmount: 12.99,
      address: '123 Cherry Lane, Foodtown',
      notes: 'None',
      status: OrderStatus.DELIVERED,
      items: {
        create: [
          { menuItemId: item1.id, quantity: 1, price: 12.99 }
        ]
      }
    },
  });

  // 7. Create Past Delivery
  await prisma.delivery.create({
    data: {
      orderId: pastOrder.id,
      driverId: driver.id,
      status: DeliveryStatus.COMPLETED,
      assignedAt: new Date(Date.now() - 3600000),
      pickedUpAt: new Date(Date.now() - 2400000),
      deliveredAt: new Date(Date.now() - 600000),
    }
  });

  // 8. Create a Review
  await prisma.review.create({
    data: {
      rating: 5,
      comment: 'Absolutely amazing pizza! It was still piping hot when it arrived.',
      userId: customer.id,
      restaurantId: restaurant1.id,
      orderId: pastOrder.id,
    }
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
