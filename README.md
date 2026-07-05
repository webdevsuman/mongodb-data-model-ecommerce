# MongoDB E-commerce Data Model & Aggregation APIs

This backend application implements a MongoDB E-commerce Data Model and exposes modular Express APIs to execute 30 scenario-based aggregation pipelines using `$lookup` and `$group`.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Verify your connection parameters in the `.env` file:
```env
PORT=5000
MONGO_URL=mongodb://127.0.0.1:27017/ecommerce-aggregation
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Seed Mock Data
To test the queries, seed the database with mock records (Users, Products, Orders, Items, Payments) by executing:
* **Endpoint**: `GET /api/seed` or `POST /api/seed`
* **Command**:
```bash
curl http://localhost:5000/api/seed
```

---

## 🔥 Aggregation Queries & Endpoints Reference

### Section 1: $lookup (Joins)

#### 1. Fetch all users with their orders.
* **Endpoint**: `GET /api/queries/lookup/q1`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  }
])
```

#### 2. Get all orders with user details (name, email).
* **Endpoint**: `GET /api/queries/lookup/q2`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 1,
      totalAmount: 1,
      status: 1,
      createdAt: 1,
      "user.name": 1,
      "user.email": 1
    }
  }
])
```

#### 3. Find users who have placed at least one order.
* **Endpoint**: `GET /api/queries/lookup/q3`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  },
  {
    $match: {
      "orders.0": { $exists: true }
    }
  }
])
```

#### 4. Find users who have never placed any order.
* **Endpoint**: `GET /api/queries/lookup/q4`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  },
  {
    $match: {
      "orders.0": { $exists: false }
    }
  }
])
```

#### 5. Fetch orders along with their order items.
* **Endpoint**: `GET /api/queries/lookup/q5`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "orderitems",
      localField: "_id",
      foreignField: "orderId",
      as: "orderItems"
    }
  }
])
```

#### 6. Get order details with product information.
* **Endpoint**: `GET /api/queries/lookup/q6`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "orderitems",
      localField: "_id",
      foreignField: "orderId",
      as: "items"
    }
  },
  { $unwind: { path: "$items", preserveNullAndEmptyArrays: true } },
  {
    $lookup: {
      from: "products",
      localField: "items.productId",
      foreignField: "_id",
      as: "items.product"
    }
  },
  { $unwind: { path: "$items.product", preserveNullAndEmptyArrays: true } },
  {
    $group: {
      _id: "$_id",
      userId: { $first: "$userId" },
      totalAmount: { $first: "$totalAmount" },
      status: { $first: "$status" },
      createdAt: { $first: "$createdAt" },
      items: { $push: "$items" }
    }
  }
])
```

#### 7. Fetch full order summary: user info, products, total amount.
* **Endpoint**: `GET /api/queries/lookup/q7`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "userId",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $lookup: {
      from: "orderitems",
      localField: "_id",
      foreignField: "orderId",
      as: "items"
    }
  },
  { $unwind: { path: "$items", preserveNullAndEmptyArrays: true } },
  {
    $lookup: {
      from: "products",
      localField: "items.productId",
      foreignField: "_id",
      as: "items.product"
    }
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
          price: "$items.price"
        }
      }
    }
  },
  {
    $project: {
      _id: 1,
      totalAmount: 1,
      status: 1,
      createdAt: 1,
      "user.name": 1,
      "user.email": 1,
      products: 1
    }
  }
])
```

#### 8. Join orders with payments and show payment status.
* **Endpoint**: `GET /api/queries/lookup/q8`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "payments",
      localField: "_id",
      foreignField: "orderId",
      as: "payment"
    }
  },
  { $unwind: { path: "$payment", preserveNullAndEmptyArrays: true } },
  {
    $project: {
      _id: 1,
      userId: 1,
      totalAmount: 1,
      status: 1,
      paymentStatus: { $ifNull: ["$payment.status", "unpaid"] },
      paymentMethod: { $ifNull: ["$payment.paymentMethod", "N/A"] }
    }
  }
])
```

#### 9. Find orders where payment is not completed.
* **Endpoint**: `GET /api/queries/lookup/q9`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "payments",
      localField: "_id",
      foreignField: "orderId",
      as: "payment"
    }
  },
  { $unwind: { path: "$payment", preserveNullAndEmptyArrays: true } },
  {
    $match: {
      $or: [
        { "payment.status": { $ne: "paid" } },
        { payment: { $exists: false } }
      ]
    }
  }
])
```

#### 10. Fetch users with their latest order only.
* **Endpoint**: `GET /api/queries/lookup/q10`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      let: { userId: "$_id" },
      pipeline: [
        { $match: { $expr: { $eq: ["$userId", "$$userId"] } } },
        { $sort: { createdAt: -1 } },
        { $limit: 1 }
      ],
      as: "latestOrder"
    }
  },
  { $unwind: { path: "$latestOrder", preserveNullAndEmptyArrays: true } }
])
```

---

### Section 2: $group (Aggregation)

#### 11. Calculate total revenue from all orders.
* **Endpoint**: `GET /api/queries/group/q11`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: null,
      totalRevenue: { $sum: "$totalAmount" }
    }
  }
])
```

#### 12. Count total number of orders per user.
* **Endpoint**: `GET /api/queries/group/q12`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      orderCount: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 1,
      orderCount: 1,
      userName: "$user.name",
      userEmail: "$user.email"
    }
  }
])
```

#### 13. Find average order value per user.
* **Endpoint**: `GET /api/queries/group/q13`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      averageOrderValue: { $avg: "$totalAmount" }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 1,
      averageOrderValue: 1,
      userName: "$user.name",
      userEmail: "$user.email"
    }
  }
])
```

#### 14. Get maximum order amount.
* **Endpoint**: `GET /api/queries/group/q14`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: null,
      maxOrderAmount: { $max: "$totalAmount" }
    }
  }
])
```

#### 15. Group orders by status and count them.
* **Endpoint**: `GET /api/queries/group/q15`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$status",
      count: { $sum: 1 }
    }
  }
])
```

#### 16. Calculate monthly revenue.
* **Endpoint**: `GET /api/queries/group/q16`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: {
        year: { $year: "$createdAt" },
        month: { $month: "$createdAt" }
      },
      revenue: { $sum: "$totalAmount" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { "_id.year": 1, "_id.month": 1 } }
])
```

#### 17. Find top 5 users based on total spending.
* **Endpoint**: `GET /api/queries/group/q17`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      totalSpent: { $sum: "$totalAmount" }
    }
  },
  { $sort: { totalSpent: -1 } },
  { $limit: 5 },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 1,
      totalSpent: 1,
      userName: "$user.name",
      userEmail: "$user.email"
    }
  }
])
```

#### 18. Count products sold per category.
* **Endpoint**: `GET /api/queries/group/q18`
* **Pipeline**:
```javascript
db.orderitems.aggregate([
  {
    $lookup: {
      from: "products",
      localField: "productId",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $group: {
      _id: "$product.category",
      totalQuantitySold: { $sum: "$quantity" }
    }
  }
])
```

#### 19. Find duplicate users based on email.
* **Endpoint**: `GET /api/queries/group/q19`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $group: {
      _id: "$email",
      count: { $sum: 1 },
      users: { $push: { name: "$name", id: "$_id" } }
    }
  },
  {
    $match: {
      count: { $gt: 1 }
    }
  }
])
```

#### 20. Get total quantity sold per product.
* **Endpoint**: `GET /api/queries/group/q20`
* **Pipeline**:
```javascript
db.orderitems.aggregate([
  {
    $group: {
      _id: "$productId",
      totalQuantitySold: { $sum: "$quantity" }
    }
  },
  {
    $lookup: {
      from: "products",
      localField: "_id",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $project: {
      _id: 1,
      totalQuantitySold: 1,
      productName: "$product.name",
      productCategory: "$product.category"
    }
  }
])
```

---

### Section 3: $lookup + $group Combined

#### 21. Join users and orders → calculate total spending per user.
* **Endpoint**: `GET /api/queries/combined/q21`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      email: 1,
      totalSpent: { $sum: "$orders.totalAmount" }
    }
  }
])
```

#### 22. Find users who spent more than ₹50,000.
* **Endpoint**: `GET /api/queries/combined/q22`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      email: 1,
      totalSpent: { $sum: "$orders.totalAmount" }
    }
  },
  {
    $match: {
      totalSpent: { $gt: 50000 }
    }
  }
])
```

#### 23. Get top-selling products.
* **Endpoint**: `GET /api/queries/combined/q23`
* **Pipeline**:
```javascript
db.orderitems.aggregate([
  {
    $group: {
      _id: "$productId",
      totalQty: { $sum: "$quantity" }
    }
  },
  {
    $lookup: {
      from: "products",
      localField: "_id",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  { $sort: { totalQty: -1 } },
  {
    $project: {
      _id: 1,
      totalQty: 1,
      name: "$product.name",
      category: "$product.category",
      price: "$product.price"
    }
  }
])
```

#### 24. Find average order value per category.
* **Endpoint**: `GET /api/queries/combined/q24`
* **Pipeline**:
```javascript
db.orderitems.aggregate([
  {
    $lookup: {
      from: "products",
      localField: "productId",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $project: {
      category: "$product.category",
      itemTotal: { $multiply: ["$quantity", "$price"] }
    }
  },
  {
    $group: {
      _id: "$category",
      averageItemValue: { $avg: "$itemTotal" }
    }
  }
])
```

#### 25. Get total revenue per user with user details.
* **Endpoint**: `GET /api/queries/combined/q25`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "userId",
      as: "orders"
    }
  },
  {
    $project: {
      _id: 1,
      name: 1,
      email: 1,
      city: 1,
      totalRevenue: { $sum: "$orders.totalAmount" }
    }
  }
])
```

#### 26. Find users who placed more than 3 orders.
* **Endpoint**: `GET /api/queries/combined/q26`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: "$userId",
      orderCount: { $sum: 1 }
    }
  },
  {
    $match: {
      orderCount: { $gt: 3 }
    }
  },
  {
    $lookup: {
      from: "users",
      localField: "_id",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 1,
      orderCount: 1,
      name: "$user.name",
      email: "$user.email"
    }
  }
])
```

#### 27. Get daily revenue report.
* **Endpoint**: `GET /api/queries/combined/q27`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $group: {
      _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
      revenue: { $sum: "$totalAmount" },
      orderCount: { $sum: 1 }
    }
  },
  { $sort: { _id: 1 } }
])
```

#### 28. Join orders + payments → calculate total paid amount.
* **Endpoint**: `GET /api/queries/combined/q28`
* **Pipeline**:
```javascript
db.orders.aggregate([
  {
    $lookup: {
      from: "payments",
      localField: "_id",
      foreignField: "orderId",
      as: "payment"
    }
  },
  { $unwind: "$payment" },
  {
    $match: {
      "payment.status": "paid"
    }
  },
  {
    $group: {
      _id: null,
      totalPaidAmount: { $sum: "$payment.amount" }
    }
  }
])
```

#### 29. Find products that were never ordered.
* **Endpoint**: `GET /api/queries/combined/q29`
* **Pipeline**:
```javascript
db.products.aggregate([
  {
    $lookup: {
      from: "orderitems",
      localField: "_id",
      foreignField: "productId",
      as: "orders"
    }
  },
  {
    $match: {
      "orders.0": { $exists: false }
    }
  }
])
```

#### 30. Build a dashboard using $facet: total users, total orders, total revenue, top user.
* **Endpoint**: `GET /api/queries/combined/q30`
* **Pipeline**:
```javascript
db.users.aggregate([
  {
    $facet: {
      totalUsers: [
        { $count: "count" }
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
                  totalRevenue: { $sum: "$totalAmount" }
                }
              }
            ],
            as: "allOrders"
          }
        },
        { $unwind: "$allOrders" },
        {
          $project: {
            totalOrders: "$allOrders.totalOrders",
            totalRevenue: "$allOrders.totalRevenue"
          }
        },
        { $limit: 1 }
      ],
      topUser: [
        {
          $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "userId",
            as: "userOrders"
          }
        },
        {
          $project: {
            name: 1,
            email: 1,
            totalSpent: { $sum: "$userOrders.totalAmount" }
          }
        },
        { $sort: { totalSpent: -1 } },
        { $limit: 1 }
      ]
    }
  },
  {
    $project: {
      totalUsers: { $ifNull: [{ $arrayElemAt: ["$totalUsers.count", 0] }, 0] },
      totalOrders: { $ifNull: [{ $arrayElemAt: ["$ordersData.totalOrders", 0] }, 0] },
      totalRevenue: { $ifNull: [{ $arrayElemAt: ["$ordersData.totalRevenue", 0] }, 0] },
      topUser: { $arrayElemAt: ["$topUser", 0] }
    }
  }
])
```
