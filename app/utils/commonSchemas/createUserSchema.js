import { Schema } from "mongoose";
import stringField from "../commonFields/stringField.js";

const createUserSchema = () =>
  new Schema(
    {
      name: stringField({
        required: true,
      }),
      email: stringField({
        required: true,
        // unique: true,
        lowercase: true,
      }),
      city: stringField({
        required: true,
      }),
    },
    {
      timestamps: true,
      versionKey: false,
    },
  );

export default createUserSchema;
