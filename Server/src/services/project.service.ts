import { projectRepository } from "../repositories/project.repository";
import { NotFoundError } from "../utils/errors";
import { ProjectInput, ProjectUpdateInput } from "../validators/project.validator";
import { parsePaginationQuery, buildPaginationMeta, generateSlug } from "../utils/helpers";
import { Prisma } from "@prisma/client";

class ProjectService {
  private buildWhereClause(filters: Record<string, any>): Prisma.ProjectWhereInput {
    const where: Prisma.ProjectWhereInput = {};

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: "insensitive" } },
        { description: { contains: filters.search, mode: "insensitive" } },
        { city: { contains: filters.search, mode: "insensitive" } },
        { locality: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    if (filters.status) where.status = filters.status;
    if (filters.city) where.city = { contains: filters.city, mode: "insensitive" };
    if (filters.type) where.type = { contains: filters.type, mode: "insensitive" };
    if (filters.isFeatured === "true") where.isFeatured = true;
    if (filters.companyId) where.companyId = filters.companyId;

    if (filters.minPrice || filters.maxPrice) {
      where.minPrice = {};
      if (filters.minPrice) where.minPrice.gte = parseFloat(filters.minPrice);
      if (filters.maxPrice) where.maxPrice = { lte: parseFloat(filters.maxPrice) };
    }

    return where;
  }

  async create(input: ProjectInput, userId: string) {
    const slug = generateSlug(input.name);
    const existingSlug = await projectRepository.findBySlug(slug);
    const finalSlug = existingSlug ? `${slug}-${Date.now()}` : slug;

    const { amenities, floorPlans, ...rest } = input;
    const project = await projectRepository.create({
      ...rest,
      slug: finalSlug,
      createdBy: userId,
    } as any);

    if (amenities && amenities.length > 0) {
      await projectRepository.setAmenities(project.id, amenities);
    }

    if (floorPlans && floorPlans.length > 0) {
      await projectRepository.setFloorPlans(project.id, floorPlans);
    }

    return project;
  }

  async getById(id: string) {
    const project = await projectRepository.findById(id);
    if (!project) {
      throw new NotFoundError("Project not found");
    }
    return project;
  }

  async getBySlug(slug: string) {
    const project = await projectRepository.findBySlug(slug);
    if (!project) {
      throw new NotFoundError("Project not found");
    }
    await projectRepository.incrementViewCount(project.id);
    return { ...project, viewCount: project.viewCount + 1 };
  }

  async getPublicProjects(query: Record<string, any>) {
    const { page, limit, sortBy, sortOrder, skip } = parsePaginationQuery(query);
    const where = this.buildWhereClause(query);

    const { projects, total } = await projectRepository.findPublic({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    });

    return {
      projects,
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  async getAdminProjects(query: Record<string, any>, tenantId?: string) {
    const { page, limit, sortBy, sortOrder, skip } = parsePaginationQuery(query);
    const where = this.buildWhereClause(query);
    if (tenantId) where.tenantId = tenantId;

    const { projects, total } = await projectRepository.findAdmin({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    });

    return {
      projects,
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  async update(id: string, input: ProjectUpdateInput) {
    const project = await projectRepository.findById(id);
    if (!project) {
      throw new NotFoundError("Project not found");
    }

    const { amenities, floorPlans, ...updateData } = input;
    const updated = await projectRepository.update(id, updateData as any);

    if (amenities) {
      await projectRepository.setAmenities(id, amenities);
    }
    if (floorPlans) {
      await projectRepository.setFloorPlans(id, floorPlans);
    }

    return updated;
  }

  async delete(id: string) {
    const project = await projectRepository.findById(id);
    if (!project) {
      throw new NotFoundError("Project not found");
    }
    await projectRepository.delete(id);
    return { message: "Project deleted successfully" };
  }

  async approve(id: string) {
    return projectRepository.update(id, { isApproved: true });
  }
}

export const projectService = new ProjectService();
