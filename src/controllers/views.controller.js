import * as servicesService from "../services/services.service.js";

export const renderServices = async (req, res) => {
    const { services } = await servicesService.getServices({ limit: 100 });
    res.render("services", { services });
};

export const renderAvailability = async (req, res) => {
    const { services } = await servicesService.getServices({ available: "true", limit: 100 });
    res.render("availability", { services });
};
