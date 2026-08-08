import { z } from "zod";

const isRealDate = (date) => {
    const [year, month, day] = date.split("-").map(Number);
    const parsedDate = new Date(Date.UTC(year, month - 1, day));

    return parsedDate.getUTCFullYear() === year &&
        parsedDate.getUTCMonth() === month - 1 &&
        parsedDate.getUTCDate() === day;
};

const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Debe ser un ObjectId válido");

export const createBookingSchema = z.object({
    clientName: z.string({ error: "El cliente debe ser un texto" })
        .trim()
        .min(1, "El cliente es obligatorio"),
    clientEmail: z.string({ error: "El email debe ser un texto" })
        .trim()
        .email("El email no tiene un formato válido"),
    date: z.string({ error: "La fecha debe ser un texto" })
        .regex(/^\d{4}-\d{2}-\d{2}$/, "La fecha debe tener el formato YYYY-MM-DD")
        .refine(isRealDate, {
            message: "La fecha no es válida"
        }),
    time: z.string({ error: "La hora debe ser un texto" })
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "La hora debe tener el formato HH:mm"),
    status: z.string({ error: "El estado debe ser un texto" })
        .trim()
        .min(1, "El estado es obligatorio")
}).strict();

export const addServiceToBookingParamsSchema = z.object({
    bid: objectId,
    sid: objectId
}).strict();

export const bookingIdParamsSchema = z.object({
    bid: objectId
}).strict();
