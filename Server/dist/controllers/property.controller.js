"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.propertyController = exports.PropertyController = void 0;
const property_service_1 = require("../services/property.service");
class PropertyController {
    async create(req, res, next) {
        try {
            const property = await property_service_1.propertyService.create(req.body, req.user.userId);
            res.status(201).json({ success: true, message: "Property created", data: property });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const result = await property_service_1.propertyService.getPublicProperties(req.query);
            const response = {
                success: true,
                message: "Properties fetched",
                data: result.properties,
                meta: result.meta,
            };
            res.json(response);
        }
        catch (error) {
            next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const property = await property_service_1.propertyService.getById(req.params.id);
            res.json({ success: true, data: property });
        }
        catch (error) {
            next(error);
        }
    }
    async getBySlug(req, res, next) {
        try {
            const property = await property_service_1.propertyService.getBySlug(req.params.slug);
            res.json({ success: true, data: property });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const property = await property_service_1.propertyService.update(req.params.id, req.body, req.user.userId);
            res.json({ success: true, message: "Property updated", data: property });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const result = await property_service_1.propertyService.delete(req.params.id);
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
    async approve(req, res, next) {
        try {
            const property = await property_service_1.propertyService.approve(req.params.id);
            res.json({ success: true, message: "Property approved", data: property });
        }
        catch (error) {
            next(error);
        }
    }
    async reject(req, res, next) {
        try {
            const property = await property_service_1.propertyService.reject(req.params.id);
            res.json({ success: true, message: "Property rejected", data: property });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.PropertyController = PropertyController;
exports.propertyController = new PropertyController();
//# sourceMappingURL=property.controller.js.map