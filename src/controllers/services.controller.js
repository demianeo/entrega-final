import * as servicesService from "../services/services.service.js";

export const getServices = async (req, res) => {
    const services = await servicesService.getServices(req.query);
    res.status(200).json(services);
};

export const getServiceById = async (req, res) => {
    const service = await servicesService.getServiceById(req.params.sid);

    if (!service) {
        return res.status(404).json({ error: "Servicio no encontrado" });
    }

    res.status(200).json(service);
};

export const createService = async (req, res) => {
    const service = await servicesService.createService(req.body);

    if (!service) {
        return res.status(400).json({
            error: "Los campos name, description, duration, price, category y available son obligatorios y deben tener valores válidos"
        });
    }

    const io = req.app.get("io");
    if (io) {
        io.emit("servicesUpdated", service);
    }

    res.status(201).json(service);
};

export const updateService = async (req, res) => {
    const result = await servicesService.updateService(req.params.sid, req.body);

    if (result === "invalidId") {
        return res.status(400).json({ error: "Id de servicio inválido" });
    }

    if (result === "notFound") {
        return res.status(404).json({ error: "Servicio no encontrado" });
    }

    if (result === "invalidData") {
        return res.status(400).json({ error: "Los datos del servicio no son válidos" });
    }

    res.status(200).json(result);
};

export const deleteService = async (req, res) => {
    const service = await servicesService.deleteService(req.params.sid);

    if (!service) {
        return res.status(404).json({ error: "Servicio no encontrado" });
    }

    res.status(200).json(service);
};
