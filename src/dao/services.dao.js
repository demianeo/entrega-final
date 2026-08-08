import mongoose from "mongoose";
import Service from "../models/service.model.js";

export const connectDB = () => mongoose.connect(process.env.MONGO_URI);

export const getAll = async () => Service.find().lean();

export const find = async (filter, { sort, skip, limit }) =>
    Service.find(filter).sort(sort).skip(skip).limit(limit).lean();

export const count = async (filter) => Service.countDocuments(filter);

export const getById = async (id) => {
    try {
        return await Service.findById(id).lean();
    } catch (error) {
        return null;
    }
};

export const create = async (service) => {
    const newService = await Service.create(service);
    return newService.toObject();
};

export const update = async (id, updatedService) => {
    try {
        return await Service.findByIdAndUpdate(id, updatedService, { new: true }).lean();
    } catch (error) {
        return null;
    }
};

export const deleteService = async (id) => {
    try {
        return await Service.findByIdAndDelete(id).lean();
    } catch (error) {
        return null;
    }
};

export { deleteService as delete };
