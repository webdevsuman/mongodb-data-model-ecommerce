import { Schema } from "mongoose";
import objectIdField from "../commonFields/objectField.js";
import numberField from "../commonFields/numberField.js";
import enumField from "../commonFields/enumField.js";

const createOrderSchema = () =>
  new Schema(
    {
      userId: objectIdField({
        ref: "User",
        required: true,
      }),
      totalAmount: numberField({
        required: true,
        min: 0,
      }),
      status: enumField({
        values: ["pending", "completed", "cancelled"],
        defaultValue: "pending",
        required: true,
      }),
    },
    {
      timestamps: true,
      versionKey: false,
    },
  );

export default createOrderSchema;
