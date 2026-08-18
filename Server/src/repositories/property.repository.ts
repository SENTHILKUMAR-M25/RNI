import prisma from "../config/prisma";
import { Prisma, Property } from "@prisma/client";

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

export const propertyRepository = {
  async create(data: Prisma.PropertyCreateInput) {
    return prisma.property.create({ data, select: defaultSelect });
  },

  async findById(id: string) {
    return prisma.property.findUnique({ where: { id }, select: defaultSelect });
  },

  async findBySlug(slug: string) {
    return prisma.property.findUnique({ where: { slug }, select: defaultSelect });
  },

  async update(id: string, data: Prisma.PropertyUpdateInput) {
    return prisma.property.update({ where: { id }, data, select: defaultSelect });
  },

  async delete(id: string) {
    return prisma.property.delete({ where: { id } });
  },

  async findPublic(params: {
    where?: Prisma.PropertyWhereInput;
    skip?: number;
    take?: number;
    orderBy?: Prisma.PropertyOrderByWithRelationInput;
  }) {
    const { where, skip, take, orderBy } = params;
    const baseWhere: Prisma.PropertyWhereInput = {
      ...where,
      status: "APPROVED",
      isApproved: true,
    };
    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where: baseWhere,
        skip,
        take,
        orderBy,
        select: defaultSelect,
      }),
      prisma.property.count({ where: baseWhere }),
    ]);
    return { properties, total };
  },

  async findAdmin(params: {
    where?: Prisma.PropertyWhereInput;
    skip?: number;
    take?: number;
    orderBy?: Prisma.PropertyOrderByWithRelationInput;
  }) {
    const { where, skip, take, orderBy } = params;
    const [properties, total] = await Promise.all([
      prisma.property.findMany({ where, skip, take, orderBy, select: defaultSelect }),
      prisma.property.count({ where }),
    ]);
    return { properties, total };
  },

  async setAmenities(propertyId: string, amenityIds: string[]) {
    await prisma.propertyAmenity.deleteMany({ where: { propertyId } });
    if (amenityIds.length > 0) {
      await prisma.propertyAmenity.createMany({
        data: amenityIds.map((amenityId) => ({ propertyId, amenityId })),
      });
    }
  },

  async incrementViewCount(id: string) {
    return prisma.property.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });
  },

  async incrementEnquiryCount(id: string) {
    return prisma.property.update({
      where: { id },
      data: { enquiryCount: { increment: 1 } },
    });
  },
};
