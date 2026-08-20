"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadService = void 0;
const lead_repository_1 = require("../repositories/lead.repository");
const errors_1 = require("../utils/errors");
const helpers_1 = require("../utils/helpers");
class LeadService {
    buildWhereClause(filters) {
        const where = {};
        if (filters.search) {
            where.OR = [
                { name: { contains: filters.search, mode: "insensitive" } },
                { email: { contains: filters.search, mode: "insensitive" } },
                { phone: { contains: filters.search } },
            ];
        }
        if (filters.status)
            where.status = filters.status;
        if (filters.source)
            where.source = filters.source;
        if (filters.assignedToId)
            where.assignedToId = filters.assignedToId;
        if (filters.companyId)
            where.companyId = filters.companyId;
        if (filters.followUpToday === "true") {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            where.nextFollowUpAt = { gte: today, lt: tomorrow };
        }
        return where;
    }
    async create(input, userId) {
        const lead = await lead_repository_1.leadRepository.create({
            ...input,
            source: input.source,
            createdBy: { connect: { id: userId } },
            assignedTo: input.assignedToId ? { connect: { id: input.assignedToId } } : undefined,
            property: input.propertyId ? { connect: { id: input.propertyId } } : undefined,
            project: input.projectId ? { connect: { id: input.projectId } } : undefined,
            company: input.companyId ? { connect: { id: input.companyId } } : undefined,
        });
        await lead_repository_1.leadRepository.addActivity({
            lead: { connect: { id: lead.id } },
            user: { connect: { id: userId } },
            type: "CREATED",
            title: "Lead created",
            notes: `Lead created from ${input.source}`,
        });
        return lead;
    }
    async getById(id) {
        const lead = await lead_repository_1.leadRepository.findById(id);
        if (!lead) {
            throw new errors_1.NotFoundError("Lead not found");
        }
        return lead;
    }
    async getLeads(query, filters) {
        const { page, limit, sortBy, sortOrder, skip } = (0, helpers_1.parsePaginationQuery)(query);
        const where = this.buildWhereClause(query);
        if (filters.companyId)
            where.companyId = filters.companyId;
        if (filters.assignedToId)
            where.assignedToId = filters.assignedToId;
        const { leads, total } = await lead_repository_1.leadRepository.findMany({
            where,
            skip,
            take: limit,
            orderBy: { [sortBy]: sortOrder },
        });
        return {
            leads,
            meta: (0, helpers_1.buildPaginationMeta)(total, page, limit),
        };
    }
    async update(id, input, userId) {
        const lead = await lead_repository_1.leadRepository.findById(id);
        if (!lead) {
            throw new errors_1.NotFoundError("Lead not found");
        }
        const { assignedToId, ...updateData } = input;
        const updated = await lead_repository_1.leadRepository.update(id, {
            ...updateData,
            status: updateData.status,
            assignedTo: assignedToId ? { connect: { id: assignedToId } } : undefined,
        });
        if (updateData.status) {
            await lead_repository_1.leadRepository.addActivity({
                lead: { connect: { id } },
                user: { connect: { id: userId } },
                type: "STATUS_CHANGE",
                title: `Status changed to ${updateData.status}`,
                notes: updateData.notes,
            });
        }
        return updated;
    }
    async addActivity(leadId, userId, input) {
        const lead = await lead_repository_1.leadRepository.findById(leadId);
        if (!lead) {
            throw new errors_1.NotFoundError("Lead not found");
        }
        return lead_repository_1.leadRepository.addActivity({
            lead: { connect: { id: leadId } },
            user: { connect: { id: userId } },
            type: input.type,
            title: input.title,
            notes: input.notes,
        });
    }
    async delete(id) {
        const lead = await lead_repository_1.leadRepository.findById(id);
        if (!lead) {
            throw new errors_1.NotFoundError("Lead not found");
        }
        await lead_repository_1.leadRepository.delete(id);
        return { message: "Lead deleted successfully" };
    }
}
exports.leadService = new LeadService();
//# sourceMappingURL=lead.service.js.map