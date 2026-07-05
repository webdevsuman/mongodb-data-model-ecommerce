import mongoose from "mongoose";
import createPaymentSchema from "../utils/commonSchemas/createPaymentSchema.js";

const PaymentSchema = createPaymentSchema();
const Payment = mongoose.model("Payment", PaymentSchema);

export default Payment;
