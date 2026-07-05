import mongoose from "mongoose";
import createProductSchema from "../utils/commonSchemas/createProductSchema.js";

const ProductSchema = createProductSchema();
const Product = mongoose.model("Product", ProductSchema);

export default Product;
