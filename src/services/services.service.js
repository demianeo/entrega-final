import * as servicesRepository from "../repositories/services.repository.js";

const isValidId = (id) => typeof id === "string" && /^[a-f\d]{24}$/i.test(id);
const allowedSortFields = ["name", "description", "duration", "price", "category", "available"];

const parsePositiveInteger = (value, defaultValue, maximum) => {
    const parsedValue = Number(value);

    if (!Number.isInteger(parsedValue) || parsedValue < 1) return defaultValue;
    return Math.min(parsedValue, maximum);
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getServices = async ({
    category,
    available,
    page,
    limit,
    sortBy,
    order
} = {}) => {
    const currentPage = parsePositiveInteger(page, 1, Number.MAX_SAFE_INTEGER);
    const currentLimit = parsePositiveInteger(limit, 10, 100);
    const filter = {};

    if (typeof category === "string" && category.trim() !== "") {
        filter.category = new RegExp(`^${escapeRegex(category.trim())}$`, "i");
    }

    if (available === "true" || available === true) {
        filter.available = true;
    } else if (available === "false" || available === false) {
        filter.available = false;
    }

    const sortField = allowedSortFields.includes(sortBy) ? sortBy : "_id";
    const sortDirection = String(order).toLowerCase() === "desc" ? -1 : 1;
    const { services, total } = await servicesRepository.getPaginated({
        filter,
        sort: { [sortField]: sortDirection },
        skip: (currentPage - 1) * currentLimit,
        limit: currentLimit
    });
    const totalPages = Math.ceil(total / currentLimit);

    return {
        services,
        pagination: {
            total,
            page: currentPage,
            limit: currentLimit,
            totalPages,
            hasPrevPage: currentPage > 1,
            hasNextPage: currentPage < totalPages
        }
    };
};

export const getServiceById = async (id) => servicesRepository.getById(id);

export const createService = async (serviceData) => {
    return servicesRepository.create(serviceData);
};

export const updateService = async (id, updatedData) => {
    if (!isValidId(id)) return "invalidId";

    const currentService = await servicesRepository.getById(id);
    if (!currentService) return "notFound";

    return servicesRepository.update(id, updatedData);
};

export const deleteService = async (id) => servicesRepository.delete(id);
