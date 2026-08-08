import * as bookingsDao from "../dao/bookings.dao.js";

export const create = (booking) => bookingsDao.create(booking);
export const getById = (id) => bookingsDao.getById(id);
export const getByIdWithServices = (id) => bookingsDao.getByIdWithServices(id);
export const update = (id, booking) => bookingsDao.update(id, booking);
