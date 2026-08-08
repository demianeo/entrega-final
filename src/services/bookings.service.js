import * as bookingsRepository from "../repositories/bookings.repository.js";
import * as servicesRepository from "../repositories/services.repository.js";

const isValidBooking = ({ clientName, clientEmail, date, time, status }) =>
    typeof clientName === "string" && clientName.trim() !== "" &&
    typeof clientEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail) &&
    typeof date === "string" && !Number.isNaN(Date.parse(date)) &&
    typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time) &&
    typeof status === "string" && status.trim() !== "";

const isValidId = (id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id);

export const createBooking = async (bookingData) => {
    if (!isValidBooking(bookingData)) return null;

    return bookingsRepository.create({ ...bookingData, services: [] });
};

export const getBookingById = async (id) => {
    if (!isValidId(id)) return "invalidId";
    return bookingsRepository.getByIdWithServices(id);
};

export const addServiceToBooking = async (bookingId, serviceId) => {
    if (!isValidId(bookingId) || !isValidId(serviceId)) return "invalidId";

    const booking = await bookingsRepository.getById(bookingId);
    if (!booking) return "bookingNotFound";

    const service = await servicesRepository.getById(serviceId);
    if (!service) return "serviceNotFound";

    const existingService = booking.services.find(
        (item) => item.service.toString() === serviceId
    );
    if (existingService) {
        existingService.quantity += 1;
    } else {
        booking.services.push({ service: serviceId, quantity: 1 });
    }

    return bookingsRepository.update(bookingId, booking);
};
