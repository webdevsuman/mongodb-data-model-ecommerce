import mongoose from "mongoose";
import createOrderItemSchema from "../utils/commonSchemas/createOrderItemSchema.js";

const OrderItemSchema = createOrderItemSchema();
const OrderItem = mongoose.model("OrderItem", OrderItemSchema);

export default OrderItem;
