import mongoose from "mongoose";
import createOrderSchema from "../utils/commonSchemas/createOrderSchema.js";

const OrderSchema = createOrderSchema();
const Order = mongoose.model("Order", OrderSchema);

export default Order;
