import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding properties...");

  const builderUser = await prisma.user.findUnique({ where: { email: "builder@rni.com" } });
  const company = await prisma.company.findUnique({ where: { slug: "skyline-builders" } });
  const project = await prisma.project.findUnique({ where: { slug: "skyline-elevate" } });

  if (!builderUser || !company || !project) {
    console.log("Missing prerequisite data. Run main seed first.");
    return;
  }

  const properties = [
    { title: "Skyline Elevate - 2 BHK Premium Apartment", type: "APARTMENT", price: 6500000, area: 1100, bedrooms: 2, locality: "Whitefield", status: "APPROVED" as const, isFeatured: true, isApproved: true, projectId: project.id },
    { title: "Skyline Elevate - 3 BHK Premium Apartment", type: "APARTMENT", price: 8500000, area: 1500, bedrooms: 3, locality: "Whitefield", status: "APPROVED" as const, isFeatured: true, isApproved: true, projectId: project.id },
    { title: "Skyline Elite Villa - Independent Villa", type: "VILLA", price: 12000000, area: 2200, bedrooms: 3, locality: "HSR Layout", status: "APPROVED" as const, isFeatured: true, isApproved: true, projectId: project.id },
    { title: "Skyline Penthouse - Luxury Penthouse", type: "PENTHOUSE", price: 15000000, area: 2800, bedrooms: 4, locality: "Koramangala", status: "APPROVED" as const, isFeatured: false, isApproved: true, projectId: project.id },
    { title: "Skyline Garden Villa - Row Villa", type: "VILLA", price: 9800000, area: 1800, bedrooms: 3, locality: "Electronic City", status: "DRAFT" as const, isFeatured: false, isApproved: false },
    { title: "Skyline Heritage - Independent House", type: "INDEPENDENT_HOUSE", price: 11000000, area: 2000, bedrooms: 3, locality: "Indiranagar", status: "DRAFT" as const, isFeatured: false, isApproved: false },
  ];

  for (const p of properties) {
    const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const existing = await prisma.property.findUnique({ where: { slug } });
    if (existing) {
      console.log(`Skipping existing: ${p.title}`);
      continue;
    }
    await prisma.property.create({
      data: {
        title: p.title,
        slug,
        description: `Beautiful ${p.type.toLowerCase()} in ${p.locality}, Bangalore. Modern amenities, spacious rooms, excellent connectivity.`,
        type: p.type as any,
        status: p.status,
        listingType: "SALE",
        price: p.price,
        pricePerSqFt: Math.round(p.price / p.area),
        area: p.area,
        areaUnit: "sqft",
        bedrooms: p.bedrooms,
        bathrooms: 2,
        facing: "East",
        furnishing: "Semi Furnished",
        city: "Bangalore",
        state: "Karnataka",
        address: `${p.locality}, Bangalore, Karnataka`,
        locality: p.locality,
        pincode: "560066",
        isFeatured: p.isFeatured,
        isApproved: p.isApproved,
        companyId: company.id,
        projectId: p.projectId,
        createdBy: builderUser.id,
      },
    });
    console.log(`Created: ${p.title}`);
  }

  console.log("Properties seeded!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
