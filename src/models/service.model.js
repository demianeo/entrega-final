import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
    name: String,
    description: String,
    duration: Number,
    price: Number,
    category: String,
    available: Boolean
});

export default mongoose.model("Service", serviceSchema);
