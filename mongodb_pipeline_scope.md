MongoDB Data Model (E-commerce Scenario)
👤 users
{
  _id: ObjectId,
  name: "Raju",
  email: "raju@test.com",
  city: "Kolkata",
  createdAt: ISODate
}

📦 products
{
  _id: ObjectId,
  name: "iPhone 14",
  category: "Electronics",
  price: 80000,
  stock: 50
}

🧾 orders
{
  _id: ObjectId,
  userId: ObjectId,
  totalAmount: 90000,
  status: "completed", // pending, completed, cancelled
  createdAt: ISODate
}

📄 orderItems
{
  _id: ObjectId,
  orderId: ObjectId,
  productId: ObjectId,
  quantity: 2,
  price: 45000
}

💳 payments
{
  _id: ObjectId,
  orderId: ObjectId,
  paymentMethod: "UPI",
  amount: 90000,
  status: "paid",
  paidAt: ISODate
}

🔥 30 Scenario-Based Questions

🧩 Section 1: $lookup (Joins)
1.
👉 Fetch all users with their orders.

2.
👉 Get all orders with user details (name, email).

3.
👉 Find users who have placed at least one order.

4.
👉 Find users who have never placed any order.

5.
👉 Fetch orders along with their order items.

6.
👉 Get order details with product information.

7.
👉 Fetch full order summary:
user info 
products 
total amount 

8.
👉 Join orders with payments and show payment status.

9.
👉 Find orders where payment is not completed.

10.
👉 Fetch users with their latest order only.

🧮 Section 2: $group (Aggregation)
11.
👉 Calculate total revenue from all orders.

12.
👉 Count total number of orders per user.

13.
👉 Find average order value per user.

14.
👉 Get maximum order amount.

15.
👉 Group orders by status and count them.

16.
👉 Calculate monthly revenue.

17.
👉 Find top 5 users based on total spending.

18.
👉 Count products sold per category.

19.
👉 Find duplicate users based on email.

20.
👉 Get total quantity sold per product.

🔗 Section 3: $lookup + $group Combined
21.
👉 Join users and orders → calculate total spending per user.

22.
👉 Find users who spent more than ₹50,000.

23.
👉 Get top-selling products.

24.
👉 Find average order value per category.

25.
👉 Get total revenue per user with user details.

26.
👉 Find users who placed more than 3 orders.

27.
👉 Get daily revenue report.

28.
👉 Join orders + payments → calculate total paid amount.

29.
👉 Find products that were never ordered.

30.
👉 Build a dashboard using $facet:
total users 
total orders 
total revenue 
top user 
