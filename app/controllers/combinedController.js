import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import OrderItem from "../models/orderItem.model.js";
import Product from "../models/product.model.js";

class CombinedController {
  // Q21: Join users and orders → calculate total spending per user.
  async getTotalSpendingPerUser(req, res) {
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
          $project: {
            _id: 1,
            name: 1,
            email: 1,
            totalSpent: { $sum: "$orders.totalAmount" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "21. Join users and orders -> calculate total spending per user.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q22: Find users who spent more than ₹50,000.
  async getHighSpenders(req, res) {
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
          $project: {
            _id: 1,
            name: 1,
            email: 1,
            totalSpent: { $sum: "$orders.totalAmount" },
          },
        },
        {
          $match: {
            totalSpent: { $gt: 50000 },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "22. Find users who spent more than ₹50,000.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q23: Get top-selling products.
  async getTopSellingProducts(req, res) {
    try {
      const data = await OrderItem.aggregate([
        {
          $group: {
            _id: "$productId",
            totalQty: { $sum: "$quantity" },
          },
        },
        {
          $lookup: {
            from: "products",
            localField: "_id",
            foreignField: "_id",
            as: "product",
          },
        },
        { $unwind: "$product" },
        {
          $sort: { totalQty: -1 },
        },
        {
          $project: {
            _id: 1,
            totalQty: 1,
            name: "$product.name",
            category: "$product.category",
            price: "$product.price",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "23. Get top-selling products.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q24: Find average order value per category.
  async getAverageOrderValuePerCategory(req, res) {
    try {
      const data = await OrderItem.aggregate([
        {
          $lookup: {
            from: "products",
            localField: "productId",
            foreignField: "_id",
            as: "product",
          },
        },
        { $unwind: "$product" },
        {
          $project: {
            category: "$product.category",
            itemTotal: { $multiply: ["$quantity", "$price"] },
          },
        },
        {
          $group: {
            _id: "$category",
            averageItemValue: { $avg: "$itemTotal" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "24. Find average order value per category.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q25: Get total revenue per user with user details.
  async getTotalRevenuePerUser(req, res) {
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
          $project: {
            _id: 1,
            name: 1,
            email: 1,
            city: 1,
            totalRevenue: { $sum: "$orders.totalAmount" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "25. Get total revenue per user with user details.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q26: Find users who placed more than 3 orders.
  async getUsersWithMoreThanThreeOrders(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: "$userId",
            orderCount: { $sum: 1 },
          },
        },
        {
          $match: {
            orderCount: { $gt: 3 },
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "_id",
            foreignField: "_id",
            as: "user",
          },
        },
        { $unwind: "$user" },
        {
          $project: {
            _id: 1,
            orderCount: 1,
            name: "$user.name",
            email: "$user.email",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "26. Find users who placed more than 3 orders.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q27: Get daily revenue report.
  async getDailyRevenueReport(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            revenue: { $sum: "$totalAmount" },
            orderCount: { $sum: 1 },
          },
        },
        {
          $sort: { _id: 1 },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "27. Get daily revenue report.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q28: Join orders + payments → calculate total paid amount.
  async getTotalPaidAmount(req, res) {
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
        { $unwind: "$payment" },
        {
          $match: {
            "payment.status": "paid",
          },
        },
        {
          $group: {
            _id: null,
            totalPaidAmount: { $sum: "$payment.amount" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "28. Join orders + payments -> calculate total paid amount.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q29: Find products that were never ordered.
  async getUnorderedProducts(req, res) {
    try {
      const data = await Product.aggregate([
        {
          $lookup: {
            from: "orderitems",
            localField: "_id",
            foreignField: "productId",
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
        question: "29. Find products that were never ordered.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q30: Build a dashboard using $facet.
  async getDashboard(req, res) {
    try {
      const data = await User.aggregate([
        {
          $facet: {
            totalUsers: [
              { $count: "count" },
            ],
            ordersData: [
              {
                $lookup: {
                  from: "orders",
                  pipeline: [
                    {
                      $group: {
                        _id: null,
                        totalOrders: { $sum: 1 },
                        totalRevenue: { $sum: "$totalAmount" },
                      },
                    },
                  ],
                  as: "allOrders",
                },
              },
              { $unwind: "$allOrders" },
              {
                $project: {
                  totalOrders: "$allOrders.totalOrders",
                  totalRevenue: "$allOrders.totalRevenue",
                },
              },
              { $limit: 1 },
            ],
            topUser: [
              {
                $lookup: {
                  from: "orders",
                  localField: "_id",
                  foreignField: "userId",
                  as: "userOrders",
                },
              },
              {
                $project: {
                  name: 1,
                  email: 1,
                  totalSpent: { $sum: "$userOrders.totalAmount" },
                },
              },
              { $sort: { totalSpent: -1 } },
              { $limit: 1 },
            ],
          },
        },
        {
          $project: {
            totalUsers: { $ifNull: [{ $arrayElemAt: ["$totalUsers.count", 0] }, 0] },
            totalOrders: { $ifNull: [{ $arrayElemAt: ["$ordersData.totalOrders", 0] }, 0] },
            totalRevenue: { $ifNull: [{ $arrayElemAt: ["$ordersData.totalRevenue", 0] }, 0] },
            topUser: { $arrayElemAt: ["$topUser", 0] },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "30. Build a dashboard using $facet: total users, total orders, total revenue, top user.",
        total: data.length,
        data: data[0] || {},
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }
}

export default new CombinedController();
