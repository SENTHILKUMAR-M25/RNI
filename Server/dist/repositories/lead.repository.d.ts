import { Prisma } from "@prisma/client";
export declare const leadRepository: {
    create(data: Prisma.LeadCreateInput): Promise<{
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
    findById(id: string): Promise<{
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
    } | null>;
    update(id: string, data: Prisma.LeadUpdateInput): Promise<{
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
    delete(id: string): Promise<{
        message: string | null;
        id: string;
        email: string | null;
        phone: string;
        status: import(".prisma/client").$Enums.LeadStatus;
        tenantId: string | null;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        priority: number;
        bedrooms: number | null;
        companyId: string | null;
        projectId: string | null;
        propertyId: string | null;
        alternatePhone: string | null;
        source: import(".prisma/client").$Enums.LeadSource;
        budget: Prisma.Decimal | null;
        preferredCity: string | null;
        preferredArea: string | null;
        propertyType: string | null;
        notes: string | null;
        nextFollowUpAt: Date | null;
        lastContactedAt: Date | null;
        assignedToId: string | null;
        createdById: string | null;
    }>;
    findMany(params: {
        where?: Prisma.LeadWhereInput;
        skip?: number;
        take?: number;
        orderBy?: Prisma.LeadOrderByWithRelationInput;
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
        total: number;
    }>;
    addActivity(data: Prisma.LeadActivityCreateInput): Promise<{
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
    getActivities(leadId: string): Promise<{
        id: string;
        createdAt: Date;
        user: {
            firstName: string;
            lastName: string;
        };
        type: string;
        title: string;
        notes: string | null;
    }[]>;
};
//# sourceMappingURL=lead.repository.d.ts.map