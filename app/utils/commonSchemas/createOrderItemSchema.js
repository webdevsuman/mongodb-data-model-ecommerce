import { Schema } from "mongoose";
import objectIdField from "../commonFields/objectField.js";
import numberField from "../commonFields/numberField.js";

const createOrderItemSchema = () =>
  new Schema(
    {
      orderId: objectIdField({
        ref: "Order",
        required: true,
      }),
      productId: objectIdField({
        ref: "Product",
        required: true,
      }),
      quantity: numberField({
        required: true,
        min: 1,
        defaultValue: 1,
      }),
      price: numberField({
        required: true,
        min: 0,
      }),
    },
    {
      timestamps: true,
      versionKey: false,
    },
  );

export default createOrderItemSchema;
