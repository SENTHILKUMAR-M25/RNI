"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const defaultSelect = {
    id: true,
    name: true,
    slug: true,
    description: true,
    shortDescription: true,
    coverImage: true,
    images: true,
    brochureUrl: true,
    videoUrl: true,
    status: true,
    type: true,
    city: true,
    state: true,
    address: true,
    locality: true,
    landmark: true,
    pincode: true,
    latitude: true,
    longitude: true,
    totalUnits: true,
    availableUnits: true,
    minPrice: true,
    maxPrice: true,
    minArea: true,
    maxArea: true,
    possessionDate: true,
    launchDate: true,
    reraNumber: true,
    reraUrl: true,
    developerName: true,
    builderName: true,
    isFeatured: true,
    isApproved: true,
    viewCount: true,
    enquiryCount: true,
    companyId: true,
    createdBy: true,
    createdAt: true,
    updatedAt: true,
    company: { select: { id: true, name: true, logo: true, slug: true } },
    amenities: {
        select: {
            amenity: { select: { id: true, name: true, icon: true, category: true } },
        },
    },
    floorPlans: {
        select: { id: true, name: true, type: true, area: true, bedrooms: true, bathrooms: true, image: true, price: true },
    },
    _count: { select: { properties: true, leads: true } },
};
exports.projectRepository = {
    async create(data) {
        return prisma_1.default.project.create({ data, select: defaultSelect });
    },
    async findById(id) {
        return prisma_1.default.project.findUnique({ where: { id }, select: defaultSelect });
    },
    async findBySlug(slug) {
        return prisma_1.default.project.findUnique({ where: { slug }, select: defaultSelect });
    },
    async update(id, data) {
        return prisma_1.default.project.update({ where: { id }, data, select: defaultSelect });
    },
    async delete(id) {
        return prisma_1.default.project.delete({ where: { id } });
    },
    async findPublic(params) {
        const { where, skip, take, orderBy } = params;
        const baseWhere = { ...where, isApproved: true };
        const [projects, total] = await Promise.all([
            prisma_1.default.project.findMany({ where: baseWhere, skip, take, orderBy, select: defaultSelect }),
            prisma_1.default.project.count({ where: baseWhere }),
        ]);
        return { projects, total };
    },
    async findAdmin(params) {
        const { where, skip, take, orderBy } = params;
        const [projects, total] = await Promise.all([
            prisma_1.default.project.findMany({ where, skip, take, orderBy, select: defaultSelect }),
            prisma_1.default.project.count({ where }),
        ]);
        return { projects, total };
    },
    async setAmenities(projectId, amenityIds) {
        await prisma_1.default.projectAmenity.deleteMany({ where: { projectId } });
        if (amenityIds.length > 0) {
            await prisma_1.default.projectAmenity.createMany({
                data: amenityIds.map((amenityId) => ({ projectId, amenityId })),
            });
        }
    },
    async setFloorPlans(projectId, floorPlans) {
        await prisma_1.default.floorPlan.deleteMany({ where: { projectId } });
        if (floorPlans.length > 0) {
            await prisma_1.default.floorPlan.createMany({
                data: floorPlans.map((fp) => ({ ...fp, projectId })),
            });
        }
    },
    async incrementViewCount(id) {
        return prisma_1.default.project.update({ where: { id }, data: { viewCount: { increment: 1 } } });
    },
};
//# sourceMappingURL=project.repository.js.map