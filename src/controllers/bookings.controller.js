import * as bookingsService from "../services/bookings.service.js";

export const createBooking = async (req, res) => {
    const booking = await bookingsService.createBooking(req.body);

    if (!booking) {
        return res.status(400).json({ error: "Los datos de la reserva no son válidos" });
    }

    res.status(201).json(booking);
};

export const getBookingById = async (req, res) => {
    const result = await bookingsService.getBookingById(req.params.bid);

    if (result === "invalidId") {
        return res.status(400).json({ error: "Id de reserva inválido" });
    }

    if (!result) {
        return res.status(404).json({ error: "Reserva no encontrada" });
    }

    res.status(200).json(result);
};

export const addServiceToBooking = async (req, res) => {
    const result = await bookingsService.addServiceToBooking(
        req.params.bid,
        req.params.sid
    );

    if (result === "invalidId") {
        return res.status(400).json({ error: "Ids inválidos" });
    }

    if (result === "bookingNotFound") {
        return res.status(404).json({ error: "Reserva no encontrada" });
    }

    if (result === "serviceNotFound") {
        return res.status(404).json({ error: "Servicio no encontrado" });
    }

    res.status(200).json(result);
};
