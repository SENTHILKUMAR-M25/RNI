"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectController = exports.ProjectController = void 0;
const project_service_1 = require("../services/project.service");
class ProjectController {
    async create(req, res, next) {
        try {
            const project = await project_service_1.projectService.create(req.body, req.user.userId);
            res.status(201).json({ success: true, message: "Project created", data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async getAll(req, res, next) {
        try {
            const result = await project_service_1.projectService.getPublicProjects(req.query);
            const response = {
                success: true,
                message: "Projects fetched",
                data: result.projects,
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
            const project = await project_service_1.projectService.getById(req.params.id);
            res.json({ success: true, data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async getBySlug(req, res, next) {
        try {
            const project = await project_service_1.projectService.getBySlug(req.params.slug);
            res.json({ success: true, data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const project = await project_service_1.projectService.update(req.params.id, req.body);
            res.json({ success: true, message: "Project updated", data: project });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const result = await project_service_1.projectService.delete(req.params.id);
            res.json({ success: true, message: result.message });
        }
        catch (error) {
            next(error);
        }
    }
    async approve(req, res, next) {
        try {
            const project = await project_service_1.projectService.approve(req.params.id);
            res.json({ success: true, message: "Project approved", data: project });
        }
        catch (error) {
            next(error);
        }
    }
}
exports.ProjectController = ProjectController;
exports.projectController = new ProjectController();
//# sourceMappingURL=project.controller.js.map