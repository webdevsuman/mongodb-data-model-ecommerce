import { Schema } from "mongoose";

const objectIdField = ({ ref, required = false } = {}) => ({
  type: Schema.Types.ObjectId,
  ref,
  required,
});

export default objectIdField;
