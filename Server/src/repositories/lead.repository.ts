import prisma from "../config/prisma";
import { Prisma } from "@prisma/client";

const defaultSelect = {
  id: true,
  name: true,
  email: true,
  phone: true,
  status: true,
  source: true,
  priority: true,
  budget: true,
  preferredCity: true,
  preferredArea: true,
  propertyType: true,
  bedrooms: true,
  notes: true,
  assignedToId: true,
  createdById: true,
  companyId: true,
  propertyId: true,
  projectId: true,
  nextFollowUpAt: true,
  lastContactedAt: true,
  createdAt: true,
  updatedAt: true,
  assignedTo: { select: { id: true, firstName: true, lastName: true, email: true } },
  createdBy: { select: { id: true, firstName: true, lastName: true, email: true } },
  property: { select: { id: true, title: true, slug: true, city: true, price: true, coverImage: true } },
  project: { select: { id: true, name: true, slug: true, city: true } },
  activities: {
    select: { id: true, type: true, title: true, notes: true, createdAt: true, user: { select: { firstName: true, lastName: true } } },
    orderBy: { createdAt: "desc" as const },
    take: 10,
  },
  _count: { select: { activities: true, siteVisits: true } },
};

export const leadRepository = {
  async create(data: Prisma.LeadCreateInput) {
    return prisma.lead.create({ data, select: defaultSelect });
  },

  async findById(id: string) {
    return prisma.lead.findUnique({ where: { id }, select: defaultSelect });
  },

  async update(id: string, data: Prisma.LeadUpdateInput) {
    return prisma.lead.update({ where: { id }, data, select: defaultSelect });
  },

  async delete(id: string) {
    return prisma.lead.delete({ where: { id } });
  },

  async findMany(params: {
    where?: Prisma.LeadWhereInput;
    skip?: number;
    take?: number;
    orderBy?: Prisma.LeadOrderByWithRelationInput;
  }) {
    const { where, skip, take, orderBy } = params;
    const [leads, total] = await Promise.all([
      prisma.lead.findMany({ where, skip, take, orderBy, select: defaultSelect }),
      prisma.lead.count({ where }),
    ]);
    return { leads, total };
  },

  async addActivity(data: Prisma.LeadActivityCreateInput) {
    return prisma.leadActivity.create({
      data,
      select: {
        id: true,
        type: true,
        title: true,
        notes: true,
        createdAt: true,
        user: { select: { firstName: true, lastName: true } },
      },
    });
  },

  async getActivities(leadId: string) {
    return prisma.leadActivity.findMany({
      where: { leadId },
      select: { id: true, type: true, title: true, notes: true, createdAt: true, user: { select: { firstName: true, lastName: true } } },
      orderBy: { createdAt: "desc" },
    });
  },
};
