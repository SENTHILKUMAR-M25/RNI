import { leadRepository } from "../repositories/lead.repository";
import { NotFoundError } from "../utils/errors";
import { LeadInput, LeadUpdateInput } from "../validators/lead.validator";
import { parsePaginationQuery, buildPaginationMeta } from "../utils/helpers";
import { Prisma } from "@prisma/client";

class LeadService {
  private buildWhereClause(filters: Record<string, any>): Prisma.LeadWhereInput {
    const where: Prisma.LeadWhereInput = {};

    if (filters.search) {
      where.OR = [
        { name: { contains: filters.search, mode: "insensitive" } },
        { email: { contains: filters.search, mode: "insensitive" } },
        { phone: { contains: filters.search } },
      ];
    }

    if (filters.status) where.status = filters.status;
    if (filters.source) where.source = filters.source;
    if (filters.assignedToId) where.assignedToId = filters.assignedToId;
    if (filters.companyId) where.companyId = filters.companyId;

    if (filters.followUpToday === "true") {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      where.nextFollowUpAt = { gte: today, lt: tomorrow };
    }

    return where;
  }

  async create(input: LeadInput, userId: string) {
    const lead = await leadRepository.create({
      ...input,
      source: input.source as any,
      createdBy: { connect: { id: userId } },
      assignedTo: input.assignedToId ? { connect: { id: input.assignedToId } } : undefined,
      property: input.propertyId ? { connect: { id: input.propertyId } } : undefined,
      project: input.projectId ? { connect: { id: input.projectId } } : undefined,
      company: input.companyId ? { connect: { id: input.companyId } } : undefined,
    } as any);

    await leadRepository.addActivity({
      lead: { connect: { id: lead.id } },
      user: { connect: { id: userId } },
      type: "CREATED",
      title: "Lead created",
      notes: `Lead created from ${input.source}`,
    });

    return lead;
  }

  async getById(id: string) {
    const lead = await leadRepository.findById(id);
    if (!lead) {
      throw new NotFoundError("Lead not found");
    }
    return lead;
  }

  async getLeads(query: Record<string, any>, filters: { companyId?: string; assignedToId?: string }) {
    const { page, limit, sortBy, sortOrder, skip } = parsePaginationQuery(query);
    const where = this.buildWhereClause(query);

    if (filters.companyId) where.companyId = filters.companyId;
    if (filters.assignedToId) where.assignedToId = filters.assignedToId;

    const { leads, total } = await leadRepository.findMany({
      where,
      skip,
      take: limit,
      orderBy: { [sortBy]: sortOrder },
    });

    return {
      leads,
      meta: buildPaginationMeta(total, page, limit),
    };
  }

  async update(id: string, input: LeadUpdateInput, userId: string) {
    const lead = await leadRepository.findById(id);
    if (!lead) {
      throw new NotFoundError("Lead not found");
    }

    const { assignedToId, ...updateData } = input;
    const updated = await leadRepository.update(id, {
      ...updateData,
      status: updateData.status as any,
      assignedTo: assignedToId ? { connect: { id: assignedToId } } : undefined,
    } as any);

    if (updateData.status) {
      await leadRepository.addActivity({
        lead: { connect: { id } },
        user: { connect: { id: userId } },
        type: "STATUS_CHANGE",
        title: `Status changed to ${updateData.status}`,
        notes: updateData.notes,
      });
    }

    return updated;
  }

  async addActivity(leadId: string, userId: string, input: { type: string; title: string; notes?: string }) {
    const lead = await leadRepository.findById(leadId);
    if (!lead) {
      throw new NotFoundError("Lead not found");
    }

    return leadRepository.addActivity({
      lead: { connect: { id: leadId } },
      user: { connect: { id: userId } },
      type: input.type,
      title: input.title,
      notes: input.notes,
    });
  }

  async delete(id: string) {
    const lead = await leadRepository.findById(id);
    if (!lead) {
      throw new NotFoundError("Lead not found");
    }
    await leadRepository.delete(id);
    return { message: "Lead deleted successfully" };
  }
}

export const leadService = new LeadService();
