"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.propertyQuerySchema = exports.propertyUpdateSchema = exports.propertySchema = void 0;
const zod_1 = require("zod");
exports.propertySchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(1, "Title is required").max(200),
        description: zod_1.z.string().optional(),
        shortDescription: zod_1.z.string().max(500).optional(),
        type: zod_1.z.enum([
            "APARTMENT", "VILLA", "INDEPENDENT_HOUSE", "PLOT", "LAND",
            "COMMERCIAL", "OFFICE_SPACE", "SHOP", "WAREHOUSE", "FARMHOUSE",
            "PENTHOUSE", "STUDIO",
        ]),
        listingType: zod_1.z.enum(["SALE", "RENT", "LEASE"]).default("SALE"),
        price: zod_1.z.number().positive("Price must be positive"),
        pricePerSqFt: zod_1.z.number().positive().optional(),
        area: zod_1.z.number().positive("Area must be positive"),
        areaUnit: zod_1.z.string().default("sqft"),
        bedrooms: zod_1.z.number().int().min(0).optional(),
        bathrooms: zod_1.z.number().int().min(0).optional(),
        balconies: zod_1.z.number().int().min(0).optional(),
        floorNumber: zod_1.z.number().int().min(0).optional(),
        totalFloors: zod_1.z.number().int().min(0).optional(),
        facing: zod_1.z.string().optional(),
        furnishing: zod_1.z.string().optional(),
        age: zod_1.z.string().optional(),
        city: zod_1.z.string().min(1, "City is required"),
        state: zod_1.z.string().min(1, "State is required"),
        address: zod_1.z.string().min(1, "Address is required"),
        locality: zod_1.z.string().optional(),
        landmark: zod_1.z.string().optional(),
        pincode: zod_1.z.string().optional(),
        latitude: zod_1.z.number().min(-90).max(90).optional(),
        longitude: zod_1.z.number().min(-180).max(180).optional(),
        projectId: zod_1.z.string().optional(),
        companyId: zod_1.z.string().optional(),
        amenities: zod_1.z.array(zod_1.z.string()).optional(),
    }),
});
exports.propertyUpdateSchema = zod_1.z.object({
    params: zod_1.z.object({ id: zod_1.z.string().min(1) }),
    body: exports.propertySchema.shape.body.partial(),
});
exports.propertyQuerySchema = zod_1.z.object({
    query: zod_1.z.object({
        page: zod_1.z.string().optional(),
        limit: zod_1.z.string().optional(),
        sortBy: zod_1.z.string().optional(),
        sortOrder: zod_1.z.enum(["asc", "desc"]).optional(),
        search: zod_1.z.string().optional(),
        type: zod_1.z.string().optional(),
        status: zod_1.z.string().optional(),
        listingType: zod_1.z.string().optional(),
        city: zod_1.z.string().optional(),
        minPrice: zod_1.z.string().optional(),
        maxPrice: zod_1.z.string().optional(),
        minArea: zod_1.z.string().optional(),
        maxArea: zod_1.z.string().optional(),
        bedrooms: zod_1.z.string().optional(),
        isFeatured: zod_1.z.string().optional(),
        projectId: zod_1.z.string().optional(),
        companyId: zod_1.z.string().optional(),
    }),
});
//# sourceMappingURL=property.validator.js.map