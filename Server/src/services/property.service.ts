import { propertyRepository } from "../repositories/property.repository";
import { NotFoundError, ForbiddenError } from "../utils/errors";
import { PropertyInput, PropertyUpdateInput } from "../validators/property.validator";
import { parsePaginationQuery, buildPaginationMeta, generateSlug } from "../utils/helpers";
import { Prisma, Property } from "@prisma/client";

class PropertyService {
  private buildWhereClause(filters: Record<string, any>): Prisma.PropertyWhereInput {
    const where: Prisma.PropertyWhereInput = {};

    if (filters.search) {
      where.OR = [
        { title: { contains: filters.search, mode: "insensitive" } },
        { description: { contains: filters.search, mode: "insensitive" } },
        { city: { contains: filters.search, mode: "insensitive" } },
        { locality: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    if (filters.type) where.type = filters.type;
    if (filters.status) where.status = filters.status;
    if (filters.listingType) where.listingType = filters.listingType;
    if (filters.city) where.city = { contains: filters.city, mode: "insensitive" };
    if (filters.projectId) where.projectId = filters.projectId;
    if (filters.companyId) where.companyId = filters.companyId;
    if (filters.bedrooms) where.bedrooms = parseInt(filters.bedrooms);

    if (filters.minPrice || filters.maxPrice) {
      where.price = {};
      if (filters.minPrice) where.price.gte = parseFloat(filters.minPrice);
      if (filters.maxPrice) where.price.lte = parseFloat(filters.maxPrice);
    }

    if (filters.minArea || filters.maxArea) {
      where.area = {};
      if (filters.minArea) where.area.gte = parseFloat(filters.minArea);
      if (filters.maxArea) where.area.lte = parseFloat(filters.maxArea);
    }

    if (filters.isFeatured === "true") where.isFeatured = true;

    return where;
  }

  async create(input: PropertyInput, userId: string) {
    const slug = generateSlug(input.title);
    const existingSlug = await propertyRepository.findBySlug(slug);
    const finalSlug = existingSlug ? `${slug}-${Date.now()}` : slug;

    const property = await propertyRepository.create({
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
    } as any);

    return property;
  }

  async getById(id: string) {
    const property = await propertyRepository.findById(id);
    if (!property) {
      throw new NotFoundError("Property not found");
    }
    return property;
  }

  async getBySlug(slug: string) {
    const property = await propertyRepository.findBySlug(slug);
    if (!property) {
      throw new NotFoundError("Property not found");
    }
    await propertyRepository.incrementViewCount(property.id);
    return { ...property, viewCount: property.viewCount + 1 };
  }

  async getPublicProperties(query: Record<string, any>) {
    const { page, limit, sortBy, sortOrder, skip } = parsePaginationQuery(query);
    const where = this.buildWhereClause(query);

    const { properties, total } = await propertyRepository.findPublic({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    });

    return {
      properties,
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  async getAdminProperties(query: Record<string, any>, tenantId?: string) {
    const { page, limit, sortBy, sortOrder, skip } = parsePaginationQuery(query);
    const where = this.buildWhereClause(query);
    if (tenantId) where.tenantId = tenantId;

    const { properties, total } = await propertyRepository.findAdmin({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    });

    return {
      properties,
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  async update(id: string, input: PropertyUpdateInput, userId: string) {
    const property = await propertyRepository.findById(id);
    if (!property) {
      throw new NotFoundError("Property not found");
    }

    const { amenities, ...updateData } = input;
    const updatedProperty = await propertyRepository.update(id, updateData as any);

    if (amenities) {
      await propertyRepository.setAmenities(id, amenities);
    }

    return updatedProperty;
  }

  async delete(id: string) {
    const property = await propertyRepository.findById(id);
    if (!property) {
      throw new NotFoundError("Property not found");
    }
    await propertyRepository.delete(id);
    return { message: "Property deleted successfully" };
  }

  async approve(id: string) {
    return propertyRepository.update(id, { status: "APPROVED", isApproved: true });
  }

  async reject(id: string) {
    return propertyRepository.update(id, { status: "REJECTED", isApproved: false });
  }
}

export const propertyService = new PropertyService();
