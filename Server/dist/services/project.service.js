"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectService = void 0;
const project_repository_1 = require("../repositories/project.repository");
const errors_1 = require("../utils/errors");
const helpers_1 = require("../utils/helpers");
class ProjectService {
    buildWhereClause(filters) {
        const where = {};
        if (filters.search) {
            where.OR = [
                { name: { contains: filters.search, mode: "insensitive" } },
                { description: { contains: filters.search, mode: "insensitive" } },
                { city: { contains: filters.search, mode: "insensitive" } },
                { locality: { contains: filters.search, mode: "insensitive" } },
            ];
        }
        if (filters.status)
            where.status = filters.status;
        if (filters.city)
            where.city = { contains: filters.city, mode: "insensitive" };
        if (filters.type)
            where.type = { contains: filters.type, mode: "insensitive" };
        if (filters.isFeatured === "true")
            where.isFeatured = true;
        if (filters.companyId)
            where.companyId = filters.companyId;
        if (filters.minPrice || filters.maxPrice) {
            where.minPrice = {};
            if (filters.minPrice)
                where.minPrice.gte = parseFloat(filters.minPrice);
            if (filters.maxPrice)
                where.maxPrice = { lte: parseFloat(filters.maxPrice) };
        }
        return where;
    }
    async create(input, userId) {
        const slug = (0, helpers_1.generateSlug)(input.name);
        const existingSlug = await project_repository_1.projectRepository.findBySlug(slug);
        const finalSlug = existingSlug ? `${slug}-${Date.now()}` : slug;
        const { amenities, floorPlans, ...rest } = input;
        const project = await project_repository_1.projectRepository.create({
            ...rest,
            slug: finalSlug,
            createdBy: userId,
        });
        if (amenities && amenities.length > 0) {
            await project_repository_1.projectRepository.setAmenities(project.id, amenities);
        }
        if (floorPlans && floorPlans.length > 0) {
            await project_repository_1.projectRepository.setFloorPlans(project.id, floorPlans);
        }
        return project;
    }
    async getById(id) {
        const project = await project_repository_1.projectRepository.findById(id);
        if (!project) {
            throw new errors_1.NotFoundError("Project not found");
        }
        return project;
    }
    async getBySlug(slug) {
        const project = await project_repository_1.projectRepository.findBySlug(slug);
        if (!project) {
            throw new errors_1.NotFoundError("Project not found");
        }
        await project_repository_1.projectRepository.incrementViewCount(project.id);
        return { ...project, viewCount: project.viewCount + 1 };
    }
    async getPublicProjects(query) {
        const { page, limit, sortBy, sortOrder, skip } = (0, helpers_1.parsePaginationQuery)(query);
        const where = this.buildWhereClause(query);
        const { projects, total } = await project_repository_1.projectRepository.findPublic({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
        });
        return {
            projects,
            meta: (0, helpers_1.buildPaginationMeta)(total, page, limit),
        };
    }
    async getAdminProjects(query, tenantId) {
        const { page, limit, sortBy, sortOrder, skip } = (0, helpers_1.parsePaginationQuery)(query);
        const where = this.buildWhereClause(query);
        if (tenantId)
            where.tenantId = tenantId;
        const { projects, total } = await project_repository_1.projectRepository.findAdmin({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
        });
        return {
            projects,
            meta: (0, helpers_1.buildPaginationMeta)(total, page, limit),
        };
    }
    async update(id, input) {
        const project = await project_repository_1.projectRepository.findById(id);
        if (!project) {
            throw new errors_1.NotFoundError("Project not found");
        }
        const { amenities, floorPlans, ...updateData } = input;
        const updated = await project_repository_1.projectRepository.update(id, updateData);
        if (amenities) {
            await project_repository_1.projectRepository.setAmenities(id, amenities);
        }
        if (floorPlans) {
            await project_repository_1.projectRepository.setFloorPlans(id, floorPlans);
        }
        return updated;
    }
    async delete(id) {
        const project = await project_repository_1.projectRepository.findById(id);
        if (!project) {
            throw new errors_1.NotFoundError("Project not found");
        }
        await project_repository_1.projectRepository.delete(id);
        return { message: "Project deleted successfully" };
    }
    async approve(id) {
        return project_repository_1.projectRepository.update(id, { isApproved: true });
    }
}
exports.projectService = new ProjectService();
//# sourceMappingURL=project.service.js.map