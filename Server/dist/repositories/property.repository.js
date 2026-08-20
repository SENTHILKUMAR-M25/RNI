"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.propertyRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const defaultSelect = {
    id: true,
    title: true,
    slug: true,
    description: true,
    shortDescription: true,
    coverImage: true,
    images: true,
    videoUrl: true,
    type: true,
    status: true,
    listingType: true,
    price: true,
    pricePerSqFt: true,
    area: true,
    areaUnit: true,
    bedrooms: true,
    bathrooms: true,
    balconies: true,
    floorNumber: true,
    totalFloors: true,
    facing: true,
    furnishing: true,
    age: true,
    city: true,
    state: true,
    address: true,
    locality: true,
    landmark: true,
    pincode: true,
    latitude: true,
    longitude: true,
    isFeatured: true,
    isApproved: true,
    viewCount: true,
    enquiryCount: true,
    companyId: true,
    projectId: true,
    createdBy: true,
    createdAt: true,
    updatedAt: true,
    company: { select: { id: true, name: true, logo: true, slug: true } },
    project: { select: { id: true, name: true, slug: true } },
    amenities: {
        select: {
            amenity: { select: { id: true, name: true, icon: true, category: true } },
        },
    },
};
exports.propertyRepository = {
    async create(data) {
        return prisma_1.default.property.create({ data, select: defaultSelect });
    },
    async findById(id) {
        return prisma_1.default.property.findUnique({ where: { id }, select: defaultSelect });
    },
    async findBySlug(slug) {
        return prisma_1.default.property.findUnique({ where: { slug }, select: defaultSelect });
    },
    async update(id, data) {
        return prisma_1.default.property.update({ where: { id }, data, select: defaultSelect });
    },
    async delete(id) {
        return prisma_1.default.property.delete({ where: { id } });
    },
    async findPublic(params) {
        const { where, skip, take, orderBy } = params;
        const baseWhere = {
            ...where,
            status: "APPROVED",
            isApproved: true,
        };
        const [properties, total] = await Promise.all([
            prisma_1.default.property.findMany({
                where: baseWhere,
                skip,
                take,
                orderBy,
                select: defaultSelect,
            }),
            prisma_1.default.property.count({ where: baseWhere }),
        ]);
        return { properties, total };
    },
    async findAdmin(params) {
        const { where, skip, take, orderBy } = params;
        const [properties, total] = await Promise.all([
            prisma_1.default.property.findMany({ where, skip, take, orderBy, select: defaultSelect }),
            prisma_1.default.property.count({ where }),
        ]);
        return { properties, total };
    },
    async setAmenities(propertyId, amenityIds) {
        await prisma_1.default.propertyAmenity.deleteMany({ where: { propertyId } });
        if (amenityIds.length > 0) {
            await prisma_1.default.propertyAmenity.createMany({
                data: amenityIds.map((amenityId) => ({ propertyId, amenityId })),
            });
        }
    },
    async incrementViewCount(id) {
        return prisma_1.default.property.update({
            where: { id },
            data: { viewCount: { increment: 1 } },
        });
    },
    async incrementEnquiryCount(id) {
        return prisma_1.default.property.update({
            where: { id },
            data: { enquiryCount: { increment: 1 } },
        });
    },
};
//# sourceMappingURL=property.repository.js.map