import { z } from "zod";

const nonEmptyText = (field) =>
    z.string({ error: `${field} debe ser un texto` })
        .trim()
        .min(1, `${field} es obligatorio`);

export const createServiceSchema = z.object({
    name: nonEmptyText("El nombre"),
    description: nonEmptyText("La descripción"),
    duration: z.number({ error: "La duración debe ser un número" })
        .finite("La duración debe ser un número válido")
        .positive("La duración debe ser mayor a 0"),
    price: z.number({ error: "El precio debe ser un número" })
        .finite("El precio debe ser un número válido")
        .min(0, "El precio no puede ser negativo"),
    category: nonEmptyText("La categoría"),
    available: z.boolean({ error: "available debe ser true o false" })
}).strict();

export const updateServiceSchema = createServiceSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: "Debes enviar al menos un campo para actualizar"
    });

export const serviceIdParamsSchema = z.object({
    sid: z.string().regex(/^[a-f\d]{24}$/i, "Id de servicio inválido")
}).strict();

export const servicesQuerySchema = z.object({
    category: z.string()
        .trim()
        .min(1, "category no puede estar vacío")
        .optional(),
    available: z.enum(["true", "false"], {
        error: "available debe ser true o false"
    }).optional(),
    page: z.coerce.number({ error: "page debe ser un número" })
        .int("page debe ser un número entero")
        .min(1, "page debe ser mayor o igual a 1")
        .optional(),
    limit: z.coerce.number({ error: "limit debe ser un número" })
        .int("limit debe ser un número entero")
        .min(1, "limit debe ser mayor o igual a 1")
        .max(100, "limit no puede ser mayor a 100")
        .optional(),
    sortBy: z.enum(["name", "description", "duration", "price", "category", "available"], {
        error: "sortBy no es un campo permitido"
    }).optional(),
    order: z.enum(["asc", "desc"], {
        error: "order debe ser asc o desc"
    }).optional()
}).strict();
