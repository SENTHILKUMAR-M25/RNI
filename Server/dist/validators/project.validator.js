"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.projectUpdateSchema = exports.projectSchema = void 0;
const zod_1 = require("zod");
exports.projectSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(1, "Name is required").max(200),
        description: zod_1.z.string().optional(),
        shortDescription: zod_1.z.string().max(500).optional(),
        status: zod_1.z.enum(["DRAFT", "UPCOMING", "UNDER_CONSTRUCTION", "COMPLETED", "CANCELLED"]).default("DRAFT"),
        type: zod_1.z.string().optional(),
        city: zod_1.z.string().min(1, "City is required"),
        state: zod_1.z.string().min(1, "State is required"),
        address: zod_1.z.string().min(1, "Address is required"),
        locality: zod_1.z.string().optional(),
        landmark: zod_1.z.string().optional(),
        pincode: zod_1.z.string().optional(),
        latitude: zod_1.z.number().min(-90).max(90).optional(),
        longitude: zod_1.z.number().min(-180).max(180).optional(),
        totalUnits: zod_1.z.number().int().positive().optional(),
        minPrice: zod_1.z.number().positive().optional(),
        maxPrice: zod_1.z.number().positive().optional(),
        minArea: zod_1.z.number().positive().optional(),
        maxArea: zod_1.z.number().positive().optional(),
        possessionDate: zod_1.z.string().optional().transform((v) => v ? new Date(v) : undefined),
        launchDate: zod_1.z.string().optional().transform((v) => v ? new Date(v) : undefined),
        reraNumber: zod_1.z.string().optional(),
        reraUrl: zod_1.z.string().url().optional(),
        developerName: zod_1.z.string().optional(),
        builderName: zod_1.z.string().optional(),
        companyId: zod_1.z.string().optional(),
        amenities: zod_1.z.array(zod_1.z.string()).optional(),
        floorPlans: zod_1.z.array(zod_1.z.object({
            name: zod_1.z.string(),
            type: zod_1.z.string().optional(),
            area: zod_1.z.number().optional(),
            bedrooms: zod_1.z.number().int().optional(),
            bathrooms: zod_1.z.number().int().optional(),
            price: zod_1.z.number().optional(),
        })).optional(),
    }),
});
exports.projectUpdateSchema = zod_1.z.object({
    params: zod_1.z.object({ id: zod_1.z.string().min(1) }),
    body: exports.projectSchema.shape.body.partial(),
});
//# sourceMappingURL=project.validator.js.map