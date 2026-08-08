import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    clientName: String,
    clientEmail: String,
    date: String,
    time: String,
    status: String,
    services: [{
        service: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Service"
        },
        quantity: Number
    }]
});

export default mongoose.model("Booking", bookingSchema);
