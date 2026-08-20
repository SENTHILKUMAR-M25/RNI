"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.propertyService = void 0;
const property_repository_1 = require("../repositories/property.repository");
const errors_1 = require("../utils/errors");
const helpers_1 = require("../utils/helpers");
class PropertyService {
    buildWhereClause(filters) {
        const where = {};
        if (filters.search) {
            where.OR = [
                { title: { contains: filters.search, mode: "insensitive" } },
                { description: { contains: filters.search, mode: "insensitive" } },
                { city: { contains: filters.search, mode: "insensitive" } },
                { locality: { contains: filters.search, mode: "insensitive" } },
            ];
        }
        if (filters.type)
            where.type = filters.type;
        if (filters.status)
            where.status = filters.status;
        if (filters.listingType)
            where.listingType = filters.listingType;
        if (filters.city)
            where.city = { contains: filters.city, mode: "insensitive" };
        if (filters.projectId)
            where.projectId = filters.projectId;
        if (filters.companyId)
            where.companyId = filters.companyId;
        if (filters.bedrooms)
            where.bedrooms = parseInt(filters.bedrooms);
        if (filters.minPrice || filters.maxPrice) {
            where.price = {};
            if (filters.minPrice)
                where.price.gte = parseFloat(filters.minPrice);
            if (filters.maxPrice)
                where.price.lte = parseFloat(filters.maxPrice);
        }
        if (filters.minArea || filters.maxArea) {
            where.area = {};
            if (filters.minArea)
                where.area.gte = parseFloat(filters.minArea);
            if (filters.maxArea)
                where.area.lte = parseFloat(filters.maxArea);
        }
        if (filters.isFeatured === "true")
            where.isFeatured = true;
        return where;
    }
    async create(input, userId) {
        const slug = (0, helpers_1.generateSlug)(input.title);
        const existingSlug = await property_repository_1.propertyRepository.findBySlug(slug);
        const finalSlug = existingSlug ? `${slug}-${Date.now()}` : slug;
        const property = await property_repository_1.propertyRepository.create({
            ...input,
            slug: finalSlug,
            price: input.price,
            pricePerSqFt: input.pricePerSqFt || null,
            createdBy: userId,
            amenities: input.amenities ? {
                create: input.amenities.map((amenityId) => ({
                    amenity: { connect: { id: amenityId } },
                })),
            } : undefined,
        });
        return property;
    }
    async getById(id) {
        const property = await property_repository_1.propertyRepository.findById(id);
        if (!property) {
            throw new errors_1.NotFoundError("Property not found");
        }
        return property;
    }
    async getBySlug(slug) {
        const property = await property_repository_1.propertyRepository.findBySlug(slug);
        if (!property) {
            throw new errors_1.NotFoundError("Property not found");
        }
        await property_repository_1.propertyRepository.incrementViewCount(property.id);
        return { ...property, viewCount: property.viewCount + 1 };
    }
    async getPublicProperties(query) {
        const { page, limit, sortBy, sortOrder, skip } = (0, helpers_1.parsePaginationQuery)(query);
        const where = this.buildWhereClause(query);
        const { properties, total } = await property_repository_1.propertyRepository.findPublic({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
        });
        return {
            properties,
            meta: (0, helpers_1.buildPaginationMeta)(total, page, limit),
        };
    }
    async getAdminProperties(query, tenantId) {
        const { page, limit, sortBy, sortOrder, skip } = (0, helpers_1.parsePaginationQuery)(query);
        const where = this.buildWhereClause(query);
        if (tenantId)
            where.tenantId = tenantId;
        const { properties, total } = await property_repository_1.propertyRepository.findAdmin({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
        });
        return {
            properties,
            meta: (0, helpers_1.buildPaginationMeta)(total, page, limit),
        };
    }
    async update(id, input, userId) {
        const property = await property_repository_1.propertyRepository.findById(id);
        if (!property) {
            throw new errors_1.NotFoundError("Property not found");
        }
        const { amenities, ...updateData } = input;
        const updatedProperty = await property_repository_1.propertyRepository.update(id, updateData);
        if (amenities) {
            await property_repository_1.propertyRepository.setAmenities(id, amenities);
        }
        return updatedProperty;
    }
    async delete(id) {
        const property = await property_repository_1.propertyRepository.findById(id);
        if (!property) {
            throw new errors_1.NotFoundError("Property not found");
        }
        await property_repository_1.propertyRepository.delete(id);
        return { message: "Property deleted successfully" };
    }
    async approve(id) {
        return property_repository_1.propertyRepository.update(id, { status: "APPROVED", isApproved: true });
    }
    async reject(id) {
        return property_repository_1.propertyRepository.update(id, { status: "REJECTED", isApproved: false });
    }
}
exports.propertyService = new PropertyService();
//# sourceMappingURL=property.service.js.map