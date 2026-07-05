import mongoose from "mongoose";
import createUserSchema from "../utils/commonSchemas/createUserSchema.js";

const UserSchema = createUserSchema();
const User = mongoose.model("User", UserSchema);

export default User;
