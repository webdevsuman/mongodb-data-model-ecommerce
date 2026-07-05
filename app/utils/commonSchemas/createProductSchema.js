import { Schema } from "mongoose";
import stringField from "../commonFields/stringField.js";
import numberField from "../commonFields/numberField.js";

const createProductSchema = () =>
  new Schema(
    {
      name: stringField({
        required: true,
      }),
      category: stringField({
        required: true,
      }),
      price: numberField({
        required: true,
        min: 0,
      }),
      stock: numberField({
        required: true,
        min: 0,
        defaultValue: 0,
      }),
    },
    {
      timestamps: true,
      versionKey: false,
    },
  );

export default createProductSchema;
