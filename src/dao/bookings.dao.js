import Booking from "../models/booking.model.js";

export const create = async (booking) => {
    const newBooking = await Booking.create(booking);
    return newBooking.toObject();
};

export const getById = async (id) => {
    try {
        return await Booking.findById(id).lean();
    } catch (error) {
        return null;
    }
};

export const getByIdWithServices = async (id) => {
    try {
        return await Booking.findById(id)
            .populate("services.service")
            .lean();
    } catch (error) {
        return null;
    }
};

export const update = async (id, updatedBooking) => {
    try {
        return await Booking.findByIdAndUpdate(id, updatedBooking, { new: true }).lean();
    } catch (error) {
        return null;
    }
};
