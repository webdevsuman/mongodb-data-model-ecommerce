import { Schema } from "mongoose";
import objectIdField from "../commonFields/objectField.js";
import numberField from "../commonFields/numberField.js";
import enumField from "../commonFields/enumField.js";
import stringField from "../commonFields/stringField.js";

const createPaymentSchema = () =>
  new Schema(
    {
      orderId: objectIdField({
        ref: "Order",
        required: true,
      }),
      paymentMethod: stringField({
        required: true,
      }),
      amount: numberField({
        required: true,
        min: 0,
      }),
      status: enumField({
        values: ["pending", "paid", "failed"],
        defaultValue: "pending",
        required: true,
      }),
      paidAt: {
        type: Date,
      },
    },
    {
      timestamps: true,
      versionKey: false,
    },
  );

export default createPaymentSchema;
