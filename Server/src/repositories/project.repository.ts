import prisma from "../config/prisma";
import { Prisma } from "@prisma/client";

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

export const projectRepository = {
  async create(data: Prisma.ProjectCreateInput) {
    return prisma.project.create({ data, select: defaultSelect });
  },

  async findById(id: string) {
    return prisma.project.findUnique({ where: { id }, select: defaultSelect });
  },

  async findBySlug(slug: string) {
    return prisma.project.findUnique({ where: { slug }, select: defaultSelect });
  },

  async update(id: string, data: Prisma.ProjectUpdateInput) {
    return prisma.project.update({ where: { id }, data, select: defaultSelect });
  },

  async delete(id: string) {
    return prisma.project.delete({ where: { id } });
  },

  async findPublic(params: {
    where?: Prisma.ProjectWhereInput;
    skip?: number;
    take?: number;
    orderBy?: Prisma.ProjectOrderByWithRelationInput;
  }) {
    const { where, skip, take, orderBy } = params;
    const baseWhere: Prisma.ProjectWhereInput = { ...where, isApproved: true };
    const [projects, total] = await Promise.all([
      prisma.project.findMany({ where: baseWhere, skip, take, orderBy, select: defaultSelect }),
      prisma.project.count({ where: baseWhere }),
    ]);
    return { projects, total };
  },

  async findAdmin(params: {
    where?: Prisma.ProjectWhereInput;
    skip?: number;
    take?: number;
    orderBy?: Prisma.ProjectOrderByWithRelationInput;
  }) {
    const { where, skip, take, orderBy } = params;
    const [projects, total] = await Promise.all([
      prisma.project.findMany({ where, skip, take, orderBy, select: defaultSelect }),
      prisma.project.count({ where }),
    ]);
    return { projects, total };
  },

  async setAmenities(projectId: string, amenityIds: string[]) {
    await prisma.projectAmenity.deleteMany({ where: { projectId } });
    if (amenityIds.length > 0) {
      await prisma.projectAmenity.createMany({
        data: amenityIds.map((amenityId) => ({ projectId, amenityId })),
      });
    }
  },

  async setFloorPlans(projectId: string, floorPlans: Array<{
    name: string; type?: string; area?: number; bedrooms?: number; bathrooms?: number; image?: string; price?: number;
  }>) {
    await prisma.floorPlan.deleteMany({ where: { projectId } });
    if (floorPlans.length > 0) {
      await prisma.floorPlan.createMany({
        data: floorPlans.map((fp) => ({ ...fp, projectId })),
      });
    }
  },

  async incrementViewCount(id: string) {
    return prisma.project.update({ where: { id }, data: { viewCount: { increment: 1 } } });
  },
};
