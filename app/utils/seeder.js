import mongoose from "mongoose";
import User from "../models/user.model.js";
import Product from "../models/product.model.js";
import Order from "../models/order.model.js";
import OrderItem from "../models/orderItem.model.js";
import Payment from "../models/payment.model.js";

const seedDatabase = async () => {
  try {
    // 1. Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
    await OrderItem.deleteMany({});
    await Payment.deleteMany({});
    console.log("Cleared existing collections.");

    // 2. Insert Users
    const usersData = [
      { name: "Raju", email: "raju@test.com", city: "Kolkata", createdAt: new Date() },
      { name: "Shyam", email: "shyam@test.com", city: "Mumbai", createdAt: new Date() },
      { name: "Baburao", email: "baburao@test.com", city: "Pune", createdAt: new Date() },
      { name: "Anuradha", email: "anuradha@test.com", city: "Mumbai", createdAt: new Date() },
      // Duplicate user for Q19
      { name: "Raju Duplicate", email: "raju@test.com", city: "Delhi", createdAt: new Date() },
      // Silent user for Q4
      { name: "Silent User", email: "silent@test.com", city: "Delhi", createdAt: new Date() },
    ];
    const users = await User.insertMany(usersData);
    console.log(`Seeded ${users.length} users.`);

    const userRaju = users[0]._id;
    const userShyam = users[1]._id;
    const userBaburao = users[2]._id;
    const userAnuradha = users[3]._id;

    // 3. Insert Products
    const productsData = [
      { name: "iPhone 14", category: "Electronics", price: 80000, stock: 50 },
      { name: "MacBook Pro", category: "Electronics", price: 150000, stock: 20 },
      { name: "Coffee Mug", category: "Accessories", price: 500, stock: 100 },
      { name: "T-Shirt", category: "Clothing", price: 1200, stock: 200 },
      { name: "Running Shoes", category: "Clothing", price: 4500, stock: 75 },
      // Unordered product for Q29
      { name: "Unordered Item", category: "Accessories", price: 999, stock: 10 },
    ];
    const products = await Product.insertMany(productsData);
    console.log(`Seeded ${products.length} products.`);

    const prodIPhone = products[0]._id;
    const prodMacBook = products[1]._id;
    const prodMug = products[2]._id;
    const prodTShirt = products[3]._id;
    const prodShoes = products[4]._id;

    // 4. Insert Orders, OrderItems, Payments
    // Setup Order 1: Raju bought 1 iPhone 14
    const order1 = await Order.create({
      userId: userRaju,
      totalAmount: 80000,
      status: "completed",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order1._id,
      productId: prodIPhone,
      quantity: 1,
      price: 80000,
    });
    await Payment.create({
      orderId: order1._id,
      paymentMethod: "UPI",
      amount: 80000,
      status: "paid",
      paidAt: new Date(),
    });

    // Setup Order 2: Raju bought 2 Coffee Mugs
    const order2 = await Order.create({
      userId: userRaju,
      totalAmount: 1000,
      status: "completed",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order2._id,
      productId: prodMug,
      quantity: 2,
      price: 500,
    });
    await Payment.create({
      orderId: order2._id,
      paymentMethod: "UPI",
      amount: 1000,
      status: "paid",
      paidAt: new Date(),
    });

    // Setup Order 3: Raju bought 1 Running Shoes
    const order3 = await Order.create({
      userId: userRaju,
      totalAmount: 4500,
      status: "completed",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order3._id,
      productId: prodShoes,
      quantity: 1,
      price: 4500,
    });
    await Payment.create({
      orderId: order3._id,
      paymentMethod: "UPI",
      amount: 4500,
      status: "paid",
      paidAt: new Date(),
    });

    // Setup Order 4: Raju bought 1 T-Shirt (Pending Order / Pending Payment)
    const order4 = await Order.create({
      userId: userRaju,
      totalAmount: 1200,
      status: "pending",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order4._id,
      productId: prodTShirt,
      quantity: 1,
      price: 1200,
    });
    await Payment.create({
      orderId: order4._id,
      paymentMethod: "UPI",
      amount: 1200,
      status: "pending",
    });

    // Setup Order 5: Shyam bought 1 MacBook Pro
    const order5 = await Order.create({
      userId: userShyam,
      totalAmount: 150000,
      status: "completed",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order5._id,
      productId: prodMacBook,
      quantity: 1,
      price: 150000,
    });
    await Payment.create({
      orderId: order5._id,
      paymentMethod: "Card",
      amount: 150000,
      status: "paid",
      paidAt: new Date(),
    });

    // Setup Order 6: Baburao bought 2 T-Shirts
    const order6 = await Order.create({
      userId: userBaburao,
      totalAmount: 2400,
      status: "completed",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order6._id,
      productId: prodTShirt,
      quantity: 2,
      price: 1200,
    });
    await Payment.create({
      orderId: order6._id,
      paymentMethod: "Cash",
      amount: 2400,
      status: "paid",
      paidAt: new Date(),
    });

    // Setup Order 7: Anuradha bought 1 iPhone 14 (Pending/Failed Payment)
    const order7 = await Order.create({
      userId: userAnuradha,
      totalAmount: 80000,
      status: "pending",
      createdAt: new Date(),
    });
    await OrderItem.create({
      orderId: order7._id,
      productId: prodIPhone,
      quantity: 1,
      price: 80000,
    });
    await Payment.create({
      orderId: order7._id,
      paymentMethod: "Card",
      amount: 80000,
      status: "failed",
    });

    console.log("Seeded all orders, items, and payments successfully.");
    return { success: true, message: "Database seeded successfully!" };
  } catch (error) {
    console.error("Error seeding database:", error);
    throw error;
  }
};

export default seedDatabase;
