import { z } from "zod";

export const propertySchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required").max(200),
    description: z.string().optional(),
    shortDescription: z.string().max(500).optional(),
    type: z.enum([
      "APARTMENT", "VILLA", "INDEPENDENT_HOUSE", "PLOT", "LAND",
      "COMMERCIAL", "OFFICE_SPACE", "SHOP", "WAREHOUSE", "FARMHOUSE",
      "PENTHOUSE", "STUDIO",
    ]),
    listingType: z.enum(["SALE", "RENT", "LEASE"]).default("SALE"),
    price: z.number().positive("Price must be positive"),
    pricePerSqFt: z.number().positive().optional(),
    area: z.number().positive("Area must be positive"),
    areaUnit: z.string().default("sqft"),
    bedrooms: z.number().int().min(0).optional(),
    bathrooms: z.number().int().min(0).optional(),
    balconies: z.number().int().min(0).optional(),
    floorNumber: z.number().int().min(0).optional(),
    totalFloors: z.number().int().min(0).optional(),
    facing: z.string().optional(),
    furnishing: z.string().optional(),
    age: z.string().optional(),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    address: z.string().min(1, "Address is required"),
    locality: z.string().optional(),
    landmark: z.string().optional(),
    pincode: z.string().optional(),
    latitude: z.number().min(-90).max(90).optional(),
    longitude: z.number().min(-180).max(180).optional(),
    projectId: z.string().optional(),
    companyId: z.string().optional(),
    amenities: z.array(z.string()).optional(),
  }),
});

export const propertyUpdateSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: propertySchema.shape.body.partial(),
});

export const propertyQuerySchema = z.object({
  query: z.object({
    page: z.string().optional(),
    limit: z.string().optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
    search: z.string().optional(),
    type: z.string().optional(),
    status: z.string().optional(),
    listingType: z.string().optional(),
    city: z.string().optional(),
    minPrice: z.string().optional(),
    maxPrice: z.string().optional(),
    minArea: z.string().optional(),
    maxArea: z.string().optional(),
    bedrooms: z.string().optional(),
    isFeatured: z.string().optional(),
    projectId: z.string().optional(),
    companyId: z.string().optional(),
  }),
});

export type PropertyInput = z.infer<typeof propertySchema>["body"];
export type PropertyUpdateInput = z.infer<typeof propertyUpdateSchema>["body"];
