import Order from "../models/order.model.js";
import OrderItem from "../models/orderItem.model.js";
import User from "../models/user.model.js";

class GroupController {
  // Q11: Calculate total revenue from all orders.
  async getTotalRevenue(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: null,
            totalRevenue: { $sum: "$totalAmount" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "11. Calculate total revenue from all orders.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q12: Count total number of orders per user.
  async getOrderCountPerUser(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: "$userId",
            orderCount: { $sum: 1 },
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
            userName: "$user.name",
            userEmail: "$user.email",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "12. Count total number of orders per user.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q13: Find average order value per user.
  async getAverageOrderValuePerUser(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: "$userId",
            averageOrderValue: { $avg: "$totalAmount" },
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
            averageOrderValue: 1,
            userName: "$user.name",
            userEmail: "$user.email",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "13. Find average order value per user.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q14: Get maximum order amount.
  async getMaxOrderAmount(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: null,
            maxOrderAmount: { $max: "$totalAmount" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "14. Get maximum order amount.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q15: Group orders by status and count them.
  async getOrderCountByStatus(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "15. Group orders by status and count them.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q16: Calculate monthly revenue.
  async getMonthlyRevenue(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: {
              year: { $year: "$createdAt" },
              month: { $month: "$createdAt" },
            },
            revenue: { $sum: "$totalAmount" },
            orderCount: { $sum: 1 },
          },
        },
        {
          $sort: { "_id.year": 1, "_id.month": 1 },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "16. Calculate monthly revenue.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q17: Find top 5 users based on total spending.
  async getTopUsersBySpending(req, res) {
    try {
      const data = await Order.aggregate([
        {
          $group: {
            _id: "$userId",
            totalSpent: { $sum: "$totalAmount" },
          },
        },
        {
          $sort: { totalSpent: -1 },
        },
        {
          $limit: 5,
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
            totalSpent: 1,
            userName: "$user.name",
            userEmail: "$user.email",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "17. Find top 5 users based on total spending.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q18: Count products sold per category.
  async getProductsSoldPerCategory(req, res) {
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
          $group: {
            _id: "$product.category",
            totalQuantitySold: { $sum: "$quantity" },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "18. Count products sold per category.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q19: Find duplicate users based on email.
  async getDuplicateUsersByEmail(req, res) {
    try {
      const data = await User.aggregate([
        {
          $group: {
            _id: "$email",
            count: { $sum: 1 },
            users: { $push: { name: "$name", id: "$_id", city: "$city" } },
          },
        },
        {
          $match: {
            count: { $gt: 1 },
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "19. Find duplicate users based on email.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }

  // Q20: Get total quantity sold per product.
  async getQuantitySoldPerProduct(req, res) {
    try {
      const data = await OrderItem.aggregate([
        {
          $group: {
            _id: "$productId",
            totalQuantitySold: { $sum: "$quantity" },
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
          $project: {
            _id: 1,
            totalQuantitySold: 1,
            productName: "$product.name",
            productCategory: "$product.category",
          },
        },
      ]);
      return res.status(200).json({
        status: true,
        question: "20. Get total quantity sold per product.",
        total: data.length,
        data,
      });
    } catch (error) {
      return res.status(500).json({ status: false, message: error.message });
    }
  }
}

export default new GroupController();
