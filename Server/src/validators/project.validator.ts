import { z } from "zod";

export const projectSchema = z.object({
  body: z.object({
    name: z.string().min(1, "Name is required").max(200),
    description: z.string().optional(),
    shortDescription: z.string().max(500).optional(),
    status: z.enum(["DRAFT", "UPCOMING", "UNDER_CONSTRUCTION", "COMPLETED", "CANCELLED"]).default("DRAFT"),
    type: z.string().optional(),
    city: z.string().min(1, "City is required"),
    state: z.string().min(1, "State is required"),
    address: z.string().min(1, "Address is required"),
    locality: z.string().optional(),
    landmark: z.string().optional(),
    pincode: z.string().optional(),
    latitude: z.number().min(-90).max(90).optional(),
    longitude: z.number().min(-180).max(180).optional(),
    totalUnits: z.number().int().positive().optional(),
    minPrice: z.number().positive().optional(),
    maxPrice: z.number().positive().optional(),
    minArea: z.number().positive().optional(),
    maxArea: z.number().positive().optional(),
    possessionDate: z.string().optional().transform((v) => v ? new Date(v) : undefined),
    launchDate: z.string().optional().transform((v) => v ? new Date(v) : undefined),
    reraNumber: z.string().optional(),
    reraUrl: z.string().url().optional(),
    developerName: z.string().optional(),
    builderName: z.string().optional(),
    companyId: z.string().optional(),
    amenities: z.array(z.string()).optional(),
    floorPlans: z.array(z.object({
      name: z.string(),
      type: z.string().optional(),
      area: z.number().optional(),
      bedrooms: z.number().int().optional(),
      bathrooms: z.number().int().optional(),
      price: z.number().optional(),
    })).optional(),
  }),
});

export const projectUpdateSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: projectSchema.shape.body.partial(),
});

export type ProjectInput = z.infer<typeof projectSchema>["body"];
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>["body"];
