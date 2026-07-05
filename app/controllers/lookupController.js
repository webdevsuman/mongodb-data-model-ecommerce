import User from "../models/user.model.js";
import Order from "../models/order.model.js";

class LookupController {
  // Q1: Fetch all users with their orders.
  async getUsersWithOrders(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "orders",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "1. Fetch all users with their orders.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q2: Get all orders with user details (name, email).
  async getOrdersWithUserDetails(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "user",
          },
        },
        {
          $unwind: "$user",
        },
        {
          $project: {
            _id: 1,
            totalAmount: 1,
            status: 1,
            createdAt: 1,
            "user.name": 1,
            "user.email": 1,
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "2. Get all orders with user details (name, email).",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q3: Find users who have placed at least one order.
  async getUsersWithAtLeastOneOrder(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "orders",
          },
        },
        {
          $match: {
            "orders.0": { $exists: true },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "3. Find users who have placed at least one order.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q4: Find users who have never placed any order.
  async getUsersWithNoOrders(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "orders",
          },
        },
        {
          $match: {
            "orders.0": { $exists: false },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "4. Find users who have never placed any order.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q5: Fetch orders along with their order items.
  async getOrdersWithItems(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $lookup: {
            from: "orderitems",
            localField: "_id",
            foreignField: "orderId",
            as: "orderItems",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "5. Fetch orders along with their order items.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q6: Get order details with product information.
  async getOrdersWithProducts(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $lookup: {
            from: "orderitems",
            localField: "_id",
            foreignField: "orderId",
            as: "items",
          },
        },
        {
          $unwind: { path: "$items", preserveNullAndEmptyArrays: true },
        },
        {
          $lookup: {
            from: "products",
            localField: "items.productId",
            foreignField: "_id",
            as: "items.product",
          },
        },
        {
          $unwind: { path: "$items.product", preserveNullAndEmptyArrays: true },
        },
        {
          $group: {
            _id: "$_id",
            userId: { $first: "$userId" },
            totalAmount: { $first: "$totalAmount" },
            status: { $first: "$status" },
            createdAt: { $first: "$createdAt" },
            items: { $push: "$items" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "6. Get order details with product information.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q7: Fetch full order summary: user info, products, total amount.
  async getOrderSummary(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "userId",
            foreignField: "_id",
            as: "user",
          },
        },
        { $unwind: "$user" },
        {
          $lookup: {
            from: "orderitems",
            localField: "_id",
            foreignField: "orderId",
            as: "items",
          },
        },
        { $unwind: { path: "$items", preserveNullAndEmptyArrays: true } },
        {
          $lookup: {
            from: "products",
            localField: "items.productId",
            foreignField: "_id",
            as: "items.product",
          },
        },
        { $unwind: { path: "$items.product", preserveNullAndEmptyArrays: true } },
        {
          $group: {
            _id: "$_id",
            totalAmount: { $first: "$totalAmount" },
            status: { $first: "$status" },
            createdAt: { $first: "$createdAt" },
            user: { $first: "$user" },
            products: {
              $push: {
                name: "$items.product.name",
                category: "$items.product.category",
                quantity: "$items.quantity",
                price: "$items.price",
              },
            },
          },
        },
        {
          $project: {
            _id: 1,
            totalAmount: 1,
            status: 1,
            createdAt: 1,
            "user.name": 1,
            "user.email": 1,
            products: 1,
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "7. Fetch full order summary: user info, products, total amount.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q8: Join orders with payments and show payment status.
  async getOrdersWithPayments(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $lookup: {
            from: "payments",
            localField: "_id",
            foreignField: "orderId",
            as: "payment",
          },
        },
        {
          $unwind: { path: "$payment", preserveNullAndEmptyArrays: true },
        },
        {
          $project: {
            _id: 1,
            userId: 1,
            totalAmount: 1,
            status: 1,
            paymentStatus: { $ifNull: ["$payment.status", "unpaid"] },
            paymentMethod: { $ifNull: ["$payment.paymentMethod", "N/A"] },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "8. Join orders with payments and show payment status.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q9: Find orders where payment is not completed.
  async getUnpaidOrders(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $lookup: {
            from: "payments",
            localField: "_id",
            foreignField: "orderId",
            as: "payment",
          },
        },
        {
          $unwind: { path: "$payment", preserveNullAndEmptyArrays: true },
        },
        {
          $match: {
            $or: [
              { "payment.status": { $ne: "paid" } },
              { payment: { $exists: false } },
            ],
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "9. Find orders where payment is not completed.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q10: Fetch users with their latest order only.
  async getUsersWithLatestOrder(req, res) {
    try {
      const data = await User.aggregate([
        {
          $lookup: {
            from: "orders",
            let: { userId: "$_id" },
            pipeline: [
              { $match: { $expr: { $eq: ["$userId", "$$userId"] } } },
              { $sort: { createdAt: -1 } },
              { $limit: 1 },
            ],
            as: "latestOrder",
          },
        },
        {
          $unwind: { path: "$latestOrder", preserveNullAndEmptyArrays: true },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "10. Fetch users with their latest order only.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }
}

export default new LookupController();
