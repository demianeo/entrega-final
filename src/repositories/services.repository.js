import * as servicesDao from "../dao/services.dao.js";

export const getAll = () => servicesDao.getAll();
export const getPaginated = ({ filter, sort, skip, limit }) =>
    Promise.all([
        servicesDao.find(filter, { sort, skip, limit }),
        servicesDao.count(filter)
    ]).then(([services, total]) => ({ services, total }));
export const getById = (id) => servicesDao.getById(id);
export const create = (service) => servicesDao.create(service);
export const update = (id, service) => servicesDao.update(id, service);
export const deleteService = (id) => servicesDao.delete(id);
export { deleteService as delete };
