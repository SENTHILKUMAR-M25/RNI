import { LeadInput, LeadUpdateInput } from "../validators/lead.validator";
import { Prisma } from "@prisma/client";
declare class LeadService {
    private buildWhereClause;
    create(input: LeadInput, userId: string): Promise<{
        id: string;
        email: string | null;
        phone: string;
        status: import(".prisma/client").$Enums.LeadStatus;
        createdAt: Date;
        updatedAt: Date;
        _count: {
            siteVisits: number;
            activities: number;
        };
        name: string;
        priority: number;
        bedrooms: number | null;
        project: {
            id: string;
            name: string;
            slug: string;
            city: string;
        } | null;
        companyId: string | null;
        projectId: string | null;
        createdBy: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        } | null;
        property: {
            id: string;
            title: string;
            slug: string;
            coverImage: string | null;
            price: Prisma.Decimal;
            city: string;
        } | null;
        propertyId: string | null;
        source: import(".prisma/client").$Enums.LeadSource;
        budget: Prisma.Decimal | null;
        preferredCity: string | null;
        preferredArea: string | null;
        propertyType: string | null;
        notes: string | null;
        nextFollowUpAt: Date | null;
        lastContactedAt: Date | null;
        assignedTo: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        } | null;
        activities: {
            id: string;
            createdAt: Date;
            user: {
                firstName: string;
                lastName: string;
            };
            type: string;
            title: string;
            notes: string | null;
        }[];
        assignedToId: string | null;
        createdById: string | null;
    }>;
    getById(id: string): Promise<{
        id: string;
        email: string | null;
        phone: string;
        status: import(".prisma/client").$Enums.LeadStatus;
        createdAt: Date;
        updatedAt: Date;
        _count: {
            siteVisits: number;
            activities: number;
        };
        name: string;
        priority: number;
        bedrooms: number | null;
        project: {
            id: string;
            name: string;
            slug: string;
            city: string;
        } | null;
        companyId: string | null;
        projectId: string | null;
        createdBy: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        } | null;
        property: {
            id: string;
            title: string;
            slug: string;
            coverImage: string | null;
            price: Prisma.Decimal;
            city: string;
        } | null;
        propertyId: string | null;
        source: import(".prisma/client").$Enums.LeadSource;
        budget: Prisma.Decimal | null;
        preferredCity: string | null;
        preferredArea: string | null;
        propertyType: string | null;
        notes: string | null;
        nextFollowUpAt: Date | null;
        lastContactedAt: Date | null;
        assignedTo: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        } | null;
        activities: {
            id: string;
            createdAt: Date;
            user: {
                firstName: string;
                lastName: string;
            };
            type: string;
            title: string;
            notes: string | null;
        }[];
        assignedToId: string | null;
        createdById: string | null;
    }>;
    getLeads(query: Record<string, any>, filters: {
        companyId?: string;
        assignedToId?: string;
    }): Promise<{
        leads: {
            id: string;
            email: string | null;
            phone: string;
            status: import(".prisma/client").$Enums.LeadStatus;
            createdAt: Date;
            updatedAt: Date;
            _count: {
                siteVisits: number;
                activities: number;
            };
            name: string;
            priority: number;
            bedrooms: number | null;
            project: {
                id: string;
                name: string;
                slug: string;
                city: string;
            } | null;
            companyId: string | null;
            projectId: string | null;
            createdBy: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
            property: {
                id: string;
                title: string;
                slug: string;
                coverImage: string | null;
                price: Prisma.Decimal;
                city: string;
            } | null;
            propertyId: string | null;
            source: import(".prisma/client").$Enums.LeadSource;
            budget: Prisma.Decimal | null;
            preferredCity: string | null;
            preferredArea: string | null;
            propertyType: string | null;
            notes: string | null;
            nextFollowUpAt: Date | null;
            lastContactedAt: Date | null;
            assignedTo: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
            } | null;
            activities: {
                id: string;
                createdAt: Date;
                user: {
                    firstName: string;
                    lastName: string;
                };
                type: string;
                title: string;
                notes: string | null;
            }[];
            assignedToId: string | null;
            createdById: string | null;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            hasNext: boolean;
            hasPrev: boolean;
        };
    }>;
    update(id: string, input: LeadUpdateInput, userId: string): Promise<{
        id: string;
        email: string | null;
        phone: string;
        status: import(".prisma/client").$Enums.LeadStatus;
        createdAt: Date;
        updatedAt: Date;
        _count: {
            siteVisits: number;
            activities: number;
        };
        name: string;
        priority: number;
        bedrooms: number | null;
        project: {
            id: string;
            name: string;
            slug: string;
            city: string;
        } | null;
        companyId: string | null;
        projectId: string | null;
        createdBy: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        } | null;
        property: {
            id: string;
            title: string;
            slug: string;
            coverImage: string | null;
            price: Prisma.Decimal;
            city: string;
        } | null;
        propertyId: string | null;
        source: import(".prisma/client").$Enums.LeadSource;
        budget: Prisma.Decimal | null;
        preferredCity: string | null;
        preferredArea: string | null;
        propertyType: string | null;
        notes: string | null;
        nextFollowUpAt: Date | null;
        lastContactedAt: Date | null;
        assignedTo: {
            id: string;
            email: string;
            firstName: string;
            lastName: string;
        } | null;
        activities: {
            id: string;
            createdAt: Date;
            user: {
                firstName: string;
                lastName: string;
            };
            type: string;
            title: string;
            notes: string | null;
        }[];
        assignedToId: string | null;
        createdById: string | null;
    }>;
    addActivity(leadId: string, userId: string, input: {
        type: string;
        title: string;
        notes?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        user: {
            firstName: string;
            lastName: string;
        };
        type: string;
        title: string;
        notes: string | null;
    }>;
    delete(id: string): Promise<{
        message: string;
    }>;
}
export declare const leadService: LeadService;
export {};
//# sourceMappingURL=lead.service.d.ts.map